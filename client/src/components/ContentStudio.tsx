import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Mic, Video, Download, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useLocation } from 'wouter';

export default function ContentStudio() {
  const [, setLocation] = useLocation();
  const [manuscriptTitle, setManuscriptTitle] = useState('');
  const [manuscriptGenre, setManuscriptGenre] = useState('Fiction');
  const [episodeLength, setEpisodeLength] = useState('30 minutes');
  const [videoStyle, setVideoStyle] = useState('Educational');
  const [podcastScript, setPodcastScript] = useState<any>(null);
  const [youtubeOutline, setYoutubeOutline] = useState<any>(null);

  const podcastMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/content/podcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to generate podcast script');
      return response.json();
    },
    onSuccess: (data) => setPodcastScript(data)
  });

  const youtubeMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/content/youtube', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to generate YouTube outline');
      return response.json();
    },
    onSuccess: (data) => setYoutubeOutline(data)
  });

  const downloadContent = (content: any, filename: string) => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center">
            <button
              onClick={() => setLocation('/writers-assistant')}
              className="mr-4 p-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <Video className="w-8 h-8 text-purple-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Content Studio</h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Transform your manuscript into podcast scripts and YouTube video outlines
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Manuscript Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                value={manuscriptTitle}
                onChange={(e) => setManuscriptTitle(e.target.value)}
                placeholder="Enter your manuscript title..."
                data-testid="input-manuscript-title"
              />
              <select
                value={manuscriptGenre}
                onChange={(e) => setManuscriptGenre(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg"
                data-testid="select-manuscript-genre"
              >
                <option value="Fiction">Fiction</option>
                <option value="Non-Fiction">Non-Fiction</option>
                <option value="Mystery">Mystery</option>
                <option value="Romance">Romance</option>
                <option value="Science Fiction">Science Fiction</option>
                <option value="Fantasy">Fantasy</option>
              </select>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Mic className="w-6 h-6 text-purple-600 mr-3" />
                Podcast Studio
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <select
                value={episodeLength}
                onChange={(e) => setEpisodeLength(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg"
                data-testid="select-episode-length"
              >
                <option value="15 minutes">15 minutes</option>
                <option value="30 minutes">30 minutes</option>
                <option value="45 minutes">45 minutes</option>
                <option value="60 minutes">60 minutes</option>
              </select>
              
              <Button
                onClick={() => podcastMutation.mutate({
                  manuscript: { title: manuscriptTitle, genre: manuscriptGenre },
                  episodeLength
                })}
                disabled={podcastMutation.isPending || !manuscriptTitle}
                className="w-full"
                data-testid="button-generate-podcast"
              >
                <Mic className="w-4 h-4 mr-2" />
                {podcastMutation.isPending ? 'Generating...' : 'Generate Podcast Script'}
              </Button>

              {podcastScript && (
                <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white">{podcastScript.title}</h3>
                    <button
                      onClick={() => downloadContent(podcastScript, 'podcast-script.json')}
                      className="text-purple-600 hover:text-purple-800 dark:text-purple-400"
                      data-testid="button-download-podcast"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Duration: {podcastScript.duration}</p>
                  <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded text-sm">
                    <pre className="whitespace-pre-wrap">{podcastScript.script.substring(0, 300)}...</pre>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Video className="w-6 h-6 text-purple-600 mr-3" />
                YouTube Studio
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <select
                value={videoStyle}
                onChange={(e) => setVideoStyle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg"
                data-testid="select-video-style"
              >
                <option value="Educational">Educational</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Review">Review</option>
                <option value="Interview">Interview</option>
              </select>
              
              <Button
                onClick={() => youtubeMutation.mutate({
                  manuscript: { title: manuscriptTitle, genre: manuscriptGenre },
                  videoStyle
                })}
                disabled={youtubeMutation.isPending || !manuscriptTitle}
                className="w-full"
                data-testid="button-generate-youtube"
              >
                <Video className="w-4 h-4 mr-2" />
                {youtubeMutation.isPending ? 'Generating...' : 'Generate YouTube Outline'}
              </Button>

              {youtubeOutline && (
                <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white">{youtubeOutline.title}</h3>
                    <button
                      onClick={() => downloadContent(youtubeOutline, 'youtube-outline.json')}
                      className="text-purple-600 hover:text-purple-800 dark:text-purple-400"
                      data-testid="button-download-youtube"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Length: {youtubeOutline.estimatedLength}</p>
                  <div className="space-y-2">
                    {youtubeOutline.outline.slice(0, 3).map((item: any, index: number) => (
                      <div key={index} className="bg-gray-50 dark:bg-gray-800 p-2 rounded text-sm">
                        <span className="font-medium">{item.timestamp}</span> - {item.section}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}