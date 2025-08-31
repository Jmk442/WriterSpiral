import React, { useState, useEffect } from 'react';
import { Button } from '@spiral/ui';
import { FileText, Download, Calendar, Tag } from 'lucide-react';

interface JournalEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood?: string;
}

export function MemoirExport() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [selectedEntries, setSelectedEntries] = useState<Set<string>>(new Set());
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [exportFormat, setExportFormat] = useState<'chronological' | 'thematic'>('chronological');

  useEffect(() => {
    const savedEntries = localStorage.getItem('spiral-journal-entries');
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries));
    }
  }, []);

  const toggleEntrySelection = (entryId: string) => {
    const newSelection = new Set(selectedEntries);
    if (newSelection.has(entryId)) {
      newSelection.delete(entryId);
    } else {
      newSelection.add(entryId);
    }
    setSelectedEntries(newSelection);
  };

  const selectAllEntries = () => {
    if (selectedEntries.size === entries.length) {
      setSelectedEntries(new Set());
    } else {
      setSelectedEntries(new Set(entries.map(e => e.id)));
    }
  };

  const filterEntriesByDate = () => {
    if (!dateRange.start && !dateRange.end) return entries;
    
    return entries.filter(entry => {
      const entryDate = new Date(entry.date);
      const startDate = dateRange.start ? new Date(dateRange.start) : new Date('1900-01-01');
      const endDate = dateRange.end ? new Date(dateRange.end) : new Date();
      return entryDate >= startDate && entryDate <= endDate;
    });
  };

  const exportMemoir = () => {
    const selectedEntriesData = entries
      .filter(entry => selectedEntries.has(entry.id))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    if (selectedEntriesData.length === 0) {
      alert('Please select at least one entry to export.');
      return;
    }

    let memoirContent = `# My Memoir\n\nGenerated from Spiral Journal on ${new Date().toLocaleDateString()}\n\n---\n\n`;

    if (exportFormat === 'chronological') {
      selectedEntriesData.forEach((entry, index) => {
        memoirContent += `## Chapter ${index + 1}: ${entry.title || `${new Date(entry.date).toLocaleDateString()}`}\n\n`;
        memoirContent += `*${new Date(entry.date).toLocaleDateString()}*\n\n`;
        memoirContent += entry.content.replace(/<[^>]*>/g, '') + '\n\n---\n\n';
      });
    } else {
      // Thematic organization could be implemented here
      memoirContent += 'Thematic organization coming soon...\n\n';
    }

    // Create and download the file
    const blob = new Blob([memoirContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `memoir-${new Date().toISOString().split('T')[0]}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const filteredEntries = filterEntriesByDate();

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <FileText className="text-purple-600" />
          Memoir Export
        </h1>
        
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Calendar size={20} />
              Date Range Filter
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Tag size={20} />
              Export Settings
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Organization</label>
                <select
                  value={exportFormat}
                  onChange={(e) => setExportFormat(e.target.value as 'chronological' | 'thematic')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="chronological">Chronological Order</option>
                  <option value="thematic">Thematic Groups</option>
                </select>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={selectAllEntries}>
                  {selectedEntries.size === filteredEntries.length ? 'Deselect All' : 'Select All'}
                </Button>
                <Button onClick={exportMemoir} disabled={selectedEntries.size === 0}>
                  <Download size={16} className="mr-2" />
                  Export Memoir
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h2 className="text-xl font-semibold mb-4">
          Select Entries ({selectedEntries.size} of {filteredEntries.length} selected)
        </h2>
        
        {filteredEntries.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No journal entries found. Start writing in your journal to create memoir content.
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {filteredEntries.map((entry) => (
              <div
                key={entry.id}
                className={`p-4 border rounded-md cursor-pointer transition-colors ${
                  selectedEntries.has(entry.id)
                    ? 'border-purple-300 bg-purple-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => toggleEntrySelection(entry.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">
                      {entry.title || `Entry from ${new Date(entry.date).toLocaleDateString()}`}
                    </h3>
                    <p className="text-sm text-gray-500 mb-2">{new Date(entry.date).toLocaleDateString()}</p>
                    <p className="text-gray-700 text-sm line-clamp-2">
                      {entry.content.replace(/<[^>]*>/g, '').slice(0, 150)}...
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={selectedEntries.has(entry.id)}
                    onChange={() => toggleEntrySelection(entry.id)}
                    className="ml-4 h-4 w-4 text-purple-600 border-gray-300 rounded"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}