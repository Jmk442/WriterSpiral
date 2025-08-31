import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Users, 
  MapPin, 
  Clock, 
  Plus, 
  Edit, 
  Save, 
  BookOpen,
  Heart,
  Star,
  Camera,
  Lightbulb
} from "lucide-react";

interface Character {
  id: string;
  name: string;
  relationship: string;
  description: string;
  personality: string;
  memories: string;
  significance: string;
  updatedAt: string;
}

interface Memory {
  id: string;
  title: string;
  type: 'place' | 'time' | 'experience' | 'person';
  description: string;
  details: string;
  emotions: string;
  significance: string;
  quickNotes: string;
  updatedAt: string;
}

export default function StoryDevelopmentPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  // Character state
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [isEditingCharacter, setIsEditingCharacter] = useState(false);
  const [newCharacter, setNewCharacter] = useState({
    name: "",
    relationship: "",
    description: "",
    personality: "",
    memories: "",
    significance: ""
  });

  // Memory state
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [isEditingMemory, setIsEditingMemory] = useState(false);
  const [newMemory, setNewMemory] = useState({
    title: "",
    type: 'experience' as 'place' | 'time' | 'experience' | 'person',
    description: "",
    details: "",
    emotions: "",
    significance: "",
    quickNotes: ""
  });

  // UI state
  const [activeTab, setActiveTab] = useState<'characters' | 'memories'>('characters');
  const [showNewCharacterForm, setShowNewCharacterForm] = useState(false);
  const [showNewMemoryForm, setShowNewMemoryForm] = useState(false);

  // Fetch characters
  const { data: characters = [], isLoading: charactersLoading } = useQuery({
    queryKey: ["/api/characters"],
    queryFn: async () => {
      const response = await apiRequest("GET", "/api/characters");
      return response.json();
    }
  });

  // Fetch memories
  const { data: memories = [], isLoading: memoriesLoading } = useQuery({
    queryKey: ["/api/memories"],
    queryFn: async () => {
      const response = await apiRequest("GET", "/api/memories");
      return response.json();
    }
  });

  // Character mutations
  const createCharacterMutation = useMutation({
    mutationFn: async (character: typeof newCharacter) => {
      return apiRequest("POST", "/api/characters", character);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/characters"] });
      setNewCharacter({ name: "", relationship: "", description: "", personality: "", memories: "", significance: "" });
      setShowNewCharacterForm(false);
      toast({ title: "Character Created!", description: "New character profile added to your story development" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to create character", variant: "destructive" });
    }
  });

  const updateCharacterMutation = useMutation({
    mutationFn: async (character: Character) => {
      return apiRequest("PUT", `/api/characters/${character.id}`, character);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/characters"] });
      setIsEditingCharacter(false);
      toast({ title: "Character Updated!", description: "Character profile saved successfully" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update character", variant: "destructive" });
    }
  });

  // Memory mutations
  const createMemoryMutation = useMutation({
    mutationFn: async (memory: typeof newMemory) => {
      return apiRequest("POST", "/api/memories", memory);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/memories"] });
      setNewMemory({ title: "", type: 'experience', description: "", details: "", emotions: "", significance: "", quickNotes: "" });
      setShowNewMemoryForm(false);
      toast({ title: "Memory Captured!", description: "New memory added to your collection" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to create memory", variant: "destructive" });
    }
  });

  const updateMemoryMutation = useMutation({
    mutationFn: async (memory: Memory) => {
      return apiRequest("PUT", `/api/memories/${memory.id}`, memory);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/memories"] });
      setIsEditingMemory(false);
      toast({ title: "Memory Updated!", description: "Memory details saved successfully" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to update memory", variant: "destructive" });
    }
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'place': return <MapPin size={16} className="text-green-500" />;
      case 'time': return <Clock size={16} className="text-blue-500" />;
      case 'person': return <Users size={16} className="text-purple-500" />;
      default: return <Star size={16} className="text-orange-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-green-50">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Story Development
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Build your characters and capture your memories. Create rich profiles and detailed recollections that you can return to and expand anytime.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/70 backdrop-blur-sm rounded-lg p-2 border border-purple-200">
            <button
              onClick={() => setActiveTab('characters')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'characters' 
                  ? 'bg-purple-500 text-white shadow-lg' 
                  : 'text-purple-600 hover:bg-purple-100'
              }`}
              data-testid="tab-characters"
            >
              <Users size={20} className="inline mr-2" />
              Characters
            </button>
            <button
              onClick={() => setActiveTab('memories')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === 'memories' 
                  ? 'bg-blue-500 text-white shadow-lg' 
                  : 'text-blue-600 hover:bg-blue-100'
              }`}
              data-testid="tab-memories"
            >
              <BookOpen size={20} className="inline mr-2" />
              Memory Bank
            </button>
          </div>
        </div>

        {/* Characters Tab */}
        {activeTab === 'characters' && (
          <div className="space-y-6">
            {/* Add New Character Button */}
            <div className="text-center">
              <Button
                onClick={() => setShowNewCharacterForm(!showNewCharacterForm)}
                className="bg-purple-500 hover:bg-purple-600 text-white"
                data-testid="button-new-character"
              >
                <Plus size={20} className="mr-2" />
                Create New Character
              </Button>
            </div>

            {/* New Character Form */}
            {showNewCharacterForm && (
              <Card className="mx-auto max-w-2xl">
                <CardHeader>
                  <CardTitle className="text-center">Create New Character</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="char-name">Name</Label>
                      <Input
                        id="char-name"
                        value={newCharacter.name}
                        onChange={(e) => setNewCharacter({...newCharacter, name: e.target.value})}
                        placeholder="Character's name"
                        data-testid="input-character-name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="char-relationship">Relationship to You</Label>
                      <Input
                        id="char-relationship"
                        value={newCharacter.relationship}
                        onChange={(e) => setNewCharacter({...newCharacter, relationship: e.target.value})}
                        placeholder="e.g., Mother, Best Friend, Teacher"
                        data-testid="input-character-relationship"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="char-description">Physical Description</Label>
                    <Textarea
                      id="char-description"
                      value={newCharacter.description}
                      onChange={(e) => setNewCharacter({...newCharacter, description: e.target.value})}
                      placeholder="What did they look like? Height, hair, distinctive features..."
                      data-testid="textarea-character-description"
                    />
                  </div>

                  <div>
                    <Label htmlFor="char-personality">Personality & Traits</Label>
                    <Textarea
                      id="char-personality"
                      value={newCharacter.personality}
                      onChange={(e) => setNewCharacter({...newCharacter, personality: e.target.value})}
                      placeholder="How did they act? What made them unique? Habits, quirks, sayings..."
                      data-testid="textarea-character-personality"
                    />
                  </div>

                  <div>
                    <Label htmlFor="char-memories">Key Memories Together</Label>
                    <Textarea
                      id="char-memories"
                      value={newCharacter.memories}
                      onChange={(e) => setNewCharacter({...newCharacter, memories: e.target.value})}
                      placeholder="Important moments, conversations, experiences you shared..."
                      data-testid="textarea-character-memories"
                    />
                  </div>

                  <div>
                    <Label htmlFor="char-significance">Why They Matter to Your Story</Label>
                    <Textarea
                      id="char-significance"
                      value={newCharacter.significance}
                      onChange={(e) => setNewCharacter({...newCharacter, significance: e.target.value})}
                      placeholder="How did they impact your life? What did they teach you?"
                      data-testid="textarea-character-significance"
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button
                      onClick={() => createCharacterMutation.mutate(newCharacter)}
                      disabled={!newCharacter.name.trim() || createCharacterMutation.isPending}
                      className="bg-purple-500 hover:bg-purple-600 text-white flex-1"
                      data-testid="button-save-character"
                    >
                      <Save size={16} className="mr-2" />
                      {createCharacterMutation.isPending ? "Saving..." : "Save Character"}
                    </Button>
                    <Button
                      onClick={() => setShowNewCharacterForm(false)}
                      variant="outline"
                      data-testid="button-cancel-character"
                    >
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Characters List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {charactersLoading ? (
                <p className="text-gray-500 col-span-full text-center">Loading characters...</p>
              ) : characters.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <Users size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500 text-lg mb-2">No characters yet</p>
                  <p className="text-gray-400">Create your first character profile to get started</p>
                </div>
              ) : (
                characters.map((character: Character) => (
                  <Card key={character.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center justify-between">
                        <span data-testid={`text-character-name-${character.id}`}>{character.name}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            setSelectedCharacter(character);
                            setIsEditingCharacter(true);
                          }}
                          data-testid={`button-edit-character-${character.id}`}
                        >
                          <Edit size={14} />
                        </Button>
                      </CardTitle>
                      <p className="text-sm text-purple-600" data-testid={`text-character-relationship-${character.id}`}>
                        {character.relationship}
                      </p>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-sm text-gray-600 line-clamp-3 mb-3" data-testid={`text-character-description-${character.id}`}>
                        {character.description}
                      </p>
                      <div className="text-xs text-gray-400">
                        Updated {new Date(character.updatedAt).toLocaleDateString()}
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        )}

        {/* Memories Tab */}
        {activeTab === 'memories' && (
          <div className="space-y-6">
            {/* Add New Memory Button */}
            <div className="text-center">
              <Button
                onClick={() => setShowNewMemoryForm(!showNewMemoryForm)}
                className="bg-blue-500 hover:bg-blue-600 text-white"
                data-testid="button-new-memory"
              >
                <Plus size={20} className="mr-2" />
                Capture New Memory
              </Button>
            </div>

            {/* New Memory Form */}
            {showNewMemoryForm && (
              <Card className="mx-auto max-w-2xl">
                <CardHeader>
                  <CardTitle className="text-center">Capture New Memory</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="memory-title">Memory Title</Label>
                      <Input
                        id="memory-title"
                        value={newMemory.title}
                        onChange={(e) => setNewMemory({...newMemory, title: e.target.value})}
                        placeholder="Brief title for this memory"
                        data-testid="input-memory-title"
                      />
                    </div>
                    <div>
                      <Label htmlFor="memory-type">Type</Label>
                      <select
                        id="memory-type"
                        value={newMemory.type}
                        onChange={(e) => setNewMemory({...newMemory, type: e.target.value as any})}
                        className="w-full p-2 border border-gray-300 rounded-md"
                        data-testid="select-memory-type"
                      >
                        <option value="experience">Experience/Event</option>
                        <option value="place">Place/Location</option>
                        <option value="time">Time Period</option>
                        <option value="person">About a Person</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="memory-description">Quick Description</Label>
                    <Textarea
                      id="memory-description"
                      value={newMemory.description}
                      onChange={(e) => setNewMemory({...newMemory, description: e.target.value})}
                      placeholder="Brief overview of this memory..."
                      className="h-20"
                      data-testid="textarea-memory-description"
                    />
                  </div>

                  <div>
                    <Label htmlFor="memory-details">Detailed Recollection</Label>
                    <Textarea
                      id="memory-details"
                      value={newMemory.details}
                      onChange={(e) => setNewMemory({...newMemory, details: e.target.value})}
                      placeholder="Full details, sensory memories, dialogue, specific moments..."
                      className="h-32"
                      data-testid="textarea-memory-details"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="memory-emotions">Emotions & Feelings</Label>
                      <Textarea
                        id="memory-emotions"
                        value={newMemory.emotions}
                        onChange={(e) => setNewMemory({...newMemory, emotions: e.target.value})}
                        placeholder="How did this make you feel? What emotions does it bring up?"
                        className="h-20"
                        data-testid="textarea-memory-emotions"
                      />
                    </div>
                    <div>
                      <Label htmlFor="memory-significance">Why This Matters</Label>
                      <Textarea
                        id="memory-significance"
                        value={newMemory.significance}
                        onChange={(e) => setNewMemory({...newMemory, significance: e.target.value})}
                        placeholder="Why is this memory important to your story?"
                        className="h-20"
                        data-testid="textarea-memory-significance"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="memory-notes">Quick Notes</Label>
                    <Input
                      id="memory-notes"
                      value={newMemory.quickNotes}
                      onChange={(e) => setNewMemory({...newMemory, quickNotes: e.target.value})}
                      placeholder="Quick tags or notes for easy finding later"
                      data-testid="input-memory-notes"
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button
                      onClick={() => createMemoryMutation.mutate(newMemory)}
                      disabled={!newMemory.title.trim() || createMemoryMutation.isPending}
                      className="bg-blue-500 hover:bg-blue-600 text-white flex-1"
                      data-testid="button-save-memory"
                    >
                      <Save size={16} className="mr-2" />
                      {createMemoryMutation.isPending ? "Saving..." : "Save Memory"}
                    </Button>
                    <Button
                      onClick={() => setShowNewMemoryForm(false)}
                      variant="outline"
                      data-testid="button-cancel-memory"
                    >
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Memories List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {memoriesLoading ? (
                <p className="text-gray-500 col-span-full text-center">Loading memories...</p>
              ) : memories.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <Camera size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500 text-lg mb-2">No memories captured yet</p>
                  <p className="text-gray-400">Start building your memory bank for rich storytelling</p>
                </div>
              ) : (
                memories.map((memory: Memory) => (
                  <Card key={memory.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {getTypeIcon(memory.type)}
                          <span data-testid={`text-memory-title-${memory.id}`}>{memory.title}</span>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            setSelectedMemory(memory);
                            setIsEditingMemory(true);
                          }}
                          data-testid={`button-edit-memory-${memory.id}`}
                        >
                          <Edit size={14} />
                        </Button>
                      </CardTitle>
                      <p className="text-sm text-blue-600 capitalize" data-testid={`text-memory-type-${memory.id}`}>
                        {memory.type}
                      </p>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-sm text-gray-600 line-clamp-3 mb-3" data-testid={`text-memory-description-${memory.id}`}>
                        {memory.description}
                      </p>
                      {memory.quickNotes && (
                        <p className="text-xs text-gray-500 mb-2" data-testid={`text-memory-notes-${memory.id}`}>
                          📝 {memory.quickNotes}
                        </p>
                      )}
                      <div className="text-xs text-gray-400">
                        Updated {new Date(memory.updatedAt).toLocaleDateString()}
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}