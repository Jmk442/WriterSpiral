import React, { useState, useEffect } from 'react';
import { Editor, TTS, Button } from '@spiral/ui';
import { Calendar, Save, Plus } from 'lucide-react';

interface JournalEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood?: string;
}

export function Journal() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [currentEntry, setCurrentEntry] = useState<JournalEntry | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    // Load entries from localStorage
    const savedEntries = localStorage.getItem('spiral-journal-entries');
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries));
    }
  }, []);

  const saveEntries = (newEntries: JournalEntry[]) => {
    localStorage.setItem('spiral-journal-entries', JSON.stringify(newEntries));
    setEntries(newEntries);
  };

  const createNewEntry = () => {
    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      title: '',
      content: '',
    };
    setCurrentEntry(newEntry);
    setIsCreating(true);
  };

  const saveCurrentEntry = () => {
    if (!currentEntry) return;
    
    const updatedEntries = currentEntry.title || currentEntry.content
      ? [...entries.filter(e => e.id !== currentEntry.id), currentEntry]
      : entries.filter(e => e.id !== currentEntry.id);
    
    saveEntries(updatedEntries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    setIsCreating(false);
    setCurrentEntry(null);
  };

  const editEntry = (entry: JournalEntry) => {
    setCurrentEntry(entry);
    setIsCreating(true);
  };

  if (isCreating && currentEntry) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900">
              {currentEntry.id === Date.now().toString() ? 'New Journal Entry' : 'Edit Entry'}
            </h1>
            <div className="flex gap-2">
              <TTS text={currentEntry.content} />
              <Button onClick={saveCurrentEntry}>
                <Save size={16} className="mr-2" />
                Save Entry
              </Button>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <input
                type="date"
                value={currentEntry.date}
                onChange={(e) => setCurrentEntry({...currentEntry, date: e.target.value})}
                className="px-3 py-2 border border-gray-300 rounded-md"
              />
              <input
                type="text"
                placeholder="Entry title (optional)"
                value={currentEntry.title}
                onChange={(e) => setCurrentEntry({...currentEntry, title: e.target.value})}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
            
            <div className="h-96 border border-gray-300 rounded-md">
              <Editor
                content={currentEntry.content}
                placeholder="Write about your day, thoughts, feelings, or memories..."
                onChange={(content) => setCurrentEntry({...currentEntry, content})}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Journal</h1>
        <Button onClick={createNewEntry}>
          <Plus size={16} className="mr-2" />
          New Entry
        </Button>
      </div>

      {entries.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
          <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Start Your Journal</h3>
          <p className="text-gray-500 mb-6">Begin capturing your thoughts, memories, and daily experiences.</p>
          <Button onClick={createNewEntry}>
            <Plus size={16} className="mr-2" />
            Write Your First Entry
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map((entry) => (
            <div key={entry.id} className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow cursor-pointer" onClick={() => editEntry(entry)}>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {entry.title || `Entry from ${new Date(entry.date).toLocaleDateString()}`}
                  </h3>
                  <p className="text-sm text-gray-500">{new Date(entry.date).toLocaleDateString()}</p>
                </div>
                <TTS text={entry.content} />
              </div>
              <div className="text-gray-700 line-clamp-3" dangerouslySetInnerHTML={{ __html: entry.content.slice(0, 200) + '...' }} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}