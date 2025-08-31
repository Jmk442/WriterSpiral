import React, { useState } from 'react';
import { Card, Button } from '@spiral/ui';
import { 
  Users, 
  MapPin, 
  Clock, 
  Heart, 
  Plus, 
  Edit, 
  Trash2,
  BookOpen,
  FileText,
  Brain,
  Target
} from 'lucide-react';

interface Character {
  id: string;
  name: string;
  relationship: string;
  description: string;
  personality: string;
  significance: string;
}

interface Memory {
  id: string;
  title: string;
  type: 'place' | 'time' | 'experience' | 'person';
  description: string;
  details: string;
  emotions: string;
  significance: string;
}

export function StoryDevelopment() {
  const [activeTab, setActiveTab] = useState('characters');
  const [characters, setCharacters] = useState<Character[]>([]);
  const [memories, setMemories] = useState<Memory[]>([]);
  const [themes, setThemes] = useState<string[]>([]);
  const [places, setPlaces] = useState<string[]>([]);
  const [timeframes, setTimeframes] = useState<string[]>([]);

  const [showAddCharacter, setShowAddCharacter] = useState(false);
  const [showAddMemory, setShowAddMemory] = useState(false);

  const addCharacter = (characterData: Omit<Character, 'id'>) => {
    const newCharacter: Character = {
      id: Date.now().toString(),
      ...characterData
    };
    setCharacters(prev => [...prev, newCharacter]);
    setShowAddCharacter(false);
  };

  const addMemory = (memoryData: Omit<Memory, 'id'>) => {
    const newMemory: Memory = {
      id: Date.now().toString(),
      ...memoryData
    };
    setMemories(prev => [...prev, newMemory]);
    setShowAddMemory(false);
  };

  const extractFromChapter = async () => {
    // Simulate AI extraction
    const mockCharacters: Character[] = [
      {
        id: Date.now().toString(),
        name: "Sarah Mitchell",
        relationship: "Mentor and friend",
        description: "Tall woman with silver hair and kind eyes",
        personality: "Wise, patient, encouraging",
        significance: "Guided me through the most difficult period of my life"
      }
    ];

    const mockMemories: Memory[] = [
      {
        id: (Date.now() + 1).toString(),
        title: "First day at the hardware store",
        type: "experience",
        description: "Learning the family business",
        details: "Dad showed me how to organize inventory and talk to customers",
        emotions: "Nervous excitement mixed with pride",
        significance: "Started my understanding of hard work and community"
      }
    ];

    setCharacters(prev => [...prev, ...mockCharacters]);
    setMemories(prev => [...prev, ...mockMemories]);
    setThemes(prev => [...prev, "Family legacy", "Coming of age", "Community"]);
    setPlaces(prev => [...prev, "Mitchell's Hardware Store", "Small-town Michigan"]);
    setTimeframes(prev => [...prev, "Summer 1985", "Age 16"]);
  };

  const tabs = [
    { id: 'characters', name: 'Characters', icon: Users, count: characters.length },
    { id: 'memories', name: 'Memories', icon: Heart, count: memories.length },
    { id: 'themes', name: 'Themes', icon: Target, count: themes.length },
    { id: 'places', name: 'Places', icon: MapPin, count: places.length },
    { id: 'timeline', name: 'Timeline', icon: Clock, count: timeframes.length }
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-3 flex items-center gap-3">
          <BookOpen className="text-green-600" size={36} />
          Story Development
        </h1>
        <p className="text-lg text-gray-600">Organize characters, memories, themes, and story elements from your manuscript</p>
      </div>

      {/* AI Extraction Card */}
      <Card className="p-6 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
              <Brain className="text-purple-600" size={24} />
              AI Story Element Extraction
            </h2>
            <p className="text-gray-600">Automatically extract characters, memories, themes, and places from your chapters</p>
          </div>
          <Button 
            onClick={extractFromChapter}
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
          >
            <Brain className="mr-2" size={16} />
            Extract Elements
          </Button>
        </div>
      </Card>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  isActive
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon size={16} />
                  {tab.name}
                  {tab.count > 0 && (
                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                      {tab.count}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === 'characters' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Character Profiles</h2>
              <Button onClick={() => setShowAddCharacter(true)}>
                <Plus size={16} className="mr-2" />
                Add Character
              </Button>
            </div>
            
            {characters.length === 0 ? (
              <Card className="p-12 text-center">
                <Users className="mx-auto mb-4 text-gray-400" size={48} />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No characters yet</h3>
                <p className="text-gray-600 mb-6">Add characters manually or extract them from your chapters using AI</p>
                <Button onClick={() => setShowAddCharacter(true)}>
                  <Plus size={16} className="mr-2" />
                  Add First Character
                </Button>
              </Card>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {characters.map((character) => (
                  <Card key={character.id} className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold">{character.name}</h3>
                        <p className="text-sm text-gray-600">{character.relationship}</p>
                      </div>
                      <div className="flex gap-1">
                        <Button size="sm" variant="outline">
                          <Edit size={14} />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="space-y-3 text-sm">
                      <div>
                        <strong>Description:</strong>
                        <p className="mt-1 text-gray-700">{character.description}</p>
                      </div>
                      <div>
                        <strong>Personality:</strong>
                        <p className="mt-1 text-gray-700">{character.personality}</p>
                      </div>
                      <div>
                        <strong>Significance:</strong>
                        <p className="mt-1 text-gray-700">{character.significance}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'memories' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Memory Collection</h2>
              <Button onClick={() => setShowAddMemory(true)}>
                <Plus size={16} className="mr-2" />
                Add Memory
              </Button>
            </div>
            
            {memories.length === 0 ? (
              <Card className="p-12 text-center">
                <Heart className="mx-auto mb-4 text-gray-400" size={48} />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No memories yet</h3>
                <p className="text-gray-600 mb-6">Capture significant memories and experiences from your story</p>
                <Button onClick={() => setShowAddMemory(true)}>
                  <Plus size={16} className="mr-2" />
                  Add First Memory
                </Button>
              </Card>
            ) : (
              <div className="space-y-4">
                {memories.map((memory) => (
                  <Card key={memory.id} className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-semibold">{memory.title}</h3>
                        <span className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                          {memory.type}
                        </span>
                      </div>
                      <div className="flex gap-1">
                        <Button size="sm" variant="outline">
                          <Edit size={14} />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="space-y-3 text-sm">
                      <p className="text-gray-700">{memory.description}</p>
                      <div>
                        <strong>Details:</strong>
                        <p className="mt-1 text-gray-600">{memory.details}</p>
                      </div>
                      <div>
                        <strong>Emotions:</strong>
                        <p className="mt-1 text-gray-600">{memory.emotions}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'themes' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Story Themes</h2>
              <Button>
                <Plus size={16} className="mr-2" />
                Add Theme
              </Button>
            </div>
            
            {themes.length === 0 ? (
              <Card className="p-12 text-center">
                <Target className="mx-auto mb-4 text-gray-400" size={48} />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No themes identified</h3>
                <p className="text-gray-600">Themes will be extracted automatically from your chapters</p>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-3">
                {themes.map((theme, index) => (
                  <Card key={index} className="p-4 text-center">
                    <Heart className="mx-auto mb-2 text-purple-600" size={24} />
                    <h3 className="font-medium">{theme}</h3>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'places' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Significant Places</h2>
              <Button>
                <Plus size={16} className="mr-2" />
                Add Place
              </Button>
            </div>
            
            {places.length === 0 ? (
              <Card className="p-12 text-center">
                <MapPin className="mx-auto mb-4 text-gray-400" size={48} />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No places recorded</h3>
                <p className="text-gray-600">Important locations will be extracted from your manuscript</p>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {places.map((place, index) => (
                  <Card key={index} className="p-4">
                    <div className="flex items-center gap-3">
                      <MapPin className="text-green-600" size={20} />
                      <h3 className="font-medium">{place}</h3>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'timeline' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Timeline & Chronology</h2>
              <Button>
                <Plus size={16} className="mr-2" />
                Add Period
              </Button>
            </div>
            
            {timeframes.length === 0 ? (
              <Card className="p-12 text-center">
                <Clock className="mx-auto mb-4 text-gray-400" size={48} />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No timeline established</h3>
                <p className="text-gray-600">Time periods and ages will be identified from your chapters</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {timeframes.map((timeframe, index) => (
                  <Card key={index} className="p-4">
                    <div className="flex items-center gap-3">
                      <Clock className="text-blue-600" size={20} />
                      <h3 className="font-medium">{timeframe}</h3>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}