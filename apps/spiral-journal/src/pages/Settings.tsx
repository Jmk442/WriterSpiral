import React, { useState, useEffect } from 'react';
import { Card, Button } from '@spiral/ui';
import { Settings as SettingsIcon, Trash2, Download, Upload } from 'lucide-react';

export function Settings() {
  const [stats, setStats] = useState({
    totalEntries: 0,
    totalWords: 0,
    averageWordsPerEntry: 0,
    firstEntryDate: '',
    lastEntryDate: '',
  });

  useEffect(() => {
    const savedEntries = localStorage.getItem('spiral-journal-entries');
    if (savedEntries) {
      const entries = JSON.parse(savedEntries);
      const totalWords = entries.reduce((acc: number, entry: any) => {
        return acc + (entry.content.replace(/<[^>]*>/g, '').split(' ').length || 0);
      }, 0);

      const sortedDates = entries
        .map((e: any) => new Date(e.date))
        .sort((a: Date, b: Date) => a.getTime() - b.getTime());

      setStats({
        totalEntries: entries.length,
        totalWords,
        averageWordsPerEntry: entries.length ? Math.round(totalWords / entries.length) : 0,
        firstEntryDate: sortedDates.length ? sortedDates[0].toLocaleDateString() : '',
        lastEntryDate: sortedDates.length ? sortedDates[sortedDates.length - 1].toLocaleDateString() : '',
      });
    }
  }, []);

  const exportData = () => {
    const savedEntries = localStorage.getItem('spiral-journal-entries');
    if (savedEntries) {
      const blob = new Blob([savedEntries], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `spiral-journal-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const importData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string);
          localStorage.setItem('spiral-journal-entries', JSON.stringify(data));
          window.location.reload();
        } catch (error) {
          alert('Invalid file format. Please select a valid backup file.');
        }
      };
      reader.readAsText(file);
    }
  };

  const clearAllData = () => {
    if (window.confirm('Are you sure you want to delete all journal entries? This action cannot be undone.')) {
      localStorage.removeItem('spiral-journal-entries');
      window.location.reload();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-2 mb-6">
        <SettingsIcon className="text-purple-600" size={32} />
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
      </div>

      {/* Statistics */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Journal Statistics</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Entries:</span>
              <span className="font-semibold">{stats.totalEntries}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Words:</span>
              <span className="font-semibold">{stats.totalWords.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Average Words per Entry:</span>
              <span className="font-semibold">{stats.averageWordsPerEntry}</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">First Entry:</span>
              <span className="font-semibold">{stats.firstEntryDate || 'No entries yet'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Latest Entry:</span>
              <span className="font-semibold">{stats.lastEntryDate || 'No entries yet'}</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Data Management */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4">Data Management</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <h3 className="font-medium">Export Data</h3>
              <p className="text-sm text-gray-600">Download a backup of all your journal entries</p>
            </div>
            <Button onClick={exportData} variant="outline">
              <Download size={16} className="mr-2" />
              Export
            </Button>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <h3 className="font-medium">Import Data</h3>
              <p className="text-sm text-gray-600">Restore journal entries from a backup file</p>
            </div>
            <div>
              <input
                type="file"
                accept=".json"
                onChange={importData}
                className="hidden"
                id="import-file"
              />
              <label htmlFor="import-file">
                <Button variant="outline" as="span">
                  <Upload size={16} className="mr-2" />
                  Import
                </Button>
              </label>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
            <div>
              <h3 className="font-medium text-red-900">Clear All Data</h3>
              <p className="text-sm text-red-700">Permanently delete all journal entries</p>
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
        <h2 className="text-xl font-semibold mb-4">About Spiral Journal</h2>
        <div className="text-gray-600 space-y-2">
          <p>Spiral Journal is designed to help you capture your daily thoughts, experiences, and memories in a simple, accessible format.</p>
          <p>Your journal entries are stored locally in your browser and can be exported as memoir chapters whenever you're ready to share your story.</p>
          <p className="text-sm text-gray-500 mt-4">Version 1.0.0 - Built with neurodivergent accessibility in mind</p>
        </div>
      </Card>
    </div>
  );
}