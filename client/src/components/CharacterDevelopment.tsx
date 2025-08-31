import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Users, Save, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { useLocation } from 'wouter';

interface Character {
  id: number;
  name: string;
  role: string;
  description: string;
  backstory: string;
  createdAt: string;
}

export default function CharacterDevelopment() {
  const [, setLocation] = useLocation();
  const [name, setName] = useState('');
  const [role, setRole] = useState('Protagonist');
  const [description, setDescription] = useState('');
  const [backstory, setBackstory] = useState('');

  const queryClient = useQueryClient();

  const { data: characters = [], isLoading } = useQuery<Character[]>({
    queryKey: ['/api/characters'],
    queryFn: async () => {
      const response = await fetch('/api/characters');
      if (!response.ok) throw new Error('Failed to fetch characters');
      return response.json();
    }
  });

  const createMutation = useMutation({
    mutationFn: async (data: Partial<Character>) => {
      const response = await fetch('/api/characters', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) throw new Error('Failed to create character');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/characters'] });
      setName('');
      setRole('Protagonist');
      setDescription('');
      setBackstory('');
    }
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center">
            <button
              onClick={() => setLocation('/writers-assistant')}
              className="mr-4 p-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <Users className="w-8 h-8 text-purple-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Character Development</h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Create New Character</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Character name..."
                data-testid="input-character-name"
              />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg"
                data-testid="select-character-role"
              >
                <option value="Protagonist">Protagonist</option>
                <option value="Antagonist">Antagonist</option>
                <option value="Supporting">Supporting</option>
                <option value="Minor">Minor</option>
              </select>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Physical appearance, personality traits..."
                data-testid="textarea-character-description"
              />
              <Textarea
                value={backstory}
                onChange={(e) => setBackstory(e.target.value)}
                placeholder="Character history, motivations, conflicts..."
                className="min-h-[120px]"
                data-testid="textarea-character-backstory"
              />
              <Button
                onClick={() => createMutation.mutate({ name, role, description, backstory })}
                disabled={createMutation.isPending || !name}
                className="w-full"
                data-testid="button-save-character"
              >
                <Save className="w-4 h-4 mr-2" />
                {createMutation.isPending ? 'Saving...' : 'Save Character'}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Your Characters ({characters.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto mb-4"></div>
                  <p className="text-gray-600 dark:text-gray-400">Loading characters...</p>
                </div>
              ) : characters.length === 0 ? (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>No characters yet. Create your first character!</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[600px] overflow-y-auto">
                  {characters.map((character) => (
                    <div
                      key={character.id}
                      className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
                      data-testid={`character-card-${character.id}`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{character.name}</h3>
                        <span className="px-2 py-1 text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 rounded">
                          {character.role}
                        </span>
                      </div>
                      {character.description && (
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">{character.description}</p>
                      )}
                      {character.backstory && (
                        <div>
                          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Backstory:</h4>
                          <p className="text-gray-600 dark:text-gray-400 text-sm">{character.backstory}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}