import React, { useState, useEffect } from 'react';
import { Card, Button } from '@spiral/ui';
import { Settings as SettingsIcon, Trash2, Download, Upload, FileText } from 'lucide-react';

export function Settings() {
  const [manuscriptStats, setManuscriptStats] = useState({
    wordCount: 0,
    characterCount: 0,
    pageCount: 0,
    lastModified: '',
  });

  useEffect(() => {
    const saved = localStorage.getItem('author-companion-manuscript');
    if (saved) {
      const manuscript = JSON.parse(saved);
      const text = manuscript.content.replace(/<[^>]*>/g, '');
      const wordCount = text.split(/\s+/).filter(word => word.length > 0).length;
      const characterCount = text.length;
      const pageCount = Math.ceil(wordCount / 250); // Assuming ~250 words per page

      setManuscriptStats({
        wordCount,
        characterCount,
        pageCount,
        lastModified: manuscript.lastModified ? new Date(manuscript.lastModified).toLocaleDateString() : '',
      });
    }
  }, []);

  const exportAllData = () => {
    const manuscript = localStorage.getItem('author-companion-manuscript') || '{}';
    const data = {
      manuscript: JSON.parse(manuscript),
      exportDate: new Date().toISOString(),
      version: '1.0.0'
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `author-companion-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const importData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string);
          if (data.manuscript) {
            localStorage.setItem('author-companion-manuscript', JSON.stringify(data.manuscript));
            window.location.reload();
          }
        } catch (error) {
          alert('Invalid backup file format.');
        }
      };
      reader.readAsText(file);
    }
  };

  const clearAllData = () => {
    if (window.confirm('Are you sure you want to delete all manuscript data? This action cannot be undone.')) {
      localStorage.removeItem('author-companion-manuscript');
      window.location.reload();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <SettingsIcon className="text-blue-600" size={32} />
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
      </div>

      {/* Manuscript Statistics */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <FileText size={20} />
          Manuscript Statistics
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Word Count:</span>
              <span className="font-semibold">{manuscriptStats.wordCount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Character Count:</span>
              <span className="font-semibold">{manuscriptStats.characterCount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Estimated Pages:</span>
              <span className="font-semibold">{manuscriptStats.pageCount}</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Last Modified:</span>
              <span className="font-semibold">{manuscriptStats.lastModified || 'Not set'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Reading Time:</span>
              <span className="font-semibold">{Math.ceil(manuscriptStats.wordCount / 200)} minutes</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <span className="font-semibold text-green-600">
                {manuscriptStats.wordCount > 0 ? 'In Progress' : 'Not Started'}
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Export Formats */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Export Options</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="font-medium text-blue-900 mb-2">Professional Formats</h3>
            <div className="space-y-2 text-sm text-blue-800">
              <div>• PDF with custom formatting</div>
              <div>• EPUB for e-book distribution</div>
              <div>• DOCX with track changes</div>
              <div>• LaTeX for academic publishing</div>
            </div>
            <Button className="mt-3" size="sm">
              Export as PDF
            </Button>
          </div>
          
          <div className="p-4 bg-green-50 rounded-lg">
            <h3 className="font-medium text-green-900 mb-2">Content Formats</h3>
            <div className="space-y-2 text-sm text-green-800">
              <div>• Podcast episode scripts</div>
              <div>• YouTube video outlines</div>
              <div>• Blog post series</div>
              <div>• Social media content</div>
            </div>
            <Button className="mt-3" size="sm" variant="outline">
              Generate Scripts
            </Button>
          </div>
        </div>
      </Card>

      {/* Data Management */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Data Management</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <h3 className="font-medium">Backup Data</h3>
              <p className="text-sm text-gray-600">Export all manuscript data and settings</p>
            </div>
            <Button onClick={exportAllData} variant="outline">
              <Download size={16} className="mr-2" />
              Backup
            </Button>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <h3 className="font-medium">Restore Data</h3>
              <p className="text-sm text-gray-600">Import manuscript from backup file</p>
            </div>
            <div>
              <input
                type="file"
                accept=".json"
                onChange={importData}
                className="hidden"
                id="import-backup"
              />
              <label htmlFor="import-backup">
                <span className="inline-flex items-center justify-center rounded-md font-medium transition-colors h-10 px-4 border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 cursor-pointer">
                  <Upload size={16} className="mr-2" />
                  Restore
                </span>
              </label>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
            <div>
              <h3 className="font-medium text-red-900">Clear All Data</h3>
              <p className="text-sm text-red-700">Permanently delete all manuscript data</p>
            </div>
            <Button onClick={clearAllData} variant="outline" className="border-red-300 text-red-700 hover:bg-red-100">
              <Trash2 size={16} className="mr-2" />
              Clear All
            </Button>
          </div>
        </div>
      </Card>

      {/* About */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">About Author Companion</h2>
        <div className="text-gray-600 space-y-2">
          <p>Author Companion is a professional manuscript development platform designed for serious writers and authors.</p>
          <p>Features include side-by-side AI editing, professional export formats, character development tools, and content creation assistance for podcasts and videos.</p>
          <p className="text-sm text-gray-500 mt-4">Version 1.0.0 - Built with accessibility and professional workflow in mind</p>
        </div>
      </Card>
    </div>
  );
}