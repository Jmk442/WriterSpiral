import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, BookOpen, Download, Shield, Smile, Calendar } from 'lucide-react';
import { useLocation } from 'wouter';

export default function LandingPage() {
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: Heart,
      title: 'Trauma-Aware Design',
      description: 'Gentle interface designed for healing and self-reflection'
    },
    {
      icon: Calendar,
      title: 'Daily Journaling',
      description: 'Simple, accessible daily writing with mood tracking'
    },
    {
      icon: BookOpen,
      title: 'Memoir Export',
      description: 'Transform your journal entries into a chronological memoir'
    },
    {
      icon: Shield,
      title: 'Accessibility First',
      description: 'Full accessibility support with focus modes and voice commands'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900 dark:to-blue-900">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center items-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
              <span className="text-2xl text-white">🌀</span>
            </div>
          </div>
          <h1 className="text-5xl font-bold text-purple-700 dark:text-purple-300 mb-4">
            Spiral Journal
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Trauma-aware daily journaling with memoir export capabilities. 
            Designed for personal reflection, healing, and wellbeing.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-800 dark:to-blue-800 rounded-full flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mb-16">
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900 dark:to-blue-900 border-none">
            <CardContent className="pt-8">
              <h2 className="text-3xl font-bold text-purple-700 dark:text-purple-300 mb-4">
                Ready to Begin Your Journey?
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Start your daily journaling practice today. Your thoughts, feelings, and experiences 
                matter. We provide a safe, accessible space for your story.
              </p>
              <Button
                onClick={() => setLocation('/app')}
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium px-8 py-3"
                data-testid="button-start-journaling"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Start Journaling
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t p-4">
          <div className="container mx-auto flex justify-center">
            <Button
              onClick={() => setLocation('/app')}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium"
              data-testid="button-start-journaling-bottom"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Start Journaling
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}