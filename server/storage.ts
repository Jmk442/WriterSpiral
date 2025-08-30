import { type User, type InsertUser, type Version, type InsertVersion, type Chapter, type InsertChapter, type Usage, type InsertUsage, type ChapterLog, type InsertChapterLog, type StoryCharacter, type InsertStoryCharacter, type StoryMemory, type InsertStoryMemory, type PodcastEpisode, type InsertPodcastEpisode } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getVersions(userId: string): Promise<Version[]>;
  getVersion(id: string): Promise<Version | undefined>;
  createVersion(version: InsertVersion): Promise<Version>;
  deleteVersion(id: string): Promise<boolean>;
  
  getChapters(userId: string): Promise<Chapter[]>;
  getChapter(id: string): Promise<Chapter | undefined>;
  createChapter(chapter: InsertChapter): Promise<Chapter>;
  updateChapter(id: string, updates: Partial<Chapter>): Promise<Chapter | undefined>;
  deleteChapter(id: string): Promise<boolean>;
  reorderChapters(userId: string, chapterIds: string[]): Promise<void>;
  
  getUsage(userId: string): Promise<Usage | undefined>;
  updateUsage(userId: string, updates: Partial<InsertUsage>): Promise<Usage>;
  
  createChapterLog(log: InsertChapterLog): Promise<ChapterLog>;
  getChapterLogs(userId: string): Promise<ChapterLog[]>;
  
  getStoryCharacters(userId: string): Promise<StoryCharacter[]>;
  getStoryCharacter(id: string): Promise<StoryCharacter | undefined>;
  createStoryCharacter(character: InsertStoryCharacter): Promise<StoryCharacter>;
  updateStoryCharacter(id: string, updates: Partial<StoryCharacter>): Promise<StoryCharacter | undefined>;
  deleteStoryCharacter(id: string): Promise<boolean>;
  
  getStoryMemories(userId: string): Promise<StoryMemory[]>;
  getStoryMemory(id: string): Promise<StoryMemory | undefined>;
  createStoryMemory(memory: InsertStoryMemory): Promise<StoryMemory>;
  updateStoryMemory(id: string, updates: Partial<StoryMemory>): Promise<StoryMemory | undefined>;
  deleteStoryMemory(id: string): Promise<boolean>;
  
  getPodcastEpisodes(userId: string): Promise<PodcastEpisode[]>;
  getPodcastEpisode(id: string): Promise<PodcastEpisode | undefined>;
  createPodcastEpisode(episode: InsertPodcastEpisode): Promise<PodcastEpisode>;
  updatePodcastEpisode(id: string, updates: Partial<PodcastEpisode>): Promise<PodcastEpisode | undefined>;
  deletePodcastEpisode(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private versions: Map<string, Version>;
  private chapters: Map<string, Chapter>;
  private usage: Map<string, Usage>;
  private chapterLogs: Map<string, ChapterLog>;
  private storyCharacters: Map<string, StoryCharacter>;
  private storyMemories: Map<string, StoryMemory>;
  private podcastEpisodes: Map<string, PodcastEpisode>;

  constructor() {
    this.users = new Map();
    this.versions = new Map();
    this.chapters = new Map();
    this.usage = new Map();
    this.chapterLogs = new Map();
    this.storyCharacters = new Map();
    this.storyMemories = new Map();
    this.podcastEpisodes = new Map();
    
    // Create default user for demo
    const defaultUser: User = {
      id: "default",
      username: "demo",
      password: "demo",
      plan: "free",
      createdAt: new Date()
    };
    this.users.set("default", defaultUser);
    
    // Create default usage
    const defaultUsage: Usage = {
      id: randomUUID(),
      userId: "default",
      rewritesUsed: 0,
      versionsSaved: 0,
      lastReset: new Date()
    };
    this.usage.set("default", defaultUsage);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      plan: "free",
      createdAt: new Date() 
    };
    this.users.set(id, user);
    
    // Create usage record
    const usage: Usage = {
      id: randomUUID(),
      userId: id,
      rewritesUsed: 0,
      versionsSaved: 0,
      lastReset: new Date()
    };
    this.usage.set(id, usage);
    
    return user;
  }

  async getVersions(userId: string): Promise<Version[]> {
    return Array.from(this.versions.values()).filter(v => v.userId === userId);
  }

  async getVersion(id: string): Promise<Version | undefined> {
    return this.versions.get(id);
  }

  async createVersion(version: InsertVersion): Promise<Version> {
    const id = randomUUID();
    const newVersion: Version = { 
      ...version, 
      id, 
      userId: version.userId || null,
      createdAt: new Date() 
    };
    this.versions.set(id, newVersion);
    return newVersion;
  }

  async deleteVersion(id: string): Promise<boolean> {
    return this.versions.delete(id);
  }

  async getChapters(userId: string): Promise<Chapter[]> {
    return Array.from(this.chapters.values())
      .filter(c => c.userId === userId)
      .sort((a, b) => a.orderIndex - b.orderIndex);
  }

  async getChapter(id: string): Promise<Chapter | undefined> {
    return this.chapters.get(id);
  }

  async createChapter(chapter: InsertChapter): Promise<Chapter> {
    const id = randomUUID();
    const newChapter: Chapter = { 
      ...chapter, 
      id, 
      userId: chapter.userId || null,
      status: chapter.status || "pending",
      wordCount: chapter.wordCount || 0,
      createdAt: new Date() 
    };
    this.chapters.set(id, newChapter);
    return newChapter;
  }

  async updateChapter(id: string, updates: Partial<Chapter>): Promise<Chapter | undefined> {
    const chapter = this.chapters.get(id);
    if (!chapter) return undefined;
    
    const updated = { ...chapter, ...updates };
    this.chapters.set(id, updated);
    return updated;
  }

  async deleteChapter(id: string): Promise<boolean> {
    return this.chapters.delete(id);
  }

  async reorderChapters(userId: string, chapterIds: string[]): Promise<void> {
    // Get current chapter positions for logging
    const currentChapters = await this.getChapters(userId);
    const oldPositions = new Map(currentChapters.map(ch => [ch.id, ch.orderIndex]));
    
    // Update chapter order and log changes
    chapterIds.forEach(async (id, index) => {
      const chapter = this.chapters.get(id);
      if (chapter && chapter.userId === userId) {
        const oldPosition = oldPositions.get(id);
        chapter.orderIndex = index;
        this.chapters.set(id, chapter);
        
        // Update chapter title with new number
        const newChapterNumber = index + 1;
        const titleMatch = chapter.title.match(/^Chapter\s*\d+/);
        if (titleMatch) {
          chapter.title = chapter.title.replace(/^Chapter\s*\d+/, `Chapter ${newChapterNumber}`);
          this.chapters.set(id, chapter);
        }
        
        // Log the change
        if (oldPosition !== index) {
          await this.createChapterLog({
            userId,
            action: "reorder",
            chapterId: id,
            oldPosition,
            newPosition: index,
            details: JSON.stringify({
              chapterTitle: chapter.title,
              timestamp: new Date().toISOString()
            })
          });
        }
      }
    });
  }

  async getUsage(userId: string): Promise<Usage | undefined> {
    return this.usage.get(userId);
  }

  async updateUsage(userId: string, updates: Partial<InsertUsage>): Promise<Usage> {
    const current = this.usage.get(userId) || {
      id: randomUUID(),
      userId,
      rewritesUsed: 0,
      versionsSaved: 0,
      lastReset: new Date()
    };
    
    const updated = { ...current, ...updates };
    this.usage.set(userId, updated);
    return updated;
  }
  
  async createChapterLog(log: InsertChapterLog): Promise<ChapterLog> {
    const id = randomUUID();
    const newLog: ChapterLog = {
      id,
      userId: log.userId || null,
      action: log.action,
      chapterId: log.chapterId || null,
      oldPosition: log.oldPosition || null,
      newPosition: log.newPosition || null,
      details: log.details || null,
      timestamp: new Date()
    };
    this.chapterLogs.set(id, newLog);
    return newLog;
  }
  
  async getChapterLogs(userId: string): Promise<ChapterLog[]> {
    return Array.from(this.chapterLogs.values())
      .filter(log => log.userId === userId)
      .sort((a, b) => (b.timestamp?.getTime() || 0) - (a.timestamp?.getTime() || 0));
  }

  // Story Characters
  async getStoryCharacters(userId: string): Promise<StoryCharacter[]> {
    return Array.from(this.storyCharacters.values())
      .filter(character => character.userId === userId)
      .sort((a, b) => (b.updatedAt?.getTime() || 0) - (a.updatedAt?.getTime() || 0));
  }

  async getStoryCharacter(id: string): Promise<StoryCharacter | undefined> {
    return this.storyCharacters.get(id);
  }

  async createStoryCharacter(insertCharacter: InsertStoryCharacter): Promise<StoryCharacter> {
    const id = randomUUID();
    const now = new Date();
    const character: StoryCharacter = {
      id,
      userId: insertCharacter.userId || null,
      name: insertCharacter.name,
      relationship: insertCharacter.relationship,
      description: insertCharacter.description || "",
      personality: insertCharacter.personality || "",
      memories: insertCharacter.memories || "",
      significance: insertCharacter.significance || "",
      createdAt: now,
      updatedAt: now
    };
    this.storyCharacters.set(id, character);
    return character;
  }

  async updateStoryCharacter(id: string, updates: Partial<StoryCharacter>): Promise<StoryCharacter | undefined> {
    const character = this.storyCharacters.get(id);
    if (!character) return undefined;
    
    const updated: StoryCharacter = {
      ...character,
      ...updates,
      updatedAt: new Date()
    };
    this.storyCharacters.set(id, updated);
    return updated;
  }

  async deleteStoryCharacter(id: string): Promise<boolean> {
    return this.storyCharacters.delete(id);
  }

  // Story Memories
  async getStoryMemories(userId: string): Promise<StoryMemory[]> {
    return Array.from(this.storyMemories.values())
      .filter(memory => memory.userId === userId)
      .sort((a, b) => (b.updatedAt?.getTime() || 0) - (a.updatedAt?.getTime() || 0));
  }

  async getStoryMemory(id: string): Promise<StoryMemory | undefined> {
    return this.storyMemories.get(id);
  }

  async createStoryMemory(insertMemory: InsertStoryMemory): Promise<StoryMemory> {
    const id = randomUUID();
    const now = new Date();
    const memory: StoryMemory = {
      id,
      userId: insertMemory.userId || null,
      title: insertMemory.title,
      type: insertMemory.type || "experience",
      description: insertMemory.description,
      details: insertMemory.details || "",
      emotions: insertMemory.emotions || "",
      significance: insertMemory.significance || "",
      quickNotes: insertMemory.quickNotes || "",
      createdAt: now,
      updatedAt: now
    };
    this.storyMemories.set(id, memory);
    return memory;
  }

  async updateStoryMemory(id: string, updates: Partial<StoryMemory>): Promise<StoryMemory | undefined> {
    const memory = this.storyMemories.get(id);
    if (!memory) return undefined;
    
    const updated: StoryMemory = {
      ...memory,
      ...updates,
      updatedAt: new Date()
    };
    this.storyMemories.set(id, updated);
    return updated;
  }

  async deleteStoryMemory(id: string): Promise<boolean> {
    return this.storyMemories.delete(id);
  }

  // Podcast Episodes
  async getPodcastEpisodes(userId: string): Promise<PodcastEpisode[]> {
    return Array.from(this.podcastEpisodes.values())
      .filter(episode => episode.userId === userId)
      .sort((a, b) => (b.updatedAt?.getTime() || 0) - (a.updatedAt?.getTime() || 0));
  }

  async getPodcastEpisode(id: string): Promise<PodcastEpisode | undefined> {
    return this.podcastEpisodes.get(id);
  }

  async createPodcastEpisode(insertEpisode: InsertPodcastEpisode): Promise<PodcastEpisode> {
    const id = randomUUID();
    const now = new Date();
    const episode: PodcastEpisode = {
      id,
      userId: insertEpisode.userId || null,
      chapterId: insertEpisode.chapterId || null,
      chapterTitle: insertEpisode.chapterTitle,
      title: insertEpisode.title,
      format: insertEpisode.format,
      hostVoices: insertEpisode.hostVoices,
      script: insertEpisode.script || "",
      audioUrl: insertEpisode.audioUrl || null,
      duration: insertEpisode.duration || null,
      status: insertEpisode.status || "draft",
      customPrompt: insertEpisode.customPrompt || null,
      createdAt: now,
      updatedAt: now
    };
    this.podcastEpisodes.set(id, episode);
    return episode;
  }

  async updatePodcastEpisode(id: string, updates: Partial<PodcastEpisode>): Promise<PodcastEpisode | undefined> {
    const episode = this.podcastEpisodes.get(id);
    if (!episode) return undefined;
    
    const updated: PodcastEpisode = {
      ...episode,
      ...updates,
      updatedAt: new Date()
    };
    this.podcastEpisodes.set(id, updated);
    return updated;
  }

  async deletePodcastEpisode(id: string): Promise<boolean> {
    return this.podcastEpisodes.delete(id);
  }
}

export const storage = new MemStorage();
