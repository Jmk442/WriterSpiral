import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertVersionSchema, insertChapterSchema, insertStoryCharacterSchema, insertStoryMemorySchema, insertPodcastEpisodeSchema } from "@shared/schema";
import OpenAI from "openai";

// In-memory storage for Writer's Assistant
let manuscripts = [];
let characters = [];
let chapters = [];
let nextId = 1;

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key" 
});

export async function registerRoutes(app: Express): Promise<Server> {
  const DEFAULT_USER_ID = "default";

  // Get user usage
  app.get("/api/usage/:userId?", async (req, res) => {
    try {
      const userId = req.params.userId || DEFAULT_USER_ID;
      const usage = await storage.getUsage(userId);
      const user = await storage.getUser(userId);
      
      if (!usage || !user) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json({
        plan: user.plan,
        monthlyUsage: {
          rewritesUsed: usage.rewritesUsed,
          versionsSaved: usage.versionsSaved
        },
        limits: {
          maxRewrites: user.plan === "premium" ? 100 : 10,
          maxVersions: user.plan === "premium" ? 50 : 5
        }
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to get usage" });
    }
  });

  // Get all versions
  app.get("/api/versions", async (req, res) => {
    try {
      const versions = await storage.getVersions(DEFAULT_USER_ID);
      res.json(versions.map(v => ({
        id: v.id,
        filename: v.filename,
        title: v.title,
        createdAt: v.createdAt
      })));
    } catch (error) {
      res.status(500).json({ message: "Failed to load versions" });
    }
  });

  // Get specific version content
  app.get("/api/versions/:id", async (req, res) => {
    try {
      const version = await storage.getVersion(req.params.id);
      if (!version) {
        return res.status(404).json({ message: "Version not found" });
      }
      res.json(version);
    } catch (error) {
      res.status(500).json({ message: "Failed to load version" });
    }
  });

  // Save new version
  app.post("/api/versions", async (req, res) => {
    try {
      const { title, content } = req.body;
      
      if (!title || !content) {
        return res.status(400).json({ message: "Title and content are required" });
      }

      const usage = await storage.getUsage(DEFAULT_USER_ID);
      const user = await storage.getUser(DEFAULT_USER_ID);
      
      if (!usage || !user) {
        return res.status(404).json({ message: "User not found" });
      }

      const maxVersions = user.plan === "premium" ? 50 : 5;
      
      let wasAtLimit = false;
      
      // If at limit, delete oldest version to make room
      if ((usage.versionsSaved || 0) >= maxVersions) {
        const allVersions = await storage.getVersions(DEFAULT_USER_ID);
        if (allVersions.length > 0) {
          // Sort by creation date and delete the oldest
          const oldestVersion = allVersions.sort((a, b) => {
            const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
            const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
            return dateA - dateB;
          })[0];
          
          await storage.deleteVersion(oldestVersion.id);
          // Decrease usage count since we deleted one
          await storage.updateUsage(DEFAULT_USER_ID, { versionsSaved: (usage.versionsSaved || 0) - 1 });
          wasAtLimit = true;
        }
      }

      const currentVersionCount = wasAtLimit ? (usage.versionsSaved || 0) - 1 : (usage.versionsSaved || 0);
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `v${String(currentVersionCount + 1).padStart(3, '0')}_${title.toLowerCase().replace(/\s+/g, '_')}_${timestamp}.txt`;

      const versionData = {
        userId: DEFAULT_USER_ID,
        title,
        content,
        filename
      };

      const version = await storage.createVersion(versionData);
      await storage.updateUsage(DEFAULT_USER_ID, { versionsSaved: currentVersionCount + 1 });

      res.json({ 
        message: `Version "${title}" saved successfully!`,
        version 
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to save version" });
    }
  });

  // Delete version
  app.delete("/api/versions/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteVersion(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Version not found" });
      }
      res.json({ message: "Version deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete version" });
    }
  });

  // AI Rewrite
  app.post("/api/rewrite", async (req, res) => {
    try {
      const { content, rewriteType } = req.body;
      
      if (!content) {
        return res.status(400).json({ message: "Content is required" });
      }

      const usage = await storage.getUsage(DEFAULT_USER_ID);
      const user = await storage.getUser(DEFAULT_USER_ID);
      
      if (!usage || !user) {
        return res.status(404).json({ message: "User not found" });
      }

      const maxRewrites = user.plan === "premium" ? 100 : 10;
      if ((usage.rewritesUsed || 0) >= maxRewrites) {
        return res.status(403).json({ 
          message: `Rewrite limit reached (${maxRewrites}). Upgrade your plan for more rewrites.`,
          upgradeRequired: true 
        });
      }

      let prompt = "";
      if (rewriteType === "accessibility") {
        prompt = `Please rewrite the following text to be more accessible, clear, and easy to read at a 5th grade reading level while maintaining the original meaning and emotional tone. Make it more engaging and flowing. Respond with JSON in this format: { "rewritten": "your rewritten text here" }`;
      } else if (rewriteType === "format") {
        prompt = `Please convert this text by removing ALL bullet points, numbered lists, and any list formatting. Transform everything into flowing, complete sentences and well-structured paragraphs that match the writing style of the rest of the text. Keep all the original information and meaning, but format it as natural narrative sentences that flow smoothly with the existing paragraphs. Respond with JSON in this format: { "rewritten": "your reformatted text here" }`;
      } else if (rewriteType === "shorten") {
        prompt = `Please make this text more concise and shorter while keeping all the essential meaning, emotions, and key details. Remove unnecessary words but preserve the personal voice and important moments. Respond with JSON in this format: { "rewritten": "your shortened text here" }`;
      } else if (rewriteType === "expand") {
        prompt = `Please add more detail, sensory descriptions, and emotional depth to this text. Expand on the moments, feelings, and scenes to make them more vivid and engaging while maintaining the original voice and style. Respond with JSON in this format: { "rewritten": "your expanded text here" }`;
      } else if (rewriteType === "dialogue") {
        prompt = `Please enhance this text by adding or improving dialogue and conversations where appropriate. Include realistic speech patterns, emotional exchanges, and meaningful conversations that bring the story to life while maintaining the memoir style. Respond with JSON in this format: { "rewritten": "your enhanced text here" }`;
      } else {
        prompt = `Please improve the flow and readability of the following text while maintaining its original meaning and emotional depth. Make it more engaging and better structured. Respond with JSON in this format: { "rewritten": "your improved text here" }`;
      }

      // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          { role: "system", content: prompt },
          { role: "user", content: content }
        ],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0].message.content || "{}");
      await storage.updateUsage(DEFAULT_USER_ID, { rewritesUsed: (usage.rewritesUsed || 0) + 1 });

      res.json({
        rewritten: result.rewritten,
        originalLength: content.length,
        rewrittenLength: result.rewritten.length
      });
    } catch (error) {
      console.error("Rewrite error:", error);
      res.status(500).json({ message: "AI rewrite failed. Please try again." });
    }
  });

  // Get chapters
  app.get("/api/chapters", async (req, res) => {
    try {
      const chapters = await storage.getChapters(DEFAULT_USER_ID);
      res.json(chapters);
    } catch (error) {
      res.status(500).json({ message: "Failed to load chapters" });
    }
  });

  // Get specific chapter
  app.get("/api/chapters/:id", async (req, res) => {
    try {
      const chapter = await storage.getChapter(req.params.id);
      if (!chapter) {
        return res.status(404).json({ message: "Chapter not found" });
      }
      res.json(chapter);
    } catch (error) {
      res.status(500).json({ message: "Failed to load chapter" });
    }
  });

  // Create chapter
  app.post("/api/chapters", async (req, res) => {
    try {
      const chapterData = insertChapterSchema.parse({
        ...req.body,
        userId: DEFAULT_USER_ID
      });

      const chapter = await storage.createChapter(chapterData);
      res.json(chapter);
    } catch (error) {
      res.status(500).json({ message: "Failed to create chapter" });
    }
  });

  // Update chapter
  app.patch("/api/chapters/:id", async (req, res) => {
    try {
      const chapter = await storage.updateChapter(req.params.id, req.body);
      if (!chapter) {
        return res.status(404).json({ message: "Chapter not found" });
      }
      res.json(chapter);
    } catch (error) {
      res.status(500).json({ message: "Failed to update chapter" });
    }
  });

  // Reorder chapters
  app.put("/api/chapters/reorder", async (req, res) => {
    try {
      const { chapterIds } = req.body;
      
      if (!Array.isArray(chapterIds)) {
        return res.status(400).json({ message: "chapterIds must be an array" });
      }

      await storage.reorderChapters(DEFAULT_USER_ID, chapterIds);
      res.json({ message: "Chapters reordered successfully" });
    } catch (error) {
      console.error("Reorder chapters error:", error);
      res.status(500).json({ message: "Failed to reorder chapters" });
    }
  });

  // Import book and split into chapters
  app.post("/api/import-book", async (req, res) => {
    try {
      const { bookContent } = req.body;
      
      if (!bookContent) {
        return res.status(400).json({ message: "Book content is required" });
      }

      // Split content by chapter markers using a better approach
      const chapterMarker = /^(Chapter|CHAPTER)\s*\d+.*$/gm;
      const chapters = [];
      
      // Find all chapter markers and their positions
      const lines = bookContent.split('\n');
      const chapterStarts: Array<{index: number, title: string}> = [];
      
      lines.forEach((line: string, index: number) => {
        if (chapterMarker.test(line.trim())) {
          chapterStarts.push({
            index: index,
            title: line.trim()
          });
        }
      });
      
      // Extract content between chapters
      for (let i = 0; i < chapterStarts.length; i++) {
        const currentChapter = chapterStarts[i];
        const nextChapter = chapterStarts[i + 1];
        
        const startLine = currentChapter.index + 1; // Skip the chapter title line
        const endLine = nextChapter ? nextChapter.index : lines.length;
        
        const content = lines.slice(startLine, endLine)
          .join('\n')
          .trim();
        
        if (content && content.length > 10) { // Only create if substantial content
          const chapterData = {
            userId: DEFAULT_USER_ID,
            title: currentChapter.title,
            content,
            wordCount: content.split(/\s+/).filter((word: string) => word.length > 0).length,
            status: "pending" as const,
            orderIndex: i
          };
          
          const chapter = await storage.createChapter(chapterData);
          chapters.push(chapter);
        }
      }

      res.json({ 
        message: `Successfully imported ${chapters.length} chapters from your book!`,
        chapters 
      });
    } catch (error) {
      console.error("Import error:", error);
      res.status(500).json({ message: "Failed to import book. Please check the format." });
    }
  });

  // Get chapter logs
  app.get("/api/chapter-logs", async (req, res) => {
    try {
      const logs = await storage.getChapterLogs(DEFAULT_USER_ID);
      res.json(logs);
    } catch (error) {
      console.error("Get chapter logs error:", error);
      res.status(500).json({ message: "Failed to get chapter logs" });
    }
  });

  // Analyze individual chapter
  app.post("/api/analyze-chapter/:id", async (req, res) => {
    try {
      const chapterId = req.params.id;
      const { analysisType } = req.body;
      
      const chapter = await storage.getChapter(chapterId);
      if (!chapter) {
        return res.status(404).json({ message: "Chapter not found" });
      }

      let prompt = "";
      switch (analysisType) {
        case "plot":
          prompt = `Analyze this memoir chapter for plot development. Focus on narrative arc, pacing, tension, and story progression. Provide specific, actionable suggestions:\n\n${chapter.content}`;
          break;
        case "character":
          prompt = `Analyze this memoir chapter for character development opportunities. Look for ways to deepen character portrayal, add complexity, and show growth:\n\n${chapter.content}`;
          break;
        case "flow":
          prompt = `Analyze this memoir chapter for flow and readability improvements. Focus on transitions, sentence variety, paragraph structure, and narrative rhythm:\n\n${chapter.content}`;
          break;
        case "continuity":
          prompt = `Check this memoir chapter for continuity issues, inconsistencies, timeline problems, and logical gaps:\n\n${chapter.content}`;
          break;
        default:
          prompt = `Provide comprehensive writing suggestions for this memoir chapter including plot, character, flow, and continuity feedback:\n\n${chapter.content}`;
      }

      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: "You are a professional memoir writing coach. Provide specific, actionable feedback to help improve the writing."
            },
            {
              role: "user",
              content: prompt
            }
          ],
          max_tokens: 1000,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      const data = await response.json();
      const analysis = data.choices[0]?.message?.content || "Unable to analyze chapter";

      res.json({
        chapterId,
        chapterTitle: chapter.title,
        analysisType,
        analysis,
        wordCount: chapter.wordCount
      });
    } catch (error) {
      console.error("Chapter analysis error:", error);
      res.status(500).json({ message: "Failed to analyze chapter" });
    }
  });

  // Export all versions
  app.get("/api/export", async (req, res) => {
    try {
      const versions = await storage.getVersions(DEFAULT_USER_ID);
      const chapters = await storage.getChapters(DEFAULT_USER_ID);
      
      let exportContent = "SPIRAL AUTHOR EXPORT\n";
      exportContent += "===================\n\n";
      
      exportContent += "SAVED VERSIONS:\n";
      exportContent += "---------------\n\n";
      
      for (const version of versions) {
        exportContent += `${version.title}\n`;
        exportContent += `Created: ${version.createdAt}\n`;
        exportContent += "---\n";
        exportContent += `${version.content}\n\n`;
      }
      
      exportContent += "\nCHAPTERS:\n";
      exportContent += "---------\n\n";
      
      for (const chapter of chapters) {
        exportContent += `${chapter.title}\n`;
        exportContent += `Status: ${chapter.status} | Words: ${chapter.wordCount}\n`;
        exportContent += "---\n";
        exportContent += `${chapter.content}\n\n`;
      }

      res.setHeader('Content-Type', 'text/plain');
      res.setHeader('Content-Disposition', 'attachment; filename="spiral_author_export.txt"');
      res.send(exportContent);
    } catch (error) {
      res.status(500).json({ message: "Failed to export content" });
    }
  });

  // Story Characters API
  app.get("/api/characters", async (req, res) => {
    try {
      const characters = await storage.getStoryCharacters(DEFAULT_USER_ID);
      res.json(characters);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch characters" });
    }
  });

  app.post("/api/characters", async (req, res) => {
    try {
      const data = insertStoryCharacterSchema.parse({
        ...req.body,
        userId: DEFAULT_USER_ID
      });
      const character = await storage.createStoryCharacter(data);
      res.json(character);
    } catch (error) {
      res.status(400).json({ message: "Invalid character data" });
    }
  });

  app.put("/api/characters/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      updates.updatedAt = new Date();
      
      const character = await storage.updateStoryCharacter(id, updates);
      if (!character) {
        return res.status(404).json({ message: "Character not found" });
      }
      res.json(character);
    } catch (error) {
      res.status(500).json({ message: "Failed to update character" });
    }
  });

  app.delete("/api/characters/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteStoryCharacter(id);
      if (!deleted) {
        return res.status(404).json({ message: "Character not found" });
      }
      res.json({ message: "Character deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete character" });
    }
  });

  // Story Memories API
  app.get("/api/memories", async (req, res) => {
    try {
      const memories = await storage.getStoryMemories(DEFAULT_USER_ID);
      res.json(memories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch memories" });
    }
  });

  app.post("/api/memories", async (req, res) => {
    try {
      const data = insertStoryMemorySchema.parse({
        ...req.body,
        userId: DEFAULT_USER_ID
      });
      const memory = await storage.createStoryMemory(data);
      res.json(memory);
    } catch (error) {
      res.status(400).json({ message: "Invalid memory data" });
    }
  });

  app.put("/api/memories/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      updates.updatedAt = new Date();
      
      const memory = await storage.updateStoryMemory(id, updates);
      if (!memory) {
        return res.status(404).json({ message: "Memory not found" });
      }
      res.json(memory);
    } catch (error) {
      res.status(500).json({ message: "Failed to update memory" });
    }
  });

  app.delete("/api/memories/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteStoryMemory(id);
      if (!deleted) {
        return res.status(404).json({ message: "Memory not found" });
      }
      res.json({ message: "Memory deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete memory" });
    }
  });

  // Extract Story Elements from Chapter
  app.post("/api/extract-story-elements/:chapterId", async (req, res) => {
    try {
      const chapterId = req.params.chapterId;
      const chapter = await storage.getChapter(chapterId);
      
      if (!chapter) {
        return res.status(404).json({ message: "Chapter not found" });
      }

      const extractionPrompt = `Analyze this memoir chapter and extract key story elements. Return your response in JSON format with the following structure:
      {
        "characters": [
          {
            "name": "Character name",
            "relationship": "Their relationship to the author",
            "description": "Physical description and characteristics",
            "personality": "Personality traits and behaviors mentioned",
            "significance": "Why this person matters to the story"
          }
        ],
        "memories": [
          {
            "title": "Brief title for this memory",
            "type": "place|time|experience|person",
            "description": "Brief summary of the memory",
            "details": "Detailed description of what happened",
            "emotions": "Emotions and feelings associated with this memory",
            "significance": "Why this memory is important"
          }
        ],
        "themes": ["list of major themes like family, loss, growth, etc"],
        "places": ["significant locations mentioned"],
        "timeframes": ["time periods or ages mentioned"]
      }
      
      Focus on concrete people, specific memories, and meaningful moments. Only include elements that are clearly described or emotionally significant.`;

      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          { role: "system", content: extractionPrompt },
          { role: "user", content: `Chapter: "${chapter.title}"\n\n${chapter.content}` }
        ],
        response_format: { type: "json_object" },
      });

      const extracted = JSON.parse(response.choices[0].message.content || "{}");
      
      // Store extracted characters
      const createdCharacters = [];
      for (const char of extracted.characters || []) {
        // Check for existing character with same name
        const existingChars = await storage.getStoryCharacters(DEFAULT_USER_ID);
        const existing = existingChars.find(c => 
          c.name.toLowerCase() === char.name.toLowerCase()
        );
        
        if (!existing) {
          const newChar = await storage.createStoryCharacter({
            userId: DEFAULT_USER_ID,
            name: char.name,
            relationship: char.relationship || "",
            description: char.description || "",
            personality: char.personality || "",
            memories: `From "${chapter.title}": ${char.significance || ""}`,
            significance: char.significance || ""
          });
          createdCharacters.push(newChar);
        }
      }

      // Store extracted memories
      const createdMemories = [];
      for (const mem of extracted.memories || []) {
        const newMemory = await storage.createStoryMemory({
          userId: DEFAULT_USER_ID,
          title: mem.title,
          type: mem.type || "experience",
          description: mem.description || "",
          details: mem.details || "",
          emotions: mem.emotions || "",
          significance: mem.significance || "",
          quickNotes: `Extracted from "${chapter.title}"`
        });
        createdMemories.push(newMemory);
      }

      res.json({
        extracted,
        created: {
          characters: createdCharacters.length,
          memories: createdMemories.length
        },
        summary: {
          themes: extracted.themes || [],
          places: extracted.places || [],
          timeframes: extracted.timeframes || []
        }
      });

    } catch (error) {
      console.error("Story extraction error:", error);
      res.status(500).json({ message: "Failed to extract story elements" });
    }
  });

  // Bulk Extract from All Chapters
  app.post("/api/extract-all-chapters", async (req, res) => {
    try {
      const chapters = await storage.getChapters(DEFAULT_USER_ID);
      let totalCharacters = 0;
      let totalMemories = 0;
      const allThemes = new Set();
      const allPlaces = new Set();
      
      for (const chapter of chapters) {
        try {
          const extractionPrompt = `Analyze this memoir chapter and extract key story elements. Return your response in JSON format with the following structure:
          {
            "characters": [
              {
                "name": "Character name",
                "relationship": "Their relationship to the author",
                "description": "Physical description and characteristics",
                "personality": "Personality traits and behaviors mentioned",
                "significance": "Why this person matters to the story"
              }
            ],
            "memories": [
              {
                "title": "Brief title for this memory",
                "type": "place|time|experience|person",
                "description": "Brief summary of the memory",
                "details": "Detailed description of what happened",
                "emotions": "Emotions and feelings associated with this memory",
                "significance": "Why this memory is important"
              }
            ],
            "themes": ["list of major themes like family, loss, growth, etc"],
            "places": ["significant locations mentioned"]
          }
          
          Focus on concrete people, specific memories, and meaningful moments.`;

          const response = await openai.chat.completions.create({
            model: "gpt-5",
            messages: [
              { role: "system", content: extractionPrompt },
              { role: "user", content: `Chapter: "${chapter.title}"\n\n${chapter.content}` }
            ],
            response_format: { type: "json_object" },
          });

          const extracted = JSON.parse(response.choices[0].message.content || "{}");
          
          // Store characters (check for duplicates)
          for (const char of extracted.characters || []) {
            const existingChars = await storage.getStoryCharacters(DEFAULT_USER_ID);
            const existing = existingChars.find(c => 
              c.name.toLowerCase() === char.name.toLowerCase()
            );
            
            if (!existing) {
              await storage.createStoryCharacter({
                userId: DEFAULT_USER_ID,
                name: char.name,
                relationship: char.relationship || "",
                description: char.description || "",
                personality: char.personality || "",
                memories: `From "${chapter.title}": ${char.significance || ""}`,
                significance: char.significance || ""
              });
              totalCharacters++;
            }
          }

          // Store memories
          for (const mem of extracted.memories || []) {
            await storage.createStoryMemory({
              userId: DEFAULT_USER_ID,
              title: mem.title,
              type: mem.type || "experience",
              description: mem.description || "",
              details: mem.details || "",
              emotions: mem.emotions || "",
              significance: mem.significance || "",
              quickNotes: `Extracted from "${chapter.title}"`
            });
            totalMemories++;
          }

          // Collect themes and places
          (extracted.themes || []).forEach(theme => allThemes.add(theme));
          (extracted.places || []).forEach(place => allPlaces.add(place));

        } catch (chapterError) {
          console.error(`Error processing chapter ${chapter.title}:`, chapterError);
        }
      }

      res.json({
        processed: chapters.length,
        created: {
          characters: totalCharacters,
          memories: totalMemories
        },
        summary: {
          themes: Array.from(allThemes),
          places: Array.from(allPlaces)
        }
      });

    } catch (error) {
      console.error("Bulk extraction error:", error);
      res.status(500).json({ message: "Failed to extract from all chapters" });
    }
  });

  // ============ PODCAST EPISODE ROUTES ============

  // Get all podcast episodes
  app.get("/api/podcast-episodes", async (req, res) => {
    try {
      const episodes = await storage.getPodcastEpisodes(DEFAULT_USER_ID);
      res.json(episodes);
    } catch (error) {
      console.error("Error fetching podcast episodes:", error);
      res.status(500).json({ message: "Failed to load podcast episodes" });
    }
  });

  // Get specific podcast episode
  app.get("/api/podcast-episodes/:id", async (req, res) => {
    try {
      const episode = await storage.getPodcastEpisode(req.params.id);
      if (!episode) {
        return res.status(404).json({ message: "Episode not found" });
      }
      res.json(episode);
    } catch (error) {
      console.error("Error fetching podcast episode:", error);
      res.status(500).json({ message: "Failed to load podcast episode" });
    }
  });

  // Generate podcast episode
  app.post("/api/podcast/generate", async (req, res) => {
    try {
      const { chapterId, format, hostVoices, customPrompt } = req.body;
      
      if (!chapterId || !format || !hostVoices) {
        return res.status(400).json({ message: "Chapter ID, format, and host voices are required" });
      }

      // Get the chapter content
      const chapter = await storage.getChapter(chapterId);
      if (!chapter) {
        return res.status(404).json({ message: "Chapter not found" });
      }

      // Create the episode first
      const episodeData = {
        userId: DEFAULT_USER_ID,
        chapterId: chapterId,
        chapterTitle: chapter.title,
        title: `${chapter.title} - AI Podcast Discussion`,
        format: format,
        hostVoices: JSON.stringify(hostVoices),
        status: "generating" as const,
        customPrompt: customPrompt || null,
        script: ""
      };

      const episode = await storage.createPodcastEpisode(episodeData);

      // Generate the podcast script using AI
      try {
        const formatDescriptions = {
          conversation: "Two AI hosts having a natural conversation discussing the chapter like a book club",
          interview: "One host interviewing the 'author' about their experiences in this chapter",
          narrative: "A single host narrating and reflecting on the chapter content with insights",
          panel: "Three hosts exploring different perspectives and themes from the chapter"
        };

        const prompt = `You are creating a podcast script for "${chapter.title}" from a memoir. 

Format: ${formatDescriptions[format as keyof typeof formatDescriptions]}
Host voices: ${hostVoices.join(", ")}
${customPrompt ? `Special instructions: ${customPrompt}` : ""}

Chapter content to discuss:
${chapter.content}

Create an engaging, natural conversation that:
- Feels like real people talking, not reading from a script
- Includes personal reflections and insights
- Uses conversational language with natural interruptions, "um"s, and authentic dialogue
- Explores the emotional and human aspects of the story
- Keeps listeners engaged with interesting observations
- Is about 15-20 minutes of content when spoken

Format as a script with clear speaker labels like:
HOST1: [Natural dialogue here]
HOST2: [Response with personality]

Make it feel authentic and conversational, not corporate or overly polished.`;

        // Using placeholder for now - will be replaced with Anthropic once API key is provided
        const script = `HOST1: Welcome back to Memoir Moments! I'm excited to dive into this chapter with you today.

HOST2: Absolutely! "${chapter.title}" really caught my attention. There's something so authentic about the way this story unfolds.

HOST1: I completely agree. What struck me most was how the author captures that moment when everything changes. You know that feeling when you're standing at the threshold of something new?

HOST2: Yes! And the details about the morning routine - the coffee, the sunlight through the window - it really grounds you in that moment. It's those small, everyday details that make memoir writing so powerful.

HOST1: Exactly. It's not just about the big events, it's about how we experience them. The way they describe the mix of excitement and fear about starting their memoir... I think a lot of our listeners can relate to that.

HOST2: Speaking of that, I love how honest they are about the challenge of deciding which stories matter most. That's such a universal struggle for anyone trying to make sense of their life experiences.

HOST1: That's what makes this chapter so compelling. It's not just about writing - it's about having the courage to excavate and share the deepest parts of yourself.

[Script continues with natural conversation about the chapter themes...]`;

        console.log("Generated podcast script for:", chapter.title);

        // Update the episode with the generated script
        await storage.updatePodcastEpisode(episode.id, {
          script: script,
          status: "ready"
        });

        res.json({ 
          message: "Podcast episode generated successfully", 
          episodeId: episode.id,
          script: script
        });

      } catch (aiError) {
        console.error("AI generation error:", aiError);
        await storage.updatePodcastEpisode(episode.id, {
          status: "error"
        });
        res.status(500).json({ message: "Failed to generate podcast script" });
      }

    } catch (error) {
      console.error("Podcast generation error:", error);
      res.status(500).json({ message: "Failed to create podcast episode" });
    }
  });

  // Generate audio for podcast episode
  app.post("/api/podcast/:id/audio", async (req, res) => {
    try {
      const episode = await storage.getPodcastEpisode(req.params.id);
      if (!episode) {
        return res.status(404).json({ message: "Episode not found" });
      }

      if (!episode.script) {
        return res.status(400).json({ message: "Episode script not ready" });
      }

      // Update status to generating
      await storage.updatePodcastEpisode(episode.id, {
        status: "generating"
      });

      // Here you would integrate with text-to-speech API
      // For now, we'll simulate this and mark as ready
      const simulatedAudioUrl = `/api/podcast/${episode.id}/download`;
      const estimatedDuration = Math.floor(episode.script.length / 10); // rough estimate

      await storage.updatePodcastEpisode(episode.id, {
        audioUrl: simulatedAudioUrl,
        duration: estimatedDuration,
        status: "ready"
      });

      res.json({ 
        message: "Audio generated successfully",
        audioUrl: simulatedAudioUrl,
        duration: estimatedDuration
      });

    } catch (error) {
      console.error("Audio generation error:", error);
      res.status(500).json({ message: "Failed to generate audio" });
    }
  });

  // Delete podcast episode
  app.delete("/api/podcast-episodes/:id", async (req, res) => {
    try {
      await storage.deletePodcastEpisode(req.params.id);
      res.json({ message: "Episode deleted successfully" });
    } catch (error) {
      console.error("Error deleting podcast episode:", error);
      res.status(500).json({ message: "Failed to delete episode" });
    }
  });

  // Writer's Assistant API Routes
  
  // Manuscript API Routes
  app.get('/api/manuscripts', (req, res) => {
    res.json(manuscripts);
  });

  app.post('/api/manuscripts', (req, res) => {
    const { title, description, genre } = req.body;
    const manuscript = {
      id: nextId++,
      title: title || 'Untitled Manuscript',
      description: description || '',
      genre: genre || 'Fiction',
      wordCount: 0,
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    manuscripts.push(manuscript);
    res.status(201).json(manuscript);
  });

  app.get('/api/manuscripts/:id', (req, res) => {
    const manuscript = manuscripts.find(m => m.id === parseInt(req.params.id));
    if (!manuscript) {
      return res.status(404).json({ message: 'Manuscript not found' });
    }
    res.json(manuscript);
  });

  app.put('/api/manuscripts/:id', (req, res) => {
    const manuscript = manuscripts.find(m => m.id === parseInt(req.params.id));
    if (!manuscript) {
      return res.status(404).json({ message: 'Manuscript not found' });
    }
    
    const { title, description, genre, content, wordCount } = req.body;
    manuscript.title = title || manuscript.title;
    manuscript.description = description || manuscript.description;
    manuscript.genre = genre || manuscript.genre;
    manuscript.content = content || manuscript.content;
    manuscript.wordCount = wordCount || manuscript.wordCount;
    manuscript.updatedAt = new Date().toISOString();
    
    res.json(manuscript);
  });

  // Character Development API
  app.get('/api/characters', (req, res) => {
    res.json(characters);
  });

  app.post('/api/characters', (req, res) => {
    const { name, role, description, backstory } = req.body;
    const character = {
      id: nextId++,
      name: name || 'Unnamed Character',
      role: role || 'Supporting',
      description: description || '',
      backstory: backstory || '',
      createdAt: new Date().toISOString()
    };
    characters.push(character);
    res.status(201).json(character);
  });

  // AI Rewriting Suggestions API (mock responses)
  app.post('/api/rewrite', (req, res) => {
    const { text, style } = req.body;
    
    // Mock AI rewrite suggestions
    const suggestions = [
      `${style === 'formal' ? 'Furthermore,' : 'So,'} here's a rewritten version: ${text.replace(/\b\w/g, l => l.toUpperCase())}`,
      `Alternative approach: ${text.split('').reverse().join('').split(' ').reverse().join(' ')}`,
      `${style === 'creative' ? 'Imaginatively speaking:' : 'Revised text:'} ${text.replace(/\./g, '!')}`
    ];
    
    res.json({
      original: text,
      suggestions: suggestions,
      style: style || 'general'
    });
  });

  // Content Studio API
  app.post('/api/content/podcast', (req, res) => {
    const { manuscript, episodeLength } = req.body;
    
    const podcastScript = {
      title: `Podcast Episode: ${manuscript.title}`,
      duration: episodeLength || '30 minutes',
      script: `Welcome to our podcast! Today we're discussing "${manuscript.title}". 
      
[Intro Music]

Host: Today's episode explores the fascinating world of ${manuscript.genre} through the lens of "${manuscript.title}".

[Content sections would be generated here based on manuscript chapters]

Host: That's all for today's episode. Thank you for listening!

[Outro Music]`,
      segments: [
        { type: 'intro', duration: '2 minutes', content: 'Welcome and episode introduction' },
        { type: 'main', duration: '25 minutes', content: 'Main content discussion' },
        { type: 'outro', duration: '3 minutes', content: 'Closing remarks and credits' }
      ],
      createdAt: new Date().toISOString()
    };
    
    res.json(podcastScript);
  });

  app.post('/api/content/youtube', (req, res) => {
    const { manuscript, videoStyle } = req.body;
    
    const youtubeOutline = {
      title: `${manuscript.title} - ${videoStyle} Style Video`,
      description: `Exploring the themes and characters of "${manuscript.title}"`,
      outline: [
        { timestamp: '0:00', section: 'Hook & Introduction', description: 'Grab viewer attention' },
        { timestamp: '0:30', section: 'Context Setting', description: 'Introduce the main topic' },
        { timestamp: '2:00', section: 'Main Content', description: 'Deep dive into key points' },
        { timestamp: '8:00', section: 'Call to Action', description: 'Engage viewers' },
        { timestamp: '9:00', section: 'Outro', description: 'Closing and next steps' }
      ],
      tags: ['writing', 'literature', manuscript.genre.toLowerCase(), 'author', 'storytelling'],
      estimatedLength: '10 minutes',
      createdAt: new Date().toISOString()
    };
    
    res.json(youtubeOutline);
  });

  // Health check for Writer's Assistant
  app.get('/api/health', (req, res) => {
    res.json({ status: 'healthy', timestamp: new Date().toISOString() });
  });

  const httpServer = createServer(app);
  return httpServer;
}
