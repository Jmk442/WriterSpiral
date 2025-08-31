import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Mic, Video, Download } from 'lucide-react';

export default function ContentStudio() {
  const [manuscriptTitle, setManuscriptTitle] = useState('');
  const [manuscriptGenre, setManuscriptGenre] = useState('Fiction');
  const [episodeLength, setEpisodeLength] = useState('30 minutes');
  const [videoStyle, setVideoStyle] = useState('Educational');
  const [podcastScript, setPodcastScript] = useState<any>(null);
  const [youtubeOutline, setYoutubeOutline] = useState<any>(null);

  // Generate podcast script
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
    onSuccess: (data) => {
      setPodcastScript(data);
    }
  });

  // Generate YouTube outline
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
    onSuccess: (data) => {
      setYoutubeOutline(data);
    }
  });

  const generatePodcastScript = () => {
    podcastMutation.mutate({
      manuscript: {
        title: manuscriptTitle,
        genre: manuscriptGenre
      },
      episodeLength
    });
  };

  const generateYouTubeOutline = () => {
    youtubeMutation.mutate({
      manuscript: {
        title: manuscriptTitle,
        genre: manuscriptGenre
      },
      videoStyle
    });
  };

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
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center">
            <Video className="w-8 h-8 text-purple-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">Content Studio</h1>
          </div>
          <p className="text-gray-600 mt-2">
            Transform your manuscript into podcast scripts and YouTube video outlines
          </p>
        </div>

        {/* Input Form */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Manuscript Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Manuscript Title
              </label>
              <input
                type="text"
                value={manuscriptTitle}
                onChange={(e) => setManuscriptTitle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Enter your manuscript title..."
                data-testid="input-manuscript-title"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Genre
              </label>
              <select
                value={manuscriptGenre}
                onChange={(e) => setManuscriptGenre(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Podcast Studio */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center mb-6">
              <Mic className="w-6 h-6 text-purple-600 mr-3" />
              <h2 className="text-xl font-semibold text-gray-900">Podcast Studio</h2>
            </div>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Episode Length
                </label>
                <select
                  value={episodeLength}
                  onChange={(e) => setEpisodeLength(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  data-testid="select-episode-length"
                >
                  <option value="15 minutes">15 minutes</option>
                  <option value="30 minutes">30 minutes</option>
                  <option value="45 minutes">45 minutes</option>
                  <option value="60 minutes">60 minutes</option>
                </select>
              </div>
              
              <button
                onClick={generatePodcastScript}
                disabled={podcastMutation.isPending || !manuscriptTitle}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 py-2 rounded-lg flex items-center justify-center disabled:opacity-50"
                data-testid="button-generate-podcast"
              >
                <Mic className="w-4 h-4 mr-2" />
                {podcastMutation.isPending ? 'Generating...' : 'Generate Podcast Script'}
              </button>
            </div>

            {podcastScript && (
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">{podcastScript.title}</h3>
                  <button
                    onClick={() => downloadContent(podcastScript, 'podcast-script.json')}
                    className="text-purple-600 hover:text-purple-800"
                    data-testid="button-download-podcast"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-gray-600 mb-3">Duration: {podcastScript.duration}</p>
                <div className="bg-gray-50 p-3 rounded text-sm">
                  <pre className="whitespace-pre-wrap">{podcastScript.script.substring(0, 300)}...</pre>
                </div>
              </div>
            )}
          </div>

          {/* YouTube Studio */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center mb-6">
              <Video className="w-6 h-6 text-purple-600 mr-3" />
              <h2 className="text-xl font-semibold text-gray-900">YouTube Studio</h2>
            </div>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Video Style
                </label>
                <select
                  value={videoStyle}
                  onChange={(e) => setVideoStyle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  data-testid="select-video-style"
                >
                  <option value="Educational">Educational</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Review">Review</option>
                  <option value="Interview">Interview</option>
                </select>
              </div>
              
              <button
                onClick={generateYouTubeOutline}
                disabled={youtubeMutation.isPending || !manuscriptTitle}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 py-2 rounded-lg flex items-center justify-center disabled:opacity-50"
                data-testid="button-generate-youtube"
              >
                <Video className="w-4 h-4 mr-2" />
                {youtubeMutation.isPending ? 'Generating...' : 'Generate YouTube Outline'}
              </button>
            </div>

            {youtubeOutline && (
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">{youtubeOutline.title}</h3>
                  <button
                    onClick={() => downloadContent(youtubeOutline, 'youtube-outline.json')}
                    className="text-purple-600 hover:text-purple-800"
                    data-testid="button-download-youtube"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-gray-600 mb-3">Length: {youtubeOutline.estimatedLength}</p>
                <div className="space-y-2">
                  {youtubeOutline.outline.slice(0, 3).map((item: any, index: number) => (
                    <div key={index} className="bg-gray-50 p-2 rounded text-sm">
                      <span className="font-medium">{item.timestamp}</span> - {item.section}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}