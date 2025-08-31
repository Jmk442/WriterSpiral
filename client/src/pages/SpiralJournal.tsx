import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Heart, Smile, Meh, Frown, Plus, Save, Download, Calendar } from 'lucide-react';

interface JournalEntry {
  id: number;
  title: string;
  content: string;
  mood: string;
  createdAt: string;
  updatedAt: string;
}

const moodOptions = [
  { value: 'great', label: 'Great', icon: Heart, color: 'bg-green-500' },
  { value: 'good', label: 'Good', icon: Smile, color: 'bg-blue-500' },
  { value: 'neutral', label: 'Neutral', icon: Meh, color: 'bg-gray-500' },
  { value: 'difficult', label: 'Difficult', icon: Frown, color: 'bg-orange-500' },
];

export default function SpiralJournal() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [currentEntry, setCurrentEntry] = useState<JournalEntry | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [mood, setMood] = useState('neutral');
  const [isEditing, setIsEditing] = useState(false);

  // Fetch entries on component mount
  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    try {
      const response = await fetch('/api/entries');
      const data = await response.json();
      setEntries(data);
    } catch (error) {
      console.error('Failed to fetch entries:', error);
    }
  };

  const saveEntry = async () => {
    try {
      const entryData = { title, content, mood };
      
      if (isEditing && currentEntry) {
        // Update existing entry
        const response = await fetch(`/api/entries/${currentEntry.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(entryData),
        });
        const updatedEntry = await response.json();
        setEntries(entries.map(e => e.id === updatedEntry.id ? updatedEntry : e));
      } else {
        // Create new entry
        const response = await fetch('/api/entries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(entryData),
        });
        const newEntry = await response.json();
        setEntries([newEntry, ...entries]);
      }
      
      // Reset form
      setTitle('');
      setContent('');
      setMood('neutral');
      setIsEditing(false);
      setCurrentEntry(null);
    } catch (error) {
      console.error('Failed to save entry:', error);
    }
  };

  const editEntry = (entry: JournalEntry) => {
    setCurrentEntry(entry);
    setTitle(entry.title);
    setContent(entry.content);
    setMood(entry.mood);
    setIsEditing(true);
  };

  const newEntry = () => {
    setCurrentEntry(null);
    setTitle('');
    setContent('');
    setMood('neutral');
    setIsEditing(false);
  };

  const exportMemoir = async () => {
    try {
      const response = await fetch('/api/memoir/export');
      const memoir = await response.json();
      
      // Create downloadable file
      const blob = new Blob([JSON.stringify(memoir, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'my-memoir.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to export memoir:', error);
    }
  };

  const getMoodIcon = (moodValue: string) => {
    const moodOption = moodOptions.find(m => m.value === moodValue);
    if (!moodOption) return null;
    const Icon = moodOption.icon;
    return <Icon className="w-4 h-4" />;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900 dark:to-blue-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-purple-700 dark:text-purple-300 mb-2">
            🌀 Spiral Journal
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Trauma-aware daily journaling with memoir export
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Entry Editor */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{isEditing ? 'Edit Entry' : 'New Entry'}</span>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={newEntry}>
                    <Plus className="w-4 h-4 mr-1" />
                    New
                  </Button>
                  <Button variant="outline" size="sm" onClick={exportMemoir}>
                    <Download className="w-4 h-4 mr-1" />
                    Export
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium">Title</label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="What's on your mind today?"
                  data-testid="input-entry-title"
                />
              </div>

              <div>
                <label className="text-sm font-medium">Mood</label>
                <Select value={mood} onValueChange={setMood}>
                  <SelectTrigger data-testid="select-mood">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {moodOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        <div className="flex items-center gap-2">
                          <option.icon className="w-4 h-4" />
                          {option.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium">Content</label>
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write your thoughts, feelings, or experiences..."
                  className="min-h-[300px] resize-none"
                  data-testid="textarea-entry-content"
                />
              </div>

              <Button 
                onClick={saveEntry}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium"
                data-testid="button-save-entry"
              >
                <Save className="w-4 h-4 mr-2" />
                {isEditing ? 'Update Entry' : 'Save Entry'}
              </Button>
            </CardContent>
          </Card>

          {/* Entries List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Your Journal Entries ({entries.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-[600px] overflow-y-auto">
                {entries.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <p>No entries yet. Start writing your first entry!</p>
                  </div>
                ) : (
                  entries.map((entry) => (
                    <div
                      key={entry.id}
                      className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                      onClick={() => editEntry(entry)}
                      data-testid={`entry-card-${entry.id}`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-medium text-lg">{entry.title}</h3>
                        <div className="flex items-center gap-2">
                          {getMoodIcon(entry.mood)}
                          <Badge variant="secondary" className="text-xs">
                            {moodOptions.find(m => m.value === entry.mood)?.label}
                          </Badge>
                        </div>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-2 line-clamp-3">
                        {entry.content.substring(0, 150)}
                        {entry.content.length > 150 ? '...' : ''}
                      </p>
                      <div className="text-xs text-gray-500">
                        {formatDate(entry.createdAt)}
                        {entry.updatedAt !== entry.createdAt && (
                          <span> • Updated {formatDate(entry.updatedAt)}</span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t p-4">
          <div className="container mx-auto flex justify-center">
            <Button
              onClick={exportMemoir}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium"
              data-testid="button-export-memoir"
            >
              <Download className="w-4 h-4 mr-2" />
              Export My Memoir
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}