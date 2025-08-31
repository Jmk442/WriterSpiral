import React, { useState } from 'react';
import { Route, Switch, Link } from 'wouter';
import { Manuscript } from './pages/Manuscript';
import { SideBySide } from './pages/SideBySide';
import { Tools } from './pages/Tools';
import { Settings } from './pages/Settings';
import { PodcastStudio } from './pages/PodcastStudio';
import { Suggestions } from './pages/Suggestions';
import { StoryDevelopment } from './pages/StoryDevelopment';
import { MindMap } from './pages/MindMap';
import { ContentStudio } from './pages/ContentStudio';
import { AccessibilityPanel, AccessibilitySettings } from '@spiral/ui';
// import { brand } from '@spiral/shared';
import { BookOpen, FileText, Wrench, Settings as SettingsIcon, Accessibility, Radio, Brain, Users, Map, Video } from 'lucide-react';

function App() {
  const [accessibilityOpen, setAccessibilityOpen] = useState(false);
  const [accessibilitySettings, setAccessibilitySettings] = useState<AccessibilitySettings>({
    focusMode: false,
    voiceCommands: false,
    textToSpeech: false,
    readingSpeed: 150,
    fontSize: 16,
    lineHeight: 1.5,
    contrast: "normal",
    colorTheme: "default",
    reducedMotion: false,
    autoSave: false,
    wordGoals: false,
    breakReminders: false,
    aiLevel: "medium",
    narrativeStyle: "balanced",
    visualStyle: "clear",
    taskFlow: "step-by-step",
    targetAudience: "family",
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <BookOpen className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">Author Companion</span>
              </div>
              
              <div className="flex space-x-4">
                <Link href="/">
                  <a className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md">
                    <FileText size={16} />
                    <span>Manuscript</span>
                  </a>
                </Link>
                <Link href="/side-by-side">
                  <a className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md">
                    <BookOpen size={16} />
                    <span>Side-by-Side Editor</span>
                  </a>
                </Link>
                <Link href="/tools">
                  <a className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md">
                    <Wrench size={16} />
                    <span>Pro Tools</span>
                  </a>
                </Link>
                <Link href="/podcast">
                  <a className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md">
                    <Radio size={16} />
                    <span>Podcast Studio</span>
                  </a>
                </Link>
                <Link href="/suggestions">
                  <a className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md">
                    <Brain size={16} />
                    <span>AI Analysis</span>
                  </a>
                </Link>
                <Link href="/story">
                  <a className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md">
                    <Users size={16} />
                    <span>Story Dev</span>
                  </a>
                </Link>
                <Link href="/mindmap">
                  <a className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md">
                    <Map size={16} />
                    <span>Mind Map</span>
                  </a>
                </Link>
                <Link href="/content">
                  <a className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md">
                    <Video size={16} />
                    <span>Content Studio</span>
                  </a>
                </Link>
                <Link href="/settings">
                  <a className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md">
                    <SettingsIcon size={16} />
                    <span>Settings</span>
                  </a>
                </Link>
              </div>
            </div>
            
            <div className="flex items-center">
              <button
                onClick={() => setAccessibilityOpen(true)}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md"
                title="Accessibility Settings"
              >
                <Accessibility size={20} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <Switch>
          <Route path="/" component={Manuscript} />
          <Route path="/side-by-side" component={SideBySide} />
          <Route path="/tools" component={Tools} />
          <Route path="/podcast" component={PodcastStudio} />
          <Route path="/suggestions" component={Suggestions} />
          <Route path="/story" component={StoryDevelopment} />
          <Route path="/mindmap" component={MindMap} />
          <Route path="/content" component={ContentStudio} />
          <Route path="/settings" component={Settings} />
        </Switch>
      </main>

      {/* Accessibility Panel */}
      <AccessibilityPanel
        isOpen={accessibilityOpen}
        onClose={() => setAccessibilityOpen(false)}
        onSettingsChange={setAccessibilitySettings}
      />
    </div>
  );
}

export default App;