import React, { useState } from 'react';
import { Card, Button } from '@spiral/ui';
import { 
  Video, 
  Radio, 
  FileText, 
  Download, 
  Play, 
  Pause,
  Clock,
  Users,
  Target,
  MessageSquare,
  Sparkles,
  Eye,
  ThumbsUp
} from 'lucide-react';

interface ContentPiece {
  id: string;
  type: 'youtube' | 'podcast' | 'blog' | 'social';
  title: string;
  content: string;
  duration?: string;
  wordCount: number;
  status: 'draft' | 'generated' | 'ready';
}

export function ContentStudio() {
  const [selectedChapter, setSelectedChapter] = useState("");
  const [contentType, setContentType] = useState("youtube");
  const [contentPieces, setContentPieces] = useState<ContentPiece[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [customPrompt, setCustomPrompt] = useState("");

  const contentFormats = [
    {
      id: "youtube",
      name: "YouTube Video Script",
      icon: Video,
      description: "Full video script with hooks, transitions, and call-to-actions",
      features: ["Engaging opening hook", "Structured segments", "Visual cues", "Audience engagement"],
      color: "red"
    },
    {
      id: "podcast",
      name: "Podcast Episode",
      icon: Radio,
      description: "Audio-first content with natural conversation flow",
      features: ["Intro/outro music cues", "Natural transitions", "Discussion points", "Sponsor segments"],
      color: "purple"
    },
    {
      id: "blog",
      name: "Blog Post Series",
      icon: FileText,
      description: "SEO-optimized blog content with proper structure",
      features: ["SEO headings", "Engaging intro", "Actionable content", "Call-to-action"],
      color: "blue"
    },
    {
      id: "social",
      name: "Social Media Content",
      icon: MessageSquare,
      description: "Platform-specific posts for Twitter, LinkedIn, Instagram",
      features: ["Platform optimization", "Hashtag suggestions", "Engagement hooks", "Cross-posting"],
      color: "green"
    }
  ];

  const generateContent = async () => {
    if (!selectedChapter) {
      alert("Please select a chapter first");
      return;
    }

    setIsGenerating(true);
    
    // Simulate content generation
    setTimeout(() => {
      const format = contentFormats.find(f => f.id === contentType);
      const newContent: ContentPiece = {
        id: Date.now().toString(),
        type: contentType as ContentPiece['type'],
        title: `${format?.name}: ${selectedChapter}`,
        content: generateMockContent(contentType),
        duration: contentType === 'youtube' ? '8:30' : contentType === 'podcast' ? '15:45' : undefined,
        wordCount: 450,
        status: 'generated'
      };
      
      setContentPieces(prev => [...prev, newContent]);
      setIsGenerating(false);
    }, 3000);
  };

  const generateMockContent = (type: string): string => {
    switch (type) {
      case 'youtube':
        return `[HOOK - 0:00-0:15]
"Have you ever wondered what it's like to completely change your life at 45? Today I'm sharing the story that changed everything for me..."

[INTRO - 0:15-0:30]
Welcome back to [Channel Name]! I'm sharing real stories that inspire and connect us. Don't forget to subscribe for weekly content.

[MAIN CONTENT - 0:30-7:00]
So picture this: It's 2020, I'm sitting in my kitchen with my morning coffee...

[Visual cue: Show coffee cup, cozy kitchen setting]

The journey I'm about to share with you taught me three crucial life lessons:
1. Sometimes the biggest changes start with the smallest moments
2. Our stories have power to heal - both ourselves and others
3. It's never too late to write a new chapter

[B-ROLL SUGGESTIONS]
- Family photos from different decades
- Writing materials, journals
- Coffee shop or kitchen scenes

[CALL TO ACTION - 7:00-8:30]
What moment in your life deserves its own chapter? Share in the comments below - I read every single one.

If this resonated with you, check out my previous video about... [link]
And remember to hit that notification bell so you never miss these stories.

Thanks for being part of this journey with me. See you next week!`;

      case 'podcast':
        return `[INTRO MUSIC - 0:00-0:30]

HOST: Welcome back to Stories That Matter. I'm your host, and today we're diving into a chapter that explores the power of unexpected beginnings.

[MAIN DISCUSSION - 0:30-14:00]

The story we're exploring today takes place in 2020, in a small kitchen, with a simple cup of coffee. But as we'll discover, the smallest moments often carry the biggest transformations...

[Discussion points:]
- The significance of ordinary moments
- How writing helps us process life changes
- The courage required for vulnerability
- Finding your authentic voice

[SPONSOR BREAK - 14:00-14:30]
Today's episode is brought to you by...

[CLOSING - 14:30-15:45]
That's our story for today. What resonated most with you? Send me an email at...

Next week, we'll explore another chapter about... 

Until then, keep writing your story.

[OUTRO MUSIC - 15:45-16:00]`;

      case 'blog':
        return `# The Coffee Cup That Changed Everything: Finding Courage in Ordinary Moments

*Originally published on [Date]*

## Introduction

We often think life-changing moments come with fanfare - dramatic events, major announcements, obvious turning points. But sometimes, the most profound transformations begin in the quietest ways imaginable.

## The Morning That Started It All

Picture this: January 15th, 2020. A kitchen bathed in morning sunlight. A simple cup of coffee. And a decision that would reshape everything.

## Three Lessons I Learned

### 1. Small Moments, Big Impact
The journey taught me that...

### 2. The Power of Vulnerability
Sharing our stories requires...

### 3. It's Never Too Late
At any age, we can...

## Your Turn

What ordinary moment in your life carries extraordinary significance? What story are you ready to tell?

## Connect With Me

This story is part of my ongoing memoir project. You can follow along with my writing journey...

*What resonated with you in this story? I'd love to hear from you in the comments below.*`;

      case 'social':
        return `**Twitter Thread (8 tweets):**

🧵 1/8 The morning that changed my life started with coffee in my kitchen. Sometimes the biggest transformations begin in the smallest moments.

2/8 It was January 15th, 2020. I was 45, sitting with my morning coffee, when my daughter's question about family history hit me like lightning.

3/8 "Tell me about our family story, Mom." Such a simple request. But it made me realize - I had decades of stories I'd never shared.

4/8 Growing up in small-town Michigan, working in Dad's hardware store, becoming a teacher... each chapter built on the last.

5/8 But which moments mattered most? Which experiences could help others on similar journeys?

6/8 That morning, I opened my laptop and started typing. The cursor blinked on that blank page like it was daring me to begin.

7/8 Writing my memoir wasn't just about preserving memories - it was about excavating the deepest parts of my life with honesty and vulnerability.

8/8 What story from your life deserves to be told? Sometimes the most powerful narratives start with the simplest question. ✨

**LinkedIn Post:**
The most profound life changes often begin in the most ordinary moments. This is the story of how a simple question from my daughter over coffee transformed my understanding of the power of storytelling...

**Instagram Caption:**
☕ Sometimes life-changing moments look like... coffee in your kitchen. This is the story of how one conversation with my daughter led me to write my memoir. What ordinary moment changed your life? Share below ⬇️

#memoir #storytelling #life #coffee #family #writing #transformation`;

      default:
        return "Generated content will appear here...";
    }
  };

  const selectedFormat = contentFormats.find(f => f.id === contentType);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-3 flex items-center gap-3">
          <Video className="text-red-600" size={36} />
          Content Studio
        </h1>
        <p className="text-lg text-gray-600">Transform your manuscript into engaging content for multiple platforms</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Panel - Creation Controls */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Sparkles size={20} />
              Create Content
            </h2>
            
            <div className="space-y-6">
              {/* Chapter Selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Select Chapter</label>
                <div className="p-4 border border-dashed border-gray-300 rounded-lg text-center">
                  <FileText className="mx-auto mb-2 text-gray-400" size={24} />
                  <p className="text-sm text-gray-600 mb-3">Import manuscript first</p>
                  <Button 
                    size="sm" 
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 w-full"
                  >
                    Import Manuscript
                  </Button>
                </div>
              </div>

              {/* Content Format Selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Content Format</label>
                <div className="grid gap-3">
                  {contentFormats.map((format) => {
                    const Icon = format.icon;
                    const isSelected = contentType === format.id;
                    
                    return (
                      <button
                        key={format.id}
                        onClick={() => setContentType(format.id)}
                        className={`p-4 text-left rounded-lg border-2 transition-colors ${
                          isSelected
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <Icon size={20} className={isSelected ? 'text-blue-600' : 'text-gray-500'} />
                          <div className="font-medium text-sm">{format.name}</div>
                        </div>
                        <div className="text-xs text-gray-600 mb-2">{format.description}</div>
                        <div className="flex flex-wrap gap-1">
                          {format.features.map((feature, idx) => (
                            <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Instructions */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Custom Instructions (Optional)</label>
                <textarea
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder="Add specific instructions for content generation..."
                  className="w-full p-3 border border-gray-300 rounded-md text-sm resize-none"
                  rows={3}
                />
              </div>

              {/* Generate Button */}
              <Button 
                onClick={generateContent}
                disabled={isGenerating || !selectedChapter}
                className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
              >
                {isGenerating ? (
                  <>
                    <Sparkles className="animate-spin mr-2" size={16} />
                    Generating Content...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2" size={16} />
                    Generate {selectedFormat?.name}
                  </>
                )}
              </Button>
            </div>
          </Card>
        </div>

        {/* Right Panel - Generated Content */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <FileText size={20} />
              Generated Content
            </h2>
            
            {contentPieces.length === 0 ? (
              <div className="text-center py-12">
                <Video className="mx-auto mb-4 text-gray-400" size={48} />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No content generated yet</h3>
                <p className="text-gray-600 mb-6">Select a chapter and content format to create engaging multi-platform content</p>
              </div>
            ) : (
              <div className="space-y-6">
                {contentPieces.map((piece) => {
                  const formatIcon = contentFormats.find(f => f.id === piece.type)?.icon || FileText;
                  const Icon = formatIcon;
                  
                  return (
                    <div key={piece.id} className="border border-gray-200 rounded-lg">
                      <div className="p-4 border-b border-gray-100">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Icon size={20} className="text-gray-600" />
                            <div>
                              <h3 className="font-medium">{piece.title}</h3>
                              <div className="flex items-center gap-4 text-sm text-gray-600">
                                <span>{piece.wordCount} words</span>
                                {piece.duration && <span>{piece.duration}</span>}
                                <span className={`px-2 py-1 rounded-full text-xs ${
                                  piece.status === 'ready' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                }`}>
                                  {piece.status}
                                </span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye size={14} className="mr-1" />
                              Preview
                            </Button>
                            <Button size="sm" variant="outline">
                              <Download size={14} className="mr-1" />
                              Download
                            </Button>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4">
                        <div className="bg-gray-50 p-4 rounded-lg max-h-96 overflow-y-auto">
                          <pre className="text-sm text-gray-700 whitespace-pre-wrap font-mono">
                            {piece.content}
                          </pre>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}