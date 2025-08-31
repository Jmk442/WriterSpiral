import React, { useState } from 'react';
import { Card, Button } from '@spiral/ui';
import { 
  Users, 
  MapPin, 
  Clock, 
  Target, 
  BookOpen, 
  Mic, 
  Video, 
  FileText,
  Zap,
  Brain,
  Palette
} from 'lucide-react';

export function Tools() {
  const [activeTab, setActiveTab] = useState('characters');

  const tools = [
    {
      id: 'characters',
      name: 'Character Development',
      icon: Users,
      description: 'Track character arcs, relationships, and development',
      color: 'blue'
    },
    {
      id: 'worldbuilding',
      name: 'World Building',
      icon: MapPin,
      description: 'Create and organize settings, locations, and world rules',
      color: 'green'
    },
    {
      id: 'timeline',
      name: 'Timeline Manager',
      icon: Clock,
      description: 'Plot events chronologically and track story progression',
      color: 'purple'
    },
    {
      id: 'goals',
      name: 'Writing Goals',
      icon: Target,
      description: 'Set and track word count, chapter, and deadline goals',
      color: 'red'
    },
    {
      id: 'research',
      name: 'Research Library',
      icon: BookOpen,
      description: 'Organize research notes, references, and source material',
      color: 'yellow'
    },
    {
      id: 'podcast',
      name: 'Podcast Drafts',
      icon: Mic,
      description: 'Convert manuscript sections to podcast episode outlines',
      color: 'indigo'
    },
    {
      id: 'youtube',
      name: 'YouTube Scripts',
      icon: Video,
      description: 'Transform content into engaging video scripts',
      color: 'pink'
    },
    {
      id: 'prompts',
      name: 'Writing Prompts',
      icon: Zap,
      description: 'AI-powered prompts to overcome writer\'s block',
      color: 'orange'
    }
  ];

  const getColorClasses = (color: string, variant: 'bg' | 'text' | 'border') => {
    const colorMap: Record<string, Record<string, string>> = {
      blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' },
      green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-200' },
      purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200' },
      red: { bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-200' },
      yellow: { bg: 'bg-yellow-50', text: 'text-yellow-600', border: 'border-yellow-200' },
      indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-200' },
      pink: { bg: 'bg-pink-50', text: 'text-pink-600', border: 'border-pink-200' },
      orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200' },
    };
    return colorMap[color]?.[variant] || '';
  };

  const renderCharacterTool = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Character Profiles</h3>
        <Button>Add Character</Button>
      </div>
      
      <div className="grid md:grid-cols-2 gap-4">
        <Card className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h4 className="font-medium">Main Protagonist</h4>
              <p className="text-sm text-gray-500">Primary character</p>
            </div>
            <Button variant="ghost" size="sm">Edit</Button>
          </div>
          <div className="space-y-2 text-sm">
            <div><strong>Age:</strong> Not set</div>
            <div><strong>Background:</strong> Not set</div>
            <div><strong>Goals:</strong> Not set</div>
            <div><strong>Conflicts:</strong> Not set</div>
          </div>
        </Card>
        
        <Card className="p-4 border-dashed border-2 border-gray-200">
          <div className="text-center text-gray-500 py-8">
            <Users className="mx-auto h-8 w-8 mb-2" />
            <p>Add your first character to get started</p>
            <Button className="mt-3" size="sm">Create Character</Button>
          </div>
        </Card>
      </div>
    </div>
  );

  const renderGenericTool = (tool: typeof tools[0]) => (
    <div className="text-center py-12">
      <tool.icon className={`mx-auto h-16 w-16 mb-4 ${getColorClasses(tool.color, 'text')}`} />
      <h3 className="text-xl font-semibold mb-2">{tool.name}</h3>
      <p className="text-gray-600 mb-6 max-w-md mx-auto">{tool.description}</p>
      <div className="space-y-3">
        <Button>Get Started with {tool.name}</Button>
        <p className="text-sm text-gray-500">This professional tool will help you organize and develop your manuscript</p>
      </div>
    </div>
  );

  const activeTool = tools.find(t => t.id === activeTab);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="border-b border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Brain className="text-blue-600" size={32} />
            <h1 className="text-3xl font-bold text-gray-900">Professional Tools</h1>
          </div>
          <p className="text-gray-600">Comprehensive tools for professional manuscript development and content creation</p>
        </div>
        
        <div className="flex">
          {/* Sidebar */}
          <div className="w-64 border-r border-gray-200">
            <nav className="p-4 space-y-1">
              {tools.map((tool) => {
                const Icon = tool.icon;
                const isActive = activeTab === tool.id;
                
                return (
                  <button
                    key={tool.id}
                    onClick={() => setActiveTab(tool.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-left text-sm font-medium rounded-md transition-colors ${
                      isActive
                        ? `${getColorClasses(tool.color, 'bg')} ${getColorClasses(tool.color, 'text')}`
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon size={16} />
                    {tool.name}
                  </button>
                );
              })}
            </nav>
          </div>
          
          {/* Main Content */}
          <div className="flex-1 p-6">
            {activeTab === 'characters' ? renderCharacterTool() : renderGenericTool(activeTool!)}
          </div>
        </div>
      </div>
    </div>
  );
}