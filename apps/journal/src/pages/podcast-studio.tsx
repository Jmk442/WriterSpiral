import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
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
} from "lucide-react";
import type { Chapter, PodcastEpisode } from '@shared/schema';
import { apiRequest } from "@/lib/queryClient";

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

// Helper function to safely parse hostVoices JSON
const parseHostVoices = (hostVoicesStr: string): string[] => {
  try {
    return JSON.parse(hostVoicesStr);
  } catch {
    return ["nova", "onyx"]; // fallback
  }
};

export default function PodcastStudio() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [selectedChapter, setSelectedChapter] = useState<string>("");
  const [podcastFormat, setPodcastFormat] = useState<string>("conversation");
  const [hostVoices, setHostVoices] = useState<string[]>(["nova", "onyx"]);
  const [customPrompt, setCustomPrompt] = useState("");
  const [selectedEpisode, setSelectedEpisode] = useState<string | null>(null);

  // Queries
  const { data: chapters = [], isLoading: chaptersLoading } = useQuery<Chapter[]>({
    queryKey: ['/api/chapters'],
  });

  const { data: episodes = [], isLoading: episodesLoading } = useQuery<PodcastEpisode[]>({
    queryKey: ['/api/podcast-episodes'],
  });

  // Mutations
  const generatePodcastMutation = useMutation({
    mutationFn: (data: {
      chapterId: string;
      format: string;
      hostVoices: string[];
      customPrompt?: string;
    }) => apiRequest('POST', '/api/podcast/generate', data),
    onSuccess: () => {
      toast({ title: "Podcast Generated!", description: "Your AI conversation is ready to listen to" });
      queryClient.invalidateQueries({ queryKey: ['/api/podcast-episodes'] });
    },
    onError: () => {
      toast({ title: "Generation Failed", description: "Please try again or adjust your settings", variant: "destructive" });
    }
  });

  const generateAudioMutation = useMutation({
    mutationFn: (episodeId: string) => apiRequest('POST', `/api/podcast/${episodeId}/audio`),
    onSuccess: () => {
      toast({ title: "Audio Generated!", description: "Your podcast episode is ready for download" });
      queryClient.invalidateQueries({ queryKey: ['/api/podcast-episodes'] });
    }
  });

  const createSampleChapterMutation = useMutation({
    mutationFn: () => apiRequest('POST', '/api/chapters', {
      userId: 'default',
      title: 'Chapter 1: A New Beginning',
      content: `The morning sun filtered through the kitchen window as I sat with my first cup of coffee, contemplating the journey that had brought me to this moment. It was January 15th, 2020, and everything was about to change.

I had spent months preparing for this day - the day I would finally start writing my memoir. The idea had been percolating in my mind for years, but it wasn't until my daughter asked me about our family history during Thanksgiving dinner that I realized how many stories I had yet to tell.

Growing up in small-town Michigan, I never imagined my life would take the turns it did. From working in my father's hardware store to eventually becoming a teacher, then a principal, and finally finding my calling as a writer - each chapter of my life seemed to build upon the last.

The hardest part wasn't remembering the events; it was deciding which stories mattered most. Which moments shaped not just my life, but the lives of those around me? Which experiences could offer wisdom, comfort, or inspiration to others walking similar paths?

As I opened my laptop and placed my fingers on the keys, I felt a familiar mix of excitement and trepidation. This was more than just writing - this was excavating the deepest parts of my life and presenting them with honesty and vulnerability.

The cursor blinked expectantly on the blank page. I took a deep breath, closed my eyes for a moment, and began to type...`,
      wordCount: 234,
      status: 'pending',
      orderIndex: 0
    }),
    onSuccess: () => {
      toast({ title: "Sample Chapter Created!", description: "You now have a chapter to create podcast episodes from" });
      queryClient.invalidateQueries({ queryKey: ['/api/chapters'] });
    }
  });

  const handleGeneratePodcast = () => {
    if (!selectedChapter) {
      toast({ title: "Select Chapter", description: "Please choose a chapter to create a podcast from", variant: "destructive" });
      return;
    }

    const format = PODCAST_FORMATS.find(f => f.id === podcastFormat);
    if (!format) return;

    // Ensure we have the right number of voices for the format
    const voices = hostVoices.slice(0, format.hosts);
    if (voices.length < format.hosts) {
      // Fill with default voices if needed
      const defaultVoices = ["nova", "onyx", "alloy"];
      while (voices.length < format.hosts) {
        voices.push(defaultVoices[voices.length % defaultVoices.length]);
      }
    }

    generatePodcastMutation.mutate({
      chapterId: selectedChapter,
      format: podcastFormat,
      hostVoices: voices,
      customPrompt: customPrompt.trim() || undefined
    });
  };

  const selectedFormat = PODCAST_FORMATS.find(f => f.id === podcastFormat);
  const selectedChapterData = chapters.find(c => c.id === selectedChapter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-3 flex items-center gap-3">
            <Radio className="text-purple-600" size={36} />
            Podcast Studio
          </h1>
          <p className="text-lg text-gray-600">Transform your memoir chapters into engaging AI-hosted podcast conversations</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Creation Controls */}
          <div className="lg:col-span-1 space-y-6">
            {/* Chapter Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle size={20} />
                  Create New Episode
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Chapter Selection */}
                <div className="space-y-2">
                  <Label>Select Chapter</Label>
                  {chapters.length === 0 ? (
                    <div className="p-4 border border-dashed border-gray-300 rounded-lg text-center">
                      <MessageCircle className="mx-auto mb-2 text-gray-400" size={24} />
                      <p className="text-sm text-gray-600 mb-3">No chapters available yet</p>
                      <div className="space-y-2">
                        <Button 
                          size="sm" 
                          className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 w-full"
                          onClick={() => window.location.href = '/chapter-manager'}
                        >
                          Import Your Chapters
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="w-full"
                          onClick={() => createSampleChapterMutation.mutate()}
                          disabled={createSampleChapterMutation.isPending}
                        >
                          {createSampleChapterMutation.isPending ? (
                            <>
                              <RefreshCw className="animate-spin mr-1" size={14} />
                              Creating...
                            </>
                          ) : (
                            'Create Sample Chapter'
                          )}
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Select value={selectedChapter} onValueChange={setSelectedChapter}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a chapter to convert..." />
                      </SelectTrigger>
                      <SelectContent>
                        {chapters.map((chapter) => (
                          <SelectItem key={chapter.id} value={chapter.id}>
                            {chapter.title} ({chapter.wordCount} words)
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>

                {/* Format Selection */}
                <div className="space-y-3">
                  <Label>Podcast Format</Label>
                  {PODCAST_FORMATS.map((format) => (
                    <div key={format.id} className="space-y-2">
                      <div
                        className={`p-4 border rounded-lg cursor-pointer transition-all ${
                          podcastFormat === format.id 
                            ? 'border-purple-500 bg-purple-50' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => setPodcastFormat(format.id)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{format.name}</h4>
                            <p className="text-sm text-gray-600 mt-1">{format.description}</p>
                            <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <Users size={12} />
                                {format.hosts} host{format.hosts > 1 ? 's' : ''}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock size={12} />
                                {format.duration}
                              </span>
                            </div>
                          </div>
                          {podcastFormat === format.id && (
                            <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                              <div className="w-2 h-2 bg-white rounded-full" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Voice Selection */}
                {selectedFormat && (
                  <div className="space-y-3">
                    <Label>AI Host Voices</Label>
                    <div className="space-y-3">
                      {Array.from({ length: selectedFormat.hosts }).map((_, index) => (
                        <div key={index} className="space-y-2">
                          <Label className="text-sm text-gray-600">
                            Host {index + 1} Voice
                          </Label>
                          <Select 
                            value={hostVoices[index] || "nova"} 
                            onValueChange={(value) => {
                              const newVoices = [...hostVoices];
                              newVoices[index] = value;
                              setHostVoices(newVoices);
                            }}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {VOICE_OPTIONS.map((voice) => (
                                <SelectItem key={voice.id} value={voice.id}>
                                  <div className="flex items-center gap-2">
                                    <Volume2 size={14} />
                                    <div>
                                      <div className="font-medium">{voice.name}</div>
                                      <div className="text-xs text-gray-500">{voice.description}</div>
                                    </div>
                                    <Badge variant="secondary" className="ml-auto">Premium</Badge>
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Custom Prompt */}
                <div className="space-y-2">
                  <Label>Custom Instructions (Optional)</Label>
                  <Textarea
                    value={customPrompt}
                    onChange={(e) => setCustomPrompt(e.target.value)}
                    placeholder="Add specific guidance for the AI hosts (e.g., 'Focus on emotional themes', 'Include discussion of writing techniques', etc.)"
                    rows={3}
                  />
                </div>

                {/* Generate Button */}
                {chapters.length > 0 && (
                  <Button
                    onClick={handleGeneratePodcast}
                    disabled={generatePodcastMutation.isPending || !selectedChapter}
                    className="w-full h-12 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 font-semibold"
                    data-testid="button-generate-podcast"
                  >
                    {generatePodcastMutation.isPending ? (
                      <>
                        <RefreshCw className="animate-spin mr-2" size={16} />
                        Generating Professional Podcast...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2" size={16} />
                        GENERATE PODCAST EPISODE
                      </>
                    )}
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - Episodes List */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Radio size={20} />
                    Your Podcast Episodes
                  </span>
                  <Badge variant="secondary">{episodes.length} episodes</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {episodesLoading ? (
                  <div className="text-center py-8 text-gray-500">Loading episodes...</div>
                ) : episodes.length === 0 ? (
                  <div className="text-center py-12">
                    <Radio size={48} className="mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No episodes yet</h3>
                    <p className="text-gray-600 mb-4">Create your first AI-hosted podcast episode from one of your chapters</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {episodes.map((episode) => (
                      <div
                        key={episode.id}
                        className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow bg-white"
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center">
                              <Radio className="text-white" size={24} />
                            </div>
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-lg text-gray-900 mb-1">
                              {episode.title}
                            </h3>
                            <p className="text-sm text-gray-600 mb-2">
                              From: {episode.chapterTitle}
                            </p>
                            
                            <div className="flex items-center gap-4 mb-3">
                              <Badge 
                                variant={episode.status === 'ready' ? 'default' : episode.status === 'error' ? 'destructive' : 'secondary'}
                              >
                                {episode.status === 'ready' ? 'Ready' : 
                                 episode.status === 'generating' ? 'Generating...' :
                                 episode.status === 'error' ? 'Error' : 'Draft'}
                              </Badge>
                              
                              <span className="text-sm text-gray-500">
                                {parseHostVoices(episode.hostVoices).length} host{parseHostVoices(episode.hostVoices).length > 1 ? 's' : ''}
                              </span>
                              
                              {episode.duration && (
                                <span className="text-sm text-gray-500 flex items-center gap-1">
                                  <Clock size={12} />
                                  {Math.round(episode.duration / 60)} min
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-2">
                              {episode.status === 'ready' && (
                                <>
                                  <Button size="sm" variant="outline">
                                    <Play size={14} className="mr-1" />
                                    Play
                                  </Button>
                                  {episode.audioUrl && (
                                    <Button size="sm" variant="outline">
                                      <Download size={14} className="mr-1" />
                                      Download
                                    </Button>
                                  )}
                                </>
                              )}
                              
                              {episode.status === 'draft' && (
                                <Button 
                                  size="sm"
                                  onClick={() => generateAudioMutation.mutate(episode.id)}
                                  disabled={generateAudioMutation.isPending}
                                >
                                  {generateAudioMutation.isPending ? (
                                    <RefreshCw className="animate-spin mr-1" size={14} />
                                  ) : (
                                    <Mic className="mr-1" size={14} />
                                  )}
                                  Generate Audio
                                </Button>
                              )}
                              
                              <Button 
                                size="sm" 
                                variant="ghost"
                                onClick={() => setSelectedEpisode(selectedEpisode === episode.id ? null : episode.id)}
                              >
                                <ChevronRight 
                                  className={`transition-transform ${selectedEpisode === episode.id ? 'rotate-90' : ''}`} 
                                  size={14} 
                                />
                                {selectedEpisode === episode.id ? 'Hide' : 'View'} Script
                              </Button>
                            </div>

                            {/* Script Preview */}
                            {selectedEpisode === episode.id && (
                              <div className="mt-4 p-4 bg-gray-50 rounded-lg border">
                                <h4 className="font-medium text-gray-900 mb-2">Conversation Script</h4>
                                <div className="text-sm text-gray-700 whitespace-pre-wrap max-h-64 overflow-y-auto">
                                  {episode.script || "Script being generated..."}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}