import React, { useState, useEffect } from 'react';
import { Editor, TTS, Button } from '@spiral/ui';
import { Split, Wand2, Copy, RefreshCw, ArrowRight } from 'lucide-react';

export function SideBySide() {
  const [originalContent, setOriginalContent] = useState('');
  const [revisedContent, setRevisedContent] = useState('');
  const [aiSuggestion, setAiSuggestion] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedText, setSelectedText] = useState('');

  useEffect(() => {
    // Load manuscript content
    const saved = localStorage.getItem('author-companion-manuscript');
    if (saved) {
      const manuscript = JSON.parse(saved);
      setOriginalContent(manuscript.content || '');
    }
  }, []);

  const generateAISuggestion = async (text: string, type: 'improve' | 'rewrite' | 'expand') => {
    setIsGenerating(true);
    
    // Simulate AI generation (replace with actual AI call)
    setTimeout(() => {
      let suggestion = '';
      switch (type) {
        case 'improve':
          suggestion = `[Improved version of: "${text.slice(0, 50)}..."]\n\nThis is an enhanced version with better flow, clarity, and engagement. The original meaning is preserved while improving readability and impact.`;
          break;
        case 'rewrite':
          suggestion = `[Rewritten version of: "${text.slice(0, 50)}..."]\n\nHere's a fresh take on the same content with different phrasing and structure while maintaining the core message.`;
          break;
        case 'expand':
          suggestion = `[Expanded version of: "${text.slice(0, 50)}..."]\n\nThis expanded version includes more detail, context, and depth while building on the original foundation.`;
          break;
      }
      
      setAiSuggestion(suggestion);
      setIsGenerating(false);
    }, 1500);
  };

  const applyToRevised = () => {
    setRevisedContent(aiSuggestion);
  };

  const copyToOriginal = () => {
    setOriginalContent(revisedContent);
    // Save to manuscript
    const saved = localStorage.getItem('author-companion-manuscript');
    if (saved) {
      const manuscript = JSON.parse(saved);
      manuscript.content = revisedContent;
      manuscript.lastModified = new Date().toISOString();
      localStorage.setItem('author-companion-manuscript', JSON.stringify(manuscript));
    }
  };

  return (
    <div className="max-w-full mx-auto h-screen flex flex-col">
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Split className="text-blue-600" size={24} />
            <h1 className="text-2xl font-bold text-gray-900">Side-by-Side Editor</h1>
          </div>
          
          <div className="flex gap-2">
            <Button
              onClick={() => generateAISuggestion(selectedText || originalContent.slice(0, 500), 'improve')}
              disabled={isGenerating}
              size="sm"
            >
              <Wand2 size={14} className="mr-1" />
              Improve
            </Button>
            <Button
              onClick={() => generateAISuggestion(selectedText || originalContent.slice(0, 500), 'rewrite')}
              disabled={isGenerating}
              variant="outline"
              size="sm"
            >
              <RefreshCw size={14} className="mr-1" />
              Rewrite
            </Button>
            <Button
              onClick={() => generateAISuggestion(selectedText || originalContent.slice(0, 500), 'expand')}
              disabled={isGenerating}
              variant="outline"
              size="sm"
            >
              <Wand2 size={14} className="mr-1" />
              Expand
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Original Content */}
        <div className="w-1/3 border-r border-gray-200 flex flex-col">
          <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
            <h2 className="font-semibold text-gray-900 flex items-center justify-between">
              Original Manuscript
              <TTS text={originalContent.replace(/<[^>]*>/g, '')} />
            </h2>
          </div>
          <div className="flex-1 p-4">
            <div className="h-full border border-gray-300 rounded-md">
              <Editor
                content={originalContent}
                placeholder="Your original manuscript content..."
                onChange={setOriginalContent}
              />
            </div>
          </div>
        </div>

        {/* AI Suggestions */}
        <div className="w-1/3 border-r border-gray-200 flex flex-col">
          <div className="bg-blue-50 px-4 py-2 border-b border-gray-200">
            <h2 className="font-semibold text-blue-900 flex items-center justify-between">
              AI Suggestions
              <div className="flex gap-1">
                <TTS text={aiSuggestion.replace(/<[^>]*>/g, '')} />
                {aiSuggestion && (
                  <Button onClick={applyToRevised} size="sm">
                    <ArrowRight size={14} className="mr-1" />
                    Apply
                  </Button>
                )}
              </div>
            </h2>
          </div>
          <div className="flex-1 p-4">
            {isGenerating ? (
              <div className="h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                  <p className="text-gray-500">Generating AI suggestions...</p>
                </div>
              </div>
            ) : (
              <div className="h-full bg-gray-50 border border-gray-300 rounded-md p-3 overflow-y-auto">
                {aiSuggestion ? (
                  <div className="prose prose-sm max-w-none">
                    <pre className="whitespace-pre-wrap font-sans text-sm text-gray-700">
                      {aiSuggestion}
                    </pre>
                  </div>
                ) : (
                  <div className="text-center text-gray-500 mt-8">
                    <Wand2 className="mx-auto h-8 w-8 mb-2" />
                    <p>Select text and click a suggestion button to get AI-powered improvements</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Revised Content */}
        <div className="w-1/3 flex flex-col">
          <div className="bg-green-50 px-4 py-2 border-b border-gray-200">
            <h2 className="font-semibold text-green-900 flex items-center justify-between">
              Revised Version
              <div className="flex gap-1">
                <TTS text={revisedContent.replace(/<[^>]*>/g, '')} />
                {revisedContent && (
                  <Button onClick={copyToOriginal} size="sm" variant="outline">
                    <Copy size={14} className="mr-1" />
                    Replace Original
                  </Button>
                )}
              </div>
            </h2>
          </div>
          <div className="flex-1 p-4">
            <div className="h-full border border-gray-300 rounded-md">
              <Editor
                content={revisedContent}
                placeholder="AI suggestions will appear here. Edit and refine as needed..."
                onChange={setRevisedContent}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 border-t border-gray-200 p-4">
        <div className="text-sm text-gray-600">
          <strong>Tip:</strong> Select text in the original manuscript and use the suggestion buttons to get targeted AI improvements for specific sections.
        </div>
      </div>
    </div>
  );
}