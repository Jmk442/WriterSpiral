import React from 'react';
import { useLocation } from 'wouter';
import { BookOpen, Users, Mic, Split, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: BookOpen,
      title: 'Manuscript Development',
      description: 'Professional manuscript editing with AI-powered suggestions and rewriting assistance',
      path: '/manuscript'
    },
    {
      icon: Users,
      title: 'Character Development',
      description: 'Create and manage detailed character profiles, relationships, and story arcs',
      path: '/characters'
    },
    {
      icon: Split,
      title: 'Side-by-Side Editing',
      description: 'Compare original text with AI suggestions in a professional editing interface',
      path: '/sidebyside'
    },
    {
      icon: Mic,
      title: 'Content Studio',
      description: 'Transform your manuscript into podcast scripts and YouTube video outlines',
      path: '/content'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
              <span className="text-2xl text-white">🖋️</span>
            </div>
          </div>
          <h1 className="text-5xl font-bold text-purple-700 mb-4">
            Writer's Assistant
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Professional manuscript development with AI-powered assistance. 
            Build your story, develop characters, and create engaging content.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => setLocation(feature.path)}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center mr-4">
                  <feature.icon className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
              </div>
              <p className="text-gray-600 mb-4">{feature.description}</p>
              <div className="flex items-center text-purple-600 font-medium">
                Get Started <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-purple-700 mb-4">
              Ready to Write Your Story?
            </h2>
            <p className="text-gray-600 mb-6">
              Start with manuscript development and let our AI assist you in crafting compelling narratives, 
              developing rich characters, and creating engaging content across multiple formats.
            </p>
            <button
              onClick={() => setLocation('/manuscript')}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium px-8 py-3 rounded-lg transition-colors"
              data-testid="button-start-writing"
            >
              <BookOpen className="w-5 h-5 mr-2 inline" />
              Start Writing
            </button>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4">
          <div className="container mx-auto flex justify-center">
            <button
              onClick={() => setLocation('/manuscript')}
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