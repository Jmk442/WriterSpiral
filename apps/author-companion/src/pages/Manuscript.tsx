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
          content: content.replace(/\n/g, '<br>'),
          lastModified: new Date().toISOString(),
        });
      };
      reader.readAsText(file);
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
                <Button variant="outline" as="span">
                  <Upload size={16} className="mr-2" />
                  Import
                </Button>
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
            <li>• Side-by-side editing with AI suggestions</li>
            <li>• Character and plot development tools</li>
            <li>• Professional export formats (PDF, EPUB, DOCX)</li>
            <li>• Version control and backup management</li>
          </ul>
        </div>
      </div>
    </div>
  );
}