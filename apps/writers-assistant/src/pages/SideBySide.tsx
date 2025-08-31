import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Split, RefreshCw, Copy } from 'lucide-react';

export default function SideBySide() {
  const [originalText, setOriginalText] = useState('');
  const [rewriteStyle, setRewriteStyle] = useState('general');
  const [suggestions, setSuggestions] = useState<any>(null);

  // Rewrite mutation
  const rewriteMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch('/api/rewrite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) throw new Error('Failed to generate rewrite suggestions');
      return response.json();
    },
    onSuccess: (data) => {
      setSuggestions(data);
    }
  });

  const generateSuggestions = () => {
    if (!originalText.trim()) return;
    
    rewriteMutation.mutate({
      text: originalText,
      style: rewriteStyle
    });
  };

  const copySuggestion = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center">
            <Split className="w-8 h-8 text-purple-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900">Side-by-Side Editor</h1>
          </div>
          <p className="text-gray-600 mt-2">
            Compare your original text with AI-powered rewriting suggestions
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rewrite Style
                </label>
                <select
                  value={rewriteStyle}
                  onChange={(e) => setRewriteStyle(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  data-testid="select-rewrite-style"
                >
                  <option value="general">General</option>
                  <option value="formal">Formal</option>
                  <option value="casual">Casual</option>
                  <option value="creative">Creative</option>
                  <option value="academic">Academic</option>
                  <option value="persuasive">Persuasive</option>
                </select>
              </div>
            </div>
            
            <button
              onClick={generateSuggestions}
              disabled={rewriteMutation.isPending || !originalText.trim()}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-2 rounded-lg flex items-center disabled:opacity-50"
              data-testid="button-generate-suggestions"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              {rewriteMutation.isPending ? 'Generating...' : 'Generate Suggestions'}
            </button>
          </div>
        </div>

        {/* Side-by-Side Editor */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Original Text */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Original Text</h2>
            <textarea
              value={originalText}
              onChange={(e) => setOriginalText(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              rows={20}
              placeholder="Paste or type your text here to get AI-powered rewriting suggestions..."
              data-testid="textarea-original-text"
            />
            <div className="mt-4 text-sm text-gray-500">
              Word count: {originalText.split(' ').filter(word => word.length > 0).length}
            </div>
          </div>

          {/* Suggestions */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">AI Suggestions</h2>
            
            {!suggestions ? (
              <div className="text-center py-16 text-gray-500">
                <Split className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>Enter text on the left and click "Generate Suggestions" to see AI-powered alternatives</p>
              </div>
            ) : (
              <div className="space-y-6">
                {suggestions.suggestions.map((suggestion: string, index: number) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-medium text-gray-900">Suggestion {index + 1}</h3>
                      <button
                        onClick={() => copySuggestion(suggestion)}
                        className="text-purple-600 hover:text-purple-800 p-1"
                        title="Copy to clipboard"
                        data-testid={`button-copy-suggestion-${index}`}
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="bg-gray-50 p-3 rounded">
                      <p className="text-gray-800 text-sm leading-relaxed">{suggestion}</p>
                    </div>
                  </div>
                ))}
                
                <div className="text-sm text-gray-500 mt-4">
                  Style: {suggestions.style} • Generated from {suggestions.original.length} characters
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}