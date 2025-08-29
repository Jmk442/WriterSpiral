import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Brain, 
  Mic, 
  Volume2, 
  Focus, 
  Users, 
  Shield,
  ArrowRight,
  Sparkles,
  Heart,
  Accessibility
} from "lucide-react";

export default function LandingPage() {
  const [adminCode, setAdminCode] = useState("");
  const [showAdmin, setShowAdmin] = useState(false);

  const handleAdminAccess = () => {
    if (adminCode === "spiral-admin-2025") {
      setShowAdmin(true);
    }
  };

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Writing Assistant",
      description: "Get intelligent suggestions for flow, clarity, and story development",
      color: "text-purple-500"
    },
    {
      icon: BookOpen,
      title: "Chapter Templates & Structure",
      description: "Pre-built memoir templates and story structure guidance",
      color: "text-indigo-500"
    },
    {
      icon: Mic,
      title: "Voice Commands & Dictation",
      description: "Write hands-free with voice commands and speech-to-text",
      color: "text-green-500"
    },
    {
      icon: Volume2,
      title: "Audio Feedback & Read-Aloud",
      description: "Text-to-speech for reviewing your work",
      color: "text-orange-500"
    },
    {
      icon: Focus,
      title: "Focus Mode",
      description: "Distraction-free writing environment",
      color: "text-blue-500"
    },
    {
      icon: Accessibility,
      title: "Adaptive Interface",
      description: "Customizable interface that adapts to your preferences",
      color: "text-pink-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="p-6 border-b bg-white/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
              <BookOpen className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Spiral Author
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
            <Link href="/app">
              <Button className="spiral-btn spiral-btn-primary" data-testid="button-start-writing">
                Start Writing
                <ArrowRight size={16} />
              </Button>
            </Link>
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
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Craft Your Story with
            <br />
            <span className="relative">
              AI-Powered Assistance
              <Sparkles className="absolute -top-2 -right-8 text-yellow-500" size={32} />
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            The complete memoir writing platform designed for everyone. 
            Get AI assistance, focus modes, voice commands, and adaptive features all in one place.
          </p>

          <div className="flex justify-center gap-4 mb-12">
            <Link href="/app">
              <Button size="lg" className="spiral-btn spiral-btn-primary text-lg px-8 py-4" data-testid="button-get-started">
                Get Started Free
                <ArrowRight size={20} />
              </Button>
            </Link>
            <Link href="/app?demo=true">
              <Button size="lg" className="spiral-btn spiral-btn-outline text-lg px-8 py-4" data-testid="button-try-demo">
                Try Demo
              </Button>
            </Link>
          </div>

          <div className="flex justify-center items-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Heart className="text-red-500" size={16} />
              Writer Friendly
            </div>
            <div className="flex items-center gap-2">
              <Users className="text-blue-500" size={16} />
              500+ Writers
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="text-green-500" size={16} />
              10,000+ Stories
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">
            Features Designed for <span className="text-purple-600">Every Writer</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow border-0 bg-white/80 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-lg bg-gray-50`}>
                        <Icon className={feature.color} size={24} />
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Adaptive Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-2xl p-12">
            <Accessibility size={48} className="mx-auto mb-6" />
            <h3 className="text-3xl font-bold mb-4">Adaptive Writing Experience</h3>
            <p className="text-xl mb-8 opacity-90">
              Spiral Author adapts to your unique writing style and preferences,
              with optional features that enhance your creative process.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <Focus size={32} className="mx-auto mb-3" />
                <h4 className="font-semibold mb-2">Focus Mode</h4>
                <p className="text-sm opacity-80">Distraction-free environment</p>
              </div>
              <div>
                <Mic size={32} className="mx-auto mb-3" />
                <h4 className="font-semibold mb-2">Voice Controls</h4>
                <p className="text-sm opacity-80">Hands-free writing</p>
              </div>
              <div>
                <Volume2 size={32} className="mx-auto mb-3" />
                <h4 className="font-semibold mb-2">Audio Feedback</h4>
                <p className="text-sm opacity-80">Text-to-speech support</p>
              </div>
            </div>
            <div className="mt-8">
              <p className="text-sm opacity-75">
                <Button 
                  className="spiral-btn spiral-btn-ghost text-white text-sm bg-white/20 hover:bg-white/30 border border-white/30"
                  data-testid="button-accessibility-options"
                >
                  <Accessibility size={16} className="mr-2" />
                  View Accessibility Options
                </Button>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Ready to Start Your Story?</h3>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of writers who are crafting their memoirs with AI assistance and adaptive features.
          </p>
          <Link href="/app">
            <Button size="lg" className="spiral-btn spiral-btn-primary text-lg px-12 py-4" data-testid="button-start-journey">
              Start Your Writing Journey
              <ArrowRight size={20} />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg flex items-center justify-center">
              <BookOpen className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold">Spiral Author</span>
          </div>
          <p className="text-gray-400">
            Empowering every writer to tell their story, their way.
          </p>
        </div>
      </footer>
    </div>
  );
}