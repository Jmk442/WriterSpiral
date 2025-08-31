import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Split, RefreshCw, Copy, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { useLocation } from 'wouter';

export default function SideBySide() {
  const [, setLocation] = useLocation();
  const [originalText, setOriginalText] = useState('');
  const [rewriteStyle, setRewriteStyle] = useState('general');
  const [suggestions, setSuggestions] = useState<any>(null);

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
    onSuccess: (data) => setSuggestions(data)
  });

  const copySuggestion = (text: string) => {
    navigator.clipboard.writeText(text);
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
            <Split className="w-8 h-8 text-purple-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Side-by-Side Editor</h1>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Compare your original text with AI-powered rewriting suggestions
          </p>
        </div>

        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Rewrite Style
                </label>
                <select
                  value={rewriteStyle}
                  onChange={(e) => setRewriteStyle(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg"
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
              
              <Button
                onClick={() => rewriteMutation.mutate({ text: originalText, style: rewriteStyle })}
                disabled={rewriteMutation.isPending || !originalText.trim()}
                data-testid="button-generate-suggestions"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                {rewriteMutation.isPending ? 'Generating...' : 'Generate Suggestions'}
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Original Text</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={originalText}
                onChange={(e) => setOriginalText(e.target.value)}
                className="min-h-[400px] resize-none"
                placeholder="Paste or type your text here to get AI-powered rewriting suggestions..."
                data-testid="textarea-original-text"
              />
              <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                Word count: {originalText.split(' ').filter(word => word.length > 0).length}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>AI Suggestions</CardTitle>
            </CardHeader>
            <CardContent>
              {!suggestions ? (
                <div className="text-center py-16 text-gray-500 dark:text-gray-400">
                  <Split className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>Enter text on the left and click "Generate Suggestions" to see AI-powered alternatives</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {suggestions.suggestions.map((suggestion: string, index: number) => (
                    <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-medium text-gray-900 dark:text-white">Suggestion {index + 1}</h3>
                        <button
                          onClick={() => copySuggestion(suggestion)}
                          className="text-purple-600 hover:text-purple-800 dark:text-purple-400 p-1"
                          title="Copy to clipboard"
                          data-testid={`button-copy-suggestion-${index}`}
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded">
                        <p className="text-gray-800 dark:text-gray-200 text-sm leading-relaxed">{suggestion}</p>
                      </div>
                    </div>
                  ))}
                  
                  <div className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                    Style: {suggestions.style} • Generated from {suggestions.original.length} characters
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