import React, { useState } from 'react';
import { Card, Button } from '@spiral/ui';
import { 
  Mic,
  Play,
  Pause,
  Download,
  RefreshCw,
  Users,
  Volume2,
  Settings,
  Sparkles,
  Clock,
  MessageCircle,
  ChevronRight,
  Radio
} from 'lucide-react';

// Voice options for AI hosts
const VOICE_OPTIONS = [
  { id: "nova", name: "Nova", description: "Warm, engaging female voice - perfect for storytelling", type: "premium" },
  { id: "onyx", name: "Onyx", description: "Deep, authoritative male voice - great for serious topics", type: "premium" },
  { id: "alloy", name: "Alloy", description: "Balanced, conversational voice - versatile for any content", type: "premium" },
  { id: "echo", name: "Echo", description: "Youthful, energetic voice - ideal for dynamic discussions", type: "premium" },
  { id: "fable", name: "Fable", description: "Wise, narrative voice - perfect for memoir content", type: "premium" },
  { id: "shimmer", name: "Shimmer", description: "Bright, clear voice - excellent for clarity", type: "premium" }
];

// Podcast format options
const PODCAST_FORMATS = [
  {
    id: "conversation",
    name: "Natural Conversation",
    description: "Two AI hosts discuss your chapter like a casual book club",
    hosts: 2,
    duration: "15-20 minutes"
  },
  {
    id: "interview",
    name: "Author Interview Style",
    description: "One host interviews the 'author' about their experiences",
    hosts: 2,
    duration: "10-15 minutes"
  },
  {
    id: "narrative",
    name: "Story Retelling",
    description: "Single host narrates and reflects on the chapter content",
    hosts: 1,
    duration: "8-12 minutes"
  },
  {
    id: "panel",
    name: "Panel Discussion",
    description: "Three hosts explore different perspectives on your story",
    hosts: 3,
    duration: "20-25 minutes"
  }
];

export function PodcastStudio() {
  const [selectedChapter, setSelectedChapter] = useState<string>("");
  const [podcastFormat, setPodcastFormat] = useState<string>("conversation");
  const [hostVoices, setHostVoices] = useState<string[]>(["nova", "onyx"]);
  const [customPrompt, setCustomPrompt] = useState("");
  const [episodes, setEpisodes] = useState<any[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGeneratePodcast = () => {
    if (!selectedChapter) {
      alert("Please select a chapter first");
      return;
    }

    setIsGenerating(true);
    
    // Simulate podcast generation
    setTimeout(() => {
      const newEpisode = {
        id: Date.now().toString(),
        title: `Episode ${episodes.length + 1}: ${selectedChapter}`,
        format: podcastFormat,
        script: `[Generated podcast script for ${selectedChapter}]`,
        duration: "15:30",
        status: "generated"
      };
      
      setEpisodes(prev => [...prev, newEpisode]);
      setIsGenerating(false);
    }, 3000);
  };

  const selectedFormat = PODCAST_FORMATS.find(f => f.id === podcastFormat);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-3 flex items-center gap-3">
          <Radio className="text-purple-600" size={36} />
          Podcast Studio
        </h1>
        <p className="text-lg text-gray-600">Transform your manuscript chapters into engaging AI-hosted podcast conversations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Panel - Creation Controls */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <MessageCircle size={20} />
              Create New Episode
            </h2>
            
            <div className="space-y-6">
              {/* Chapter Selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Select Chapter</label>
                <div className="p-4 border border-dashed border-gray-300 rounded-lg text-center">
                  <MessageCircle className="mx-auto mb-2 text-gray-400" size={24} />
                  <p className="text-sm text-gray-600 mb-3">Import manuscript chapters first</p>
                  <Button 
                    size="sm" 
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 w-full"
                  >
                    Import Manuscript
                  </Button>
                </div>
              </div>

              {/* Format Selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Podcast Format</label>
                <div className="grid gap-2">
                  {PODCAST_FORMATS.map((format) => (
                    <button
                      key={format.id}
                      onClick={() => setPodcastFormat(format.id)}
                      className={`p-3 text-left rounded-lg border-2 transition-colors ${
                        podcastFormat === format.id
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="font-medium text-sm">{format.name}</div>
                      <div className="text-xs text-gray-600">{format.description}</div>
                      <div className="text-xs text-purple-600 mt-1">
                        {format.hosts} host{format.hosts > 1 ? 's' : ''} • {format.duration}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Voice Selection */}
              {selectedFormat && (
                <div className="space-y-2">
                  <label className="text-sm font-medium">AI Host Voices</label>
                  <div className="grid gap-2">
                    {Array.from({ length: selectedFormat.hosts }, (_, index) => (
                      <div key={index} className="space-y-1">
                        <label className="text-xs text-gray-600">Host {index + 1}</label>
                        <select
                          value={hostVoices[index] || 'nova'}
                          onChange={(e) => {
                            const newVoices = [...hostVoices];
                            newVoices[index] = e.target.value;
                            setHostVoices(newVoices);
                          }}
                          className="w-full p-2 border border-gray-300 rounded-md text-sm"
                        >
                          {VOICE_OPTIONS.map((voice) => (
                            <option key={voice.id} value={voice.id}>
                              {voice.name} - {voice.description}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Custom Prompt */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Custom Instructions (Optional)</label>
                <textarea
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder="Add specific instructions for the podcast discussion..."
                  className="w-full p-3 border border-gray-300 rounded-md text-sm resize-none"
                  rows={3}
                />
              </div>

              {/* Generate Button */}
              <Button 
                onClick={handleGeneratePodcast}
                disabled={isGenerating || !selectedChapter}
                className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="animate-spin mr-2" size={16} />
                    Generating Podcast...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2" size={16} />
                    Generate Podcast Episode
                  </>
                )}
              </Button>
            </div>
          </Card>
        </div>

        {/* Right Panel - Episodes */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Play size={20} />
              Generated Episodes
            </h2>
            
            {episodes.length === 0 ? (
              <div className="text-center py-12">
                <Radio className="mx-auto mb-4 text-gray-400" size={48} />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No episodes yet</h3>
                <p className="text-gray-600 mb-6">Generate your first podcast episode from a manuscript chapter</p>
              </div>
            ) : (
              <div className="space-y-4">
                {episodes.map((episode) => (
                  <div key={episode.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-medium">{episode.title}</h3>
                        <p className="text-sm text-gray-600">
                          {episode.format} format • {episode.duration}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Play size={14} className="mr-1" />
                          Preview
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download size={14} className="mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded text-sm text-gray-700">
                      {episode.script}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}