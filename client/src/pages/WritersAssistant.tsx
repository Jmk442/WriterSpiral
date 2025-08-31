import React from 'react';
import { Switch, Route, useLocation } from 'wouter';
import { BookOpen, Users, Mic, Split, ArrowLeft } from 'lucide-react';

// Import Writer's Assistant components (simplified versions for integration)
import ManuscriptEditor from '../components/ManuscriptEditor';
import CharacterDevelopment from '../components/CharacterDevelopment';
import ContentStudio from '../components/ContentStudio';
import SideBySide from '../components/SideBySide';

function WritersAssistantLanding() {
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: BookOpen,
      title: 'Manuscript Development',
      description: 'Professional manuscript editing with AI-powered suggestions and rewriting assistance',
      path: '/writers-assistant/manuscript'
    },
    {
      icon: Users,
      title: 'Character Development',
      description: 'Create and manage detailed character profiles, relationships, and story arcs',
      path: '/writers-assistant/characters'
    },
    {
      icon: Split,
      title: 'Side-by-Side Editing',
      description: 'Compare original text with AI suggestions in a professional editing interface',
      path: '/writers-assistant/sidebyside'
    },
    {
      icon: Mic,
      title: 'Content Studio',
      description: 'Transform your manuscript into podcast scripts and YouTube video outlines',
      path: '/writers-assistant/content'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900 dark:to-blue-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={() => setLocation('/')}
            className="mr-4 p-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
            data-testid="button-back-home"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-4xl font-bold text-purple-700 dark:text-purple-300">
              🖋️ Writer's Assistant
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Professional manuscript development with AI-powered assistance
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => setLocation(feature.path)}
              data-testid={`feature-card-${index}`}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-800 dark:to-blue-800 rounded-full flex items-center justify-center mr-4">
                  <feature.icon className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{feature.description}</p>
              <div className="flex items-center text-purple-600 dark:text-purple-400 font-medium">
                Get Started <span className="ml-2">→</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t p-4">
          <div className="container mx-auto flex justify-center">
            <button
              onClick={() => setLocation('/writers-assistant/manuscript')}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium px-6 py-2 rounded-lg"
              data-testid="button-start-writing-bottom"
            >
              <BookOpen className="w-4 h-4 mr-2 inline" />
              Start Writing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WritersAssistant() {
  return (
    <Switch>
      <Route path="/writers-assistant" component={WritersAssistantLanding} />
      <Route path="/writers-assistant/manuscript" component={ManuscriptEditor} />
      <Route path="/writers-assistant/characters" component={CharacterDevelopment} />
      <Route path="/writers-assistant/content" component={ContentStudio} />
      <Route path="/writers-assistant/sidebyside" component={SideBySide} />
      <Route component={WritersAssistantLanding} />
    </Switch>
  );
}