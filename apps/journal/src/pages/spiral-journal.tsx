import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Navigation } from "@/components/navigation";
import { AccessibilityPanel } from "@/components/accessibility-panel";
import { FocusMode } from "@/components/focus-mode";
import { useTheme } from "@/components/theme-customizer";
import { 
  Heart, 
  Calendar, 
  Save, 
  Download, 
  Accessibility, 
  Focus, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX,
  Plus,
  BookOpen,
  FileText,
  Clock
} from "lucide-react";

interface JournalEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  mood?: string;
  wordCount: number;
  tags: string[];
}

export default function SpiralJournal() {
  const { currentTheme, applyTheme } = useTheme();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [mood, setMood] = useState("");
  const [customMood, setCustomMood] = useState("");
  const [showCustomMood, setShowCustomMood] = useState(false);
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<string | null>(null);
  
  // Accessibility and focus states
  const [showAccessibilityPanel, setShowAccessibilityPanel] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [isTTSEnabled, setIsTTSEnabled] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  // Load entries from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('spiral-journal-entries');
    if (saved) {
      setEntries(JSON.parse(saved));
    }
    
    // Check for applied prompt from inspiration page
    const appliedPrompt = localStorage.getItem('spiral-current-prompt');
    if (appliedPrompt) {
      setTitle(`Reflection: ${appliedPrompt.slice(0, 50)}...`);
      setContent(`Today's prompt: ${appliedPrompt}\n\n`);
      localStorage.removeItem('spiral-current-prompt');
    }
  }, []);

  // Save entries to localStorage
  useEffect(() => {
    localStorage.setItem('spiral-journal-entries', JSON.stringify(entries));
  }, [entries]);

  const saveEntry = () => {
    if (!content.trim()) return;

    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      title: title || `Journal Entry - ${new Date().toLocaleDateString()}`,
      content: content.trim(),
      mood,
      wordCount: content.trim().split(/\s+/).filter(word => word.length > 0).length,
      tags
    };

    setEntries(prev => [newEntry, ...prev]);
    
    // Clear form for new entry
    setTitle("");
    setContent("");
    setMood("");
    setCustomMood("");
    setShowCustomMood(false);
    setTags([]);
  };

  const loadEntry = (entryId: string) => {
    const entry = entries.find(e => e.id === entryId);
    if (entry) {
      setTitle(entry.title);
      setContent(entry.content);
      const entryMood = entry.mood || "";
      // Check if mood is one of the preset options
      const isPresetMood = moodOptions.some(option => option.value === entryMood && option.value !== "custom");
      if (isPresetMood) {
        setMood(entryMood);
        setShowCustomMood(false);
        setCustomMood("");
      } else if (entryMood) {
        setMood(entryMood);
        setCustomMood(entryMood);
        setShowCustomMood(true);
      } else {
        setMood("");
        setCustomMood("");
        setShowCustomMood(false);
      }
      setTags(entry.tags);
      setSelectedEntry(entryId);
    }
  };

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags(prev => [...prev, newTag.trim()]);
      setNewTag("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(prev => prev.filter(tag => tag !== tagToRemove));
  };

  const exportMemoir = () => {
    const memoirContent = entries
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .map(entry => {
        const date = new Date(entry.date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
        
        return `# ${entry.title}\n*${date}*\n\n${entry.content}\n\n${entry.tags.length > 0 ? `Tags: ${entry.tags.join(', ')}\n\n` : ''}---\n\n`;
      })
      .join('');

    const blob = new Blob([memoirContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `my-memoir-${new Date().toISOString().split('T')[0]}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const moodOptions = [
    { value: "", label: "How are you feeling today?", color: "gray" },
    { value: "peaceful", label: "😌 Peaceful", color: "green" },
    { value: "grateful", label: "🙏 Grateful", color: "blue" },
    { value: "reflective", label: "🤔 Reflective", color: "purple" },
    { value: "hopeful", label: "🌟 Hopeful", color: "yellow" },
    { value: "processing", label: "💭 Processing", color: "indigo" },
    { value: "healing", label: "🌱 Healing", color: "green" },
    { value: "overwhelmed", label: "😰 Overwhelmed", color: "orange" },
    { value: "sad", label: "😢 Sad", color: "blue" },
    { value: "angry", label: "😠 Angry", color: "red" },
    { value: "custom", label: "✏️ Write your own feeling...", color: "purple" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div>
        <Navigation />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Writing Area */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-white/90 backdrop-blur-sm border border-blue-200">
                <CardContent className="pt-6">
                  <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
                      <Heart className="text-pink-500" size={32} />
                      Spiral Journal
                    </h1>
                    <p className="text-gray-600">A safe space for daily reflection, healing, and documenting your journey</p>
                  </div>

                  {/* Entry Title */}
                  <div className="mb-4">
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="What's on your mind today? (Optional title)"
                      className="w-full p-3 border border-blue-200 rounded-lg text-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      data-testid="input-journal-title"
                    />
                  </div>

                  {/* Mood Selector */}
                  <div className="mb-4">
                    <select
                      value={mood === "custom" ? "custom" : mood}
                      onChange={(e) => {
                        if (e.target.value === "custom") {
                          setShowCustomMood(true);
                          setMood("");
                        } else {
                          setShowCustomMood(false);
                          setMood(e.target.value);
                          setCustomMood("");
                        }
                      }}
                      className="w-full p-3 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      data-testid="select-mood"
                    >
                      {moodOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    
                    {/* Custom Mood Input */}
                    {showCustomMood && (
                      <div className="mt-3">
                        <input
                          type="text"
                          value={customMood}
                          onChange={(e) => {
                            setCustomMood(e.target.value);
                            setMood(e.target.value);
                          }}
                          placeholder="Describe how you're feeling in your own words..."
                          className="w-full p-3 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          data-testid="input-custom-mood"
                          autoFocus
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Express your feelings however feels right to you
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Breathing Reminder */}
                  <div className="mb-4 p-4 bg-gradient-to-r from-blue-50 to-green-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-gray-700 text-center">
                      💙 Before you begin writing, take at least one deep, intentional breath. 
                      <br />
                      <span className="text-xs text-gray-600">You deserve this moment of peace and presence.</span>
                    </p>
                  </div>

                  {/* Main Content Area */}
                  <div className="mb-4">
                    <textarea
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Write freely here... This is your safe space. Take your time, be gentle with yourself."
                      className="w-full h-64 p-4 border border-blue-200 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      data-testid="textarea-journal-content"
                    />
                    <div className="text-sm text-gray-500 mt-2">
                      {content.split(/\s+/).filter(word => word.length > 0).length} words
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="mb-6">
                    <div className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addTag()}
                        placeholder="Add tags (healing, family, growth...)"
                        className="flex-1 p-2 border border-blue-200 rounded-md text-sm focus:ring-2 focus:ring-blue-500"
                        data-testid="input-new-tag"
                      />
                      <Button onClick={addTag} size="sm">
                        <Plus size={14} />
                      </Button>
                    </div>
                    
                    {tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {tags.map((tag) => (
                          <span 
                            key={tag}
                            className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                          >
                            {tag}
                            <button 
                              onClick={() => removeTag(tag)}
                              className="ml-1 text-blue-600 hover:text-blue-800"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 justify-center">
                    <Button
                      onClick={saveEntry}
                      disabled={!content.trim()}
                      className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium"
                      data-testid="button-save-entry"
                    >
                      <Save size={16} className="mr-2" />
                      Save Entry
                    </Button>
                    
                    <Button
                      onClick={() => setShowAccessibilityPanel(true)}
                      variant="outline"
                      data-testid="button-accessibility"
                    >
                      <Accessibility size={16} className="mr-2" />
                      Accessibility
                    </Button>
                    
                    <Button
                      onClick={() => setFocusMode(true)}
                      variant="outline"
                      data-testid="button-focus-mode"
                    >
                      <Focus size={16} className="mr-2" />
                      Focus Mode
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Recent Entries */}
              <Card className="bg-white/90 backdrop-blur-sm border border-blue-200">
                <CardContent className="pt-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Clock size={20} className="text-blue-600" />
                    Recent Entries
                  </h3>
                  
                  {entries.length === 0 ? (
                    <div className="text-center py-8">
                      <Heart className="mx-auto mb-3 text-gray-400" size={32} />
                      <p className="text-gray-600 text-sm">No entries yet</p>
                      <p className="text-gray-500 text-xs mt-1">Start writing to see your entries here</p>
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                      {entries.slice(0, 10).map((entry) => (
                        <div 
                          key={entry.id}
                          className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                            selectedEntry === entry.id
                              ? 'border-blue-400 bg-blue-50'
                              : 'border-blue-200 hover:border-blue-300 hover:bg-blue-25'
                          }`}
                          onClick={() => loadEntry(entry.id)}
                          data-testid={`entry-item-${entry.id}`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-900">
                              {entry.title}
                            </span>
                            {entry.mood && (
                              <span className="text-xs">
                                {moodOptions.find(m => m.value === entry.mood)?.label.split(' ')[0]}
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-gray-600">
                            {new Date(entry.date).toLocaleDateString()}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {entry.wordCount} words
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Gentle Prompts */}
              <Card className="bg-white/90 backdrop-blur-sm border border-green-200">
                <CardContent className="pt-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Heart size={20} className="text-green-600" />
                    Gentle Prompts
                  </h3>
                  
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 rounded-lg">
                      <p className="text-sm text-green-800">What made you smile today?</p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-800">What are you grateful for right now?</p>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-lg">
                      <p className="text-sm text-purple-800">How are you taking care of yourself today?</p>
                    </div>
                    <div className="p-3 bg-pink-50 rounded-lg">
                      <p className="text-sm text-pink-800">What would you tell your younger self?</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Memoir Export */}
              <Card className="bg-white/90 backdrop-blur-sm border border-purple-200">
                <CardContent className="pt-6">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <BookOpen size={20} className="text-purple-600" />
                    Your Memoir
                  </h3>
                  
                  <div className="space-y-3">
                    <div className="text-sm text-gray-600">
                      <div className="flex justify-between">
                        <span>Total entries:</span>
                        <span className="font-medium">{entries.length}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Total words:</span>
                        <span className="font-medium">
                          {entries.reduce((sum, entry) => sum + entry.wordCount, 0).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    
                    <Button
                      onClick={exportMemoir}
                      disabled={entries.length === 0}
                      className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-medium"
                      data-testid="button-export-memoir"
                    >
                      <Download size={16} className="mr-2" />
                      Export as Memoir
                    </Button>
                    
                    <p className="text-xs text-gray-500">
                      Creates a chronological memoir document from all your journal entries
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Accessibility Panel */}
        <AccessibilityPanel
          isOpen={showAccessibilityPanel}
          onClose={() => setShowAccessibilityPanel(false)}
          onSettingsChange={() => {}}
        />
        
        {/* Focus Mode */}
        <FocusMode
          isActive={focusMode}
          onExit={() => setFocusMode(false)}
          content={content}
          wordGoal={300}
          onContentChange={setContent}
        />
      </div>
    </div>
  );
}