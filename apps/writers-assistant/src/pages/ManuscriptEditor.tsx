import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { BookOpen, Save, Plus, FileText } from 'lucide-react';

interface Manuscript {
  id: number;
  title: string;
  description: string;
  genre: string;
  content?: string;
  wordCount: number;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export default function ManuscriptEditor() {
  const [currentManuscript, setCurrentManuscript] = useState<Manuscript | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [description, setDescription] = useState('');
  const [genre, setGenre] = useState('Fiction');

  const queryClient = useQueryClient();

  // Fetch manuscripts
  const { data: manuscripts = [], isLoading } = useQuery<Manuscript[]>({
    queryKey: ['/api/manuscripts'],
    queryFn: async () => {
      const response = await fetch('/api/manuscripts');
      if (!response.ok) throw new Error('Failed to fetch manuscripts');
      return response.json();
    }
  });

  // Create/Update manuscript mutation
  const saveMutation = useMutation({
    mutationFn: async (data: Partial<Manuscript>) => {
      const url = currentManuscript ? `/api/manuscripts/${currentManuscript.id}` : '/api/manuscripts';
      const method = currentManuscript ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) throw new Error('Failed to save manuscript');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/manuscripts'] });
    }
  });

  const saveManuscript = () => {
    const wordCount = content.split(' ').filter(word => word.length > 0).length;
    saveMutation.mutate({
      title,
      description,
      genre,
      content,
      wordCount
    });
  };

  const loadManuscript = (manuscript: Manuscript) => {
    setCurrentManuscript(manuscript);
    setTitle(manuscript.title);
    setDescription(manuscript.description);
    setGenre(manuscript.genre);
    setContent(manuscript.content || '');
  };

  const newManuscript = () => {
    setCurrentManuscript(null);
    setTitle('');
    setDescription('');
    setGenre('Fiction');
    setContent('');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading manuscripts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <BookOpen className="w-8 h-8 text-purple-600 mr-3" />
              <h1 className="text-3xl font-bold text-gray-900">Manuscript Editor</h1>
            </div>
            <div className="flex gap-3">
              <button
                onClick={newManuscript}
                className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg flex items-center"
                data-testid="button-new-manuscript"
              >
                <Plus className="w-4 h-4 mr-2" />
                New
              </button>
              <button
                onClick={saveManuscript}
                disabled={saveMutation.isPending}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-2 rounded-lg flex items-center disabled:opacity-50"
                data-testid="button-save-manuscript"
              >
                <Save className="w-4 h-4 mr-2" />
                {saveMutation.isPending ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Manuscripts List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Manuscripts</h2>
              <div className="space-y-3">
                {manuscripts.length === 0 ? (
                  <p className="text-gray-500 text-sm">No manuscripts yet. Create your first one!</p>
                ) : (
                  manuscripts.map((manuscript) => (
                    <div
                      key={manuscript.id}
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        currentManuscript?.id === manuscript.id
                          ? 'bg-purple-100 border-purple-300'
                          : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                      onClick={() => loadManuscript(manuscript)}
                      data-testid={`manuscript-item-${manuscript.id}`}
                    >
                      <div className="flex items-center">
                        <FileText className="w-4 h-4 text-gray-500 mr-2" />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-sm text-gray-900 truncate">
                            {manuscript.title}
                          </h3>
                          <p className="text-xs text-gray-500">
                            {manuscript.wordCount} words • {manuscript.genre}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Editor */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="space-y-6">
                {/* Manuscript Metadata */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Title
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Enter manuscript title..."
                      data-testid="input-manuscript-title"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Genre
                    </label>
                    <select
                      value={genre}
                      onChange={(e) => setGenre(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      data-testid="select-manuscript-genre"
                    >
                      <option value="Fiction">Fiction</option>
                      <option value="Non-Fiction">Non-Fiction</option>
                      <option value="Mystery">Mystery</option>
                      <option value="Romance">Romance</option>
                      <option value="Science Fiction">Science Fiction</option>
                      <option value="Fantasy">Fantasy</option>
                      <option value="Biography">Biography</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    rows={3}
                    placeholder="Brief description of your manuscript..."
                    data-testid="textarea-manuscript-description"
                  />
                </div>

                {/* Content Editor */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Content
                  </label>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                    rows={20}
                    placeholder="Start writing your manuscript here..."
                    data-testid="textarea-manuscript-content"
                  />
                </div>

                {/* Word Count */}
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>
                    Word Count: {content.split(' ').filter(word => word.length > 0).length}
                  </span>
                  <span>
                    {currentManuscript ? 'Editing existing manuscript' : 'Creating new manuscript'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}