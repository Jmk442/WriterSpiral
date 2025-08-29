import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Palette, Eye, Contrast, Sun } from "lucide-react";

// Predefined theme configurations
export const themePresets = {
  // Default mauve theme
  mauve: {
    name: "Mauve Dreams",
    description: "Soft purple-pink tones",
    background: "linear-gradient(135deg, hsl(280, 65%, 60%) 0%, hsl(290, 60%, 58%) 50%, hsl(300, 55%, 55%) 100%)",
    header: "linear-gradient(135deg, hsl(280, 65%, 60%) 0%, hsl(300, 55%, 55%) 100%)",
    primary: "linear-gradient(135deg, hsl(280, 65%, 70%) 0%, hsl(300, 55%, 65%) 100%)",
    secondary: "linear-gradient(135deg, hsl(330, 85%, 70%) 0%, hsl(346, 80%, 60%) 100%)",
    accessibility: "standard"
  },
  
  // Purple theme
  purple: {
    name: "Purple Focus",
    description: "Rich purple tones",
    background: "linear-gradient(135deg, hsl(260, 70%, 55%) 0%, hsl(270, 65%, 52%) 50%, hsl(280, 60%, 50%) 100%)",
    header: "linear-gradient(135deg, hsl(260, 70%, 55%) 0%, hsl(280, 60%, 50%) 100%)",
    primary: "linear-gradient(135deg, hsl(260, 70%, 65%) 0%, hsl(280, 60%, 60%) 100%)",
    secondary: "linear-gradient(135deg, hsl(290, 85%, 65%) 0%, hsl(310, 80%, 55%) 100%)",
    accessibility: "standard"
  }
};

interface ThemeCustomizerProps {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: string;
  onThemeChange: (themeKey: string) => void;
}

export function ThemeCustomizer({ isOpen, onClose, currentTheme, onThemeChange }: ThemeCustomizerProps) {
  if (!isOpen) return null;

  const handleThemeSelect = (themeKey: string) => {
    onThemeChange(themeKey);
    // Save to localStorage
    localStorage.setItem('spiral-theme', themeKey);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-6 h-6" />
              Visual Customization
            </CardTitle>
            <Button onClick={onClose} variant="outline" size="sm" className="text-white border-white hover:bg-white hover:text-purple-500">
              ✕
            </Button>
          </div>
          <p className="text-sm opacity-90">Choose a color theme that works best for you</p>
        </CardHeader>
        
        <CardContent className="p-6 overflow-y-auto max-h-[70vh]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(themePresets).map(([key, theme]) => (
              <div
                key={key}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  currentTheme === key 
                    ? 'border-purple-500 ring-2 ring-purple-200' 
                    : 'border-gray-200 hover:border-purple-300'
                }`}
                onClick={() => handleThemeSelect(key)}
                data-testid={`theme-${key}`}
              >
                {/* Theme Preview */}
                <div className="mb-3 h-24 rounded-lg overflow-hidden relative">
                  <div 
                    className="w-full h-full"
                    style={{ background: theme.background }}
                  >
                    <div 
                      className="w-full h-8 flex items-center justify-center text-white text-xs font-medium"
                      style={{ background: theme.header }}
                    >
                      {theme.name}
                    </div>
                    <div className="p-2 bg-white bg-opacity-90 h-16 flex items-center">
                      <div 
                        className="w-12 h-4 rounded mr-2"
                        style={{ background: theme.primary }}
                      />
                      <div 
                        className="w-8 h-4 rounded"
                        style={{ background: theme.secondary }}
                      />
                    </div>
                  </div>
                </div>
                
                {/* Theme Info */}
                <div className="space-y-2">
                  <h3 className="font-semibold text-sm">
                    {theme.name}
                  </h3>
                  <p className="text-xs text-gray-600">{theme.description}</p>
                </div>
                
                {currentTheme === key && (
                  <div className="mt-2 text-center">
                    <span className="inline-flex items-center px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                      ✓ Active
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
          
        </CardContent>
      </Card>
    </div>
  );
}

// Hook to manage theme state
export function useTheme() {
  const [currentTheme, setCurrentTheme] = useState<string>('mauve');

  useEffect(() => {
    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem('spiral-theme');
    if (savedTheme && themePresets[savedTheme as keyof typeof themePresets]) {
      setCurrentTheme(savedTheme);
      applyTheme(savedTheme);
    }
  }, []);

  const applyTheme = (themeKey: string) => {
    const theme = themePresets[themeKey as keyof typeof themePresets];
    if (!theme) return;

    // Update CSS custom properties
    const root = document.documentElement;
    root.style.setProperty('--spiral-bg-main', theme.background);
    root.style.setProperty('--spiral-gradient-header', theme.header);
    root.style.setProperty('--spiral-gradient-primary', theme.primary);
    root.style.setProperty('--spiral-gradient-secondary', theme.secondary);

    // Add theme class to body for specific theme overrides
    const body = document.body;
    // Remove all existing theme classes
    body.classList.remove('theme-mauve', 'theme-purple');
    // Add current theme class
    body.classList.add(`theme-${themeKey}`);

    // Update body background
    const bodyBefore = document.querySelector('body');
    if (bodyBefore) {
      const style = document.createElement('style');
      style.innerHTML = `
        body::before {
          background: ${theme.background} !important;
        }
      `;
      // Remove existing theme style
      const existingStyle = document.querySelector('#theme-style');
      if (existingStyle) existingStyle.remove();
      style.id = 'theme-style';
      document.head.appendChild(style);
    }
  };

  const changeTheme = (themeKey: string) => {
    setCurrentTheme(themeKey);
    applyTheme(themeKey);
  };

  return { currentTheme, changeTheme, applyTheme };
}