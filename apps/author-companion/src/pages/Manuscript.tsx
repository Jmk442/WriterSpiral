import React, { useState, useEffect } from 'react';
import { Editor, TTS, Button } from '@spiral/ui';
import { FileText, Upload, Download, Save } from 'lucide-react';

interface ManuscriptData {
  title: string;
  content: string;
  lastModified: string;
}

export function Manuscript() {
  const [manuscript, setManuscript] = useState<ManuscriptData>({
    title: '',
    content: '',
    lastModified: new Date().toISOString(),
  });

  useEffect(() => {
    const saved = localStorage.getItem('author-companion-manuscript');
    if (saved) {
      setManuscript(JSON.parse(saved));
    }
  }, []);

  const saveManuscript = () => {
    const updatedManuscript = {
      ...manuscript,
      lastModified: new Date().toISOString(),
    };
    setManuscript(updatedManuscript);
    localStorage.setItem('author-companion-manuscript', JSON.stringify(updatedManuscript));
  };

  const exportManuscript = () => {
    const blob = new Blob([manuscript.content.replace(/<[^>]*>/g, '')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${manuscript.title || 'manuscript'}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const importFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setManuscript({
          title: file.name.replace(/\.[^/.]+$/, ''),
          content: content,
          lastModified: new Date().toISOString(),
        });
        
        // Auto-split into chapters if content is large
        autoSplitChapters(content, file.name);
      };
      reader.readAsText(file);
    }
  };

  const autoSplitChapters = (content: string, filename: string) => {
    // Detect chapter markers
    const chapterMarker = /^(Chapter|CHAPTER)\s*\d+.*$/gm;
    const lines = content.split('\n');
    const chapterStarts: Array<{index: number, title: string}> = [];
    
    lines.forEach((line: string, index: number) => {
      if (chapterMarker.test(line.trim())) {
        chapterStarts.push({
          index: index,
          title: line.trim()
        });
      }
    });
    
    if (chapterStarts.length > 1) {
      const chapters = [];
      
      // Extract content between chapters
      for (let i = 0; i < chapterStarts.length; i++) {
        const currentChapter = chapterStarts[i];
        const nextChapter = chapterStarts[i + 1];
        
        const startLine = currentChapter.index + 1;
        const endLine = nextChapter ? nextChapter.index : lines.length;
        
        const chapterContent = lines.slice(startLine, endLine)
          .join('\n')
          .trim();
        
        if (chapterContent && chapterContent.length > 10) {
          chapters.push({
            title: currentChapter.title,
            content: chapterContent,
            wordCount: chapterContent.split(/\s+/).filter(word => word.length > 0).length
          });
        }
      }
      
      if (chapters.length > 0) {
        // Save chapters to localStorage for now
        localStorage.setItem('author-companion-chapters', JSON.stringify(chapters));
        alert(`Successfully imported and split into ${chapters.length} chapters!`);
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <FileText className="text-blue-600" size={32} />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Manuscript</h1>
              <p className="text-sm text-gray-500">
                {manuscript.lastModified && `Last modified: ${new Date(manuscript.lastModified).toLocaleDateString()}`}
              </p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <TTS text={manuscript.content.replace(/<[^>]*>/g, '')} />
            <div>
              <input
                type="file"
                accept=".txt,.md,.docx"
                onChange={importFile}
                className="hidden"
                id="import-manuscript"
              />
              <label htmlFor="import-manuscript">
                <span className="inline-flex items-center justify-center rounded-md font-medium transition-colors h-10 px-4 border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 cursor-pointer">
                  <Upload size={16} className="mr-2" />
                  Import
                </span>
              </label>
            </div>
            <Button variant="outline" onClick={exportManuscript}>
              <Download size={16} className="mr-2" />
              Export
            </Button>
            <Button onClick={saveManuscript}>
              <Save size={16} className="mr-2" />
              Save
            </Button>
          </div>
        </div>
        
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Manuscript Title"
            value={manuscript.title}
            onChange={(e) => setManuscript({...manuscript, title: e.target.value})}
            className="w-full px-4 py-2 text-xl font-semibold border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          
          <div className="h-96 border border-gray-300 rounded-md">
            <Editor
              content={manuscript.content}
              placeholder="Import your manuscript or start writing here..."
              onChange={(content) => setManuscript({...manuscript, content})}
            />
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-medium text-blue-900 mb-2">Professional Features Available:</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Automatic chapter detection and splitting</li>
            <li>• Side-by-side editing with AI suggestions</li>
            <li>• Character and plot development tools</li>
            <li>• Podcast and YouTube script generation</li>
            <li>• Professional export formats (PDF, EPUB, DOCX)</li>
            <li>• Advanced mind mapping and story visualization</li>
          </ul>
        </div>
      </div>
    </div>
  );
}