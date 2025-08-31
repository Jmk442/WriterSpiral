import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Heart, 
  ArrowRight,
  Sparkles,
  Shield,
  Calendar,
  Users,
  Mic,
  Volume2,
  Focus,
  Accessibility,
  FileText,
  Radio,
  Video,
  Brain,
  Map
} from "lucide-react";

export default function LandingPage() {
  const [adminCode, setAdminCode] = useState("");
  const [showAdmin, setShowAdmin] = useState(false);

  const handleAdminAccess = () => {
    if (adminCode === "spiral-admin-2025") {
      setShowAdmin(true);
    }
  };

  const journalFeatures = [
    {
      icon: Heart,
      title: "Trauma-Aware Design",
      description: "Gentle interface designed for healing and self-reflection",
      color: "text-pink-500"
    },
    {
      icon: Calendar,
      title: "Daily Journaling",
      description: "Simple, accessible daily writing with mood tracking",
      color: "text-blue-500"
    },
    {
      icon: BookOpen,
      title: "Memoir Export",
      description: "Transform your journal entries into a chronological memoir",
      color: "text-purple-500"
    },
    {
      icon: Accessibility,
      title: "Accessibility First",
      description: "Full accessibility support with focus modes and voice commands",
      color: "text-green-500"
    }
  ];

  const authorFeatures = [
    {
      icon: FileText,
      title: "Manuscript Management",
      description: "Import, organize, and edit full manuscripts with chapter splitting",
      color: "text-blue-500"
    },
    {
      icon: Brain,
      title: "AI-Powered Editing",
      description: "Side-by-side editing with intelligent rewriting suggestions",
      color: "text-purple-500"
    },
    {
      icon: Radio,
      title: "Podcast Studio",
      description: "Generate AI-hosted podcast conversations from your chapters",
      color: "text-red-500"
    },
    {
      icon: Video,
      title: "Content Creation",
      description: "Create YouTube scripts, blog posts, and social media content",
      color: "text-orange-500"
    },
    {
      icon: Users,
      title: "Story Development",
      description: "Character profiles, timeline management, and plot development tools",
      color: "text-green-500"
    },
    {
      icon: Map,
      title: "Professional Mind Maps",
      description: "Visualize story elements and relationships",
      color: "text-indigo-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="p-6 border-b bg-white/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Sparkles className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Spiral Platform
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <Button
              onClick={() => setShowAdmin(!showAdmin)}
              variant="outline"
              className="text-sm"
              data-testid="button-admin-toggle"
            >
              <Shield size={16} />
              Admin
            </Button>
          </div>
        </div>
      </header>

      {/* Admin Panel */}
      {showAdmin && (
        <div className="p-6 bg-gray-900 text-white">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4">
              <Input
                type="password"
                placeholder="Enter admin code..."
                value={adminCode}
                onChange={(e) => setAdminCode(e.target.value)}
                className="max-w-xs bg-gray-800 border-gray-700"
                data-testid="input-admin-code"
              />
              <Button
                onClick={handleAdminAccess}
                className="bg-red-600 hover:bg-red-700"
                data-testid="button-admin-access"
              >
                Access Admin Panel
              </Button>
              {adminCode === "spiral-admin-2025" && (
                <Badge className="bg-green-600">Access Granted</Badge>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Two Powerful Writing Apps
            <br />
            <span className="relative">
              One Shared Vision
              <Sparkles className="absolute -top-2 -right-8 text-yellow-500" size={32} />
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Choose the writing experience that fits your needs. Both apps share the same accessibility-first design and gentle approach to storytelling.
          </p>

          {/* Two App Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Spiral Journal */}
            <Card className="p-8 bg-gradient-to-br from-blue-50 to-indigo-100 border-2 border-blue-200 hover:shadow-xl transition-all">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Heart className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Spiral Journal</h3>
                <p className="text-gray-600">Trauma-aware daily journaling with memoir export</p>
              </div>
              
              <div className="space-y-3 mb-6">
                {journalFeatures.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="flex items-center gap-3 text-left">
                      <Icon className={feature.color} size={20} />
                      <div>
                        <div className="font-medium text-sm">{feature.title}</div>
                        <div className="text-xs text-gray-600">{feature.description}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <Link href="/app">
                <Button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium" data-testid="button-start-journaling">
                  Start Journaling
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </Link>
            </Card>

            {/* Author Companion */}
            <Card className="p-8 bg-gradient-to-br from-purple-50 to-pink-100 border-2 border-purple-200 hover:shadow-xl transition-all">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Author Companion</h3>
                <p className="text-gray-600">Professional manuscript development with AI assistance</p>
              </div>
              
              <div className="space-y-3 mb-6">
                {authorFeatures.slice(0, 4).map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="flex items-center gap-3 text-left">
                      <Icon className={feature.color} size={20} />
                      <div>
                        <div className="font-medium text-sm">{feature.title}</div>
                        <div className="text-xs text-gray-600">{feature.description}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <Button 
                onClick={() => {
                  const authorWindow = window.open('http://localhost:3001', '_blank');
                  if (!authorWindow || authorWindow.closed) {
                    alert('Author Companion is not running yet. Please start it by running:\n\ncd apps/author-companion\nnpm run dev\n\nThen try this button again.');
                  }
                }}
                className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-medium" 
                data-testid="button-start-writing"
              >
                Open Author Companion
                <ArrowRight size={16} className="ml-2" />
              </Button>
              <p className="text-xs text-gray-600 text-center mt-2">
                Start Author Companion separately: <code className="bg-gray-100 px-1 rounded text-xs">cd apps/author-companion && npm run dev</code>
              </p>
            </Card>
          </div>

          <div className="text-center">
            <p className="text-gray-600 mb-4">Both apps share the same accessibility-first design</p>
            <div className="flex justify-center items-center gap-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Heart className="text-red-500" size={16} />
                Trauma-Aware
              </div>
              <div className="flex items-center gap-2">
                <Accessibility className="text-blue-500" size={16} />
                Fully Accessible
              </div>
              <div className="flex items-center gap-2">
                <Users className="text-green-500" size={16} />
                Neurodivergent-Friendly
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="py-20 px-6 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">
            Choose Your <span className="text-purple-600">Writing Journey</span>
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-semibold mb-4 text-blue-600">Perfect for Spiral Journal:</h4>
              <ul className="space-y-2 text-gray-700">
                <li>• Daily journaling and personal reflection</li>
                <li>• Processing trauma and healing journeys</li>
                <li>• Creating a chronological life memoir</li>
                <li>• Simple, gentle writing experience</li>
                <li>• Focus on emotional wellbeing</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-semibold mb-4 text-purple-600">Perfect for Author Companion:</h4>
              <ul className="space-y-2 text-gray-700">
                <li>• Professional manuscript development</li>
                <li>• Content creation for multiple platforms</li>
                <li>• Advanced AI editing and rewriting</li>
                <li>• Character and plot development tools</li>
                <li>• Professional export formats</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}