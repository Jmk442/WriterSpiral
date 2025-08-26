import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2, Play, Check, GripVertical } from "lucide-react";

interface Version {
  id: string;
  filename: string;
  title: string;
  content: string;
  createdAt: string;
}

interface Chapter {
  id: string;
  title: string;
  content: string;
  wordCount: number;
  status: string;
  orderIndex: number;
}

interface Usage {
  plan: string;
  monthlyUsage: {
    rewritesUsed: number;
    versionsSaved: number;
  };
  limits: {
    maxRewrites: number;
    maxVersions: number;
  };
}

export default function SpiralAuthor() {
  const [title, setTitle] = useState("");
  const [bookContent, setBookContent] = useState("");
  const [quill, setQuill] = useState<any>(null);
  const [currentRewrite, setCurrentRewrite] = useState<string>("");
  const [isComparing, setIsComparing] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Initialize Quill editor
  useEffect(() => {
    const initQuill = async () => {
      if (editorRef.current && !quill) {
        // Dynamically import Quill
        const QuillModule = await import("quill");
        const Quill = QuillModule.default;
        
        const quillInstance = new Quill(editorRef.current, {
          theme: "snow",
          placeholder: "Start writing your memoir here...",
          modules: {
            toolbar: [
              [{ header: [1, 2, 3, false] }],
              ["bold", "italic", "underline", "strike"],
              [{ list: "ordered" }, { list: "bullet" }],
              ["blockquote", "code-block"],
              ["link"],
              ["clean"],
            ],
          },
        });
        
        setQuill(quillInstance);
      }
    };
    
    initQuill();
  }, []);

  // Queries
  const { data: usage } = useQuery<Usage>({
    queryKey: ["/api/usage"],
  });

  const { data: versions = [] } = useQuery<Version[]>({
    queryKey: ["/api/versions"],
  });

  const { data: chapters = [] } = useQuery<Chapter[]>({
    queryKey: ["/api/chapters"],
  });

  // Mutations
  const saveVersionMutation = useMutation({
    mutationFn: async (data: { title: string; content: string }) => {
      const response = await apiRequest("POST", "/api/versions", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/versions"] });
      queryClient.invalidateQueries({ queryKey: ["/api/usage"] });
      setTitle("");
      if (quill) quill.setText("");
      toast({ title: "Success", description: "Version saved successfully!" });
    },
    onError: (error: any) => {
      toast({ 
        title: "Error", 
        description: error.message || "Failed to save version",
        variant: "destructive" 
      });
    },
  });

  const deleteVersionMutation = useMutation({
    mutationFn: async (versionId: string) => {
      await apiRequest("DELETE", `/api/versions/${versionId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/versions"] });
      toast({ title: "Success", description: "Version deleted successfully!" });
    },
    onError: () => {
      toast({ 
        title: "Error", 
        description: "Failed to delete version",
        variant: "destructive" 
      });
    },
  });

  const rewriteMutation = useMutation({
    mutationFn: async (data: { content: string; rewriteType: string }) => {
      const response = await apiRequest("POST", "/api/rewrite", data);
      return response.json();
    },
    onSuccess: (data) => {
      setCurrentRewrite(data.rewritten);
      showComparison(quill?.getText() || "", data.rewritten);
      queryClient.invalidateQueries({ queryKey: ["/api/usage"] });
      toast({ 
        title: "Success", 
        description: `Rewrite complete! ${data.originalLength} → ${data.rewrittenLength} characters` 
      });
    },
    onError: (error: any) => {
      toast({ 
        title: "Error", 
        description: error.message || "AI rewrite failed",
        variant: "destructive" 
      });
    },
  });

  const importBookMutation = useMutation({
    mutationFn: async (bookContent: string) => {
      const response = await apiRequest("POST", "/api/import-book", { bookContent });
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/chapters"] });
      setBookContent("");
      toast({ title: "Success", description: data.message });
    },
    onError: () => {
      toast({ 
        title: "Error", 
        description: "Failed to import book",
        variant: "destructive" 
      });
    },
  });

  const loadVersionMutation = useMutation({
    mutationFn: async (versionId: string) => {
      const response = await apiRequest("GET", `/api/versions/${versionId}`);
      return response.json();
    },
    onSuccess: (version: Version) => {
      setTitle(version.title);
      if (quill) quill.setText(version.content);
      toast({ title: "Success", description: `Loaded ${version.title}` });
    },
    onError: () => {
      toast({ 
        title: "Error", 
        description: "Failed to load version",
        variant: "destructive" 
      });
    },
  });

  const loadChapterMutation = useMutation({
    mutationFn: async (chapterId: string) => {
      const response = await apiRequest("GET", `/api/chapters/${chapterId}`);
      return response.json();
    },
    onSuccess: (chapter: Chapter) => {
      setTitle(chapter.title);
      if (quill) quill.setText(chapter.content);
      toast({ title: "Success", description: `Loaded ${chapter.title}` });
    },
    onError: () => {
      toast({ 
        title: "Error", 
        description: "Failed to load chapter",
        variant: "destructive" 
      });
    },
  });

  // Helper functions
  const handleSaveVersion = () => {
    const content = quill?.getText()?.trim();
    if (!title || !content) {
      toast({ 
        title: "Error", 
        description: "Please enter both a title and content before saving",
        variant: "destructive" 
      });
      return;
    }
    saveVersionMutation.mutate({ title, content });
  };

  const handleRewrite = (rewriteType: "accessibility" | "flow") => {
    const content = quill?.getText()?.trim();
    if (!content) {
      toast({ 
        title: "Error", 
        description: "Please enter some content before rewriting",
        variant: "destructive" 
      });
      return;
    }
    rewriteMutation.mutate({ content, rewriteType });
  };

  const handleDeleteVersion = (versionId: string, filename: string) => {
    if (confirm(`Are you sure you want to delete "${filename}"? This action cannot be undone.`)) {
      deleteVersionMutation.mutate(versionId);
    }
  };

  const showComparison = (original: string, rewritten: string) => {
    setIsComparing(true);
  };

  const acceptRewrite = () => {
    if (currentRewrite && quill) {
      quill.setText(currentRewrite);
      setIsComparing(false);
      toast({ title: "Success", description: "Rewritten content accepted!" });
    }
  };

  const rejectRewrite = () => {
    setIsComparing(false);
    toast({ title: "Info", description: "Original content kept." });
  };

  const handleExport = async () => {
    try {
      const response = await fetch("/api/export");
      const content = await response.text();
      
      const blob = new Blob([content], { type: "text/plain" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "spiral_author_export.txt";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      
      toast({ title: "Success", description: "All versions exported successfully!" });
    } catch (error) {
      toast({ 
        title: "Error", 
        description: "Failed to export versions",
        variant: "destructive" 
      });
    }
  };

  return (
    <div className="spiral-container">
      <div className="spiral-header">
        <h1>Spiral Author</h1>
        <p>Craft your story with AI-powered assistance</p>
      </div>
      
      <div className="p-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          {/* Subscription Status */}
          {usage && (
            <Card className="bg-gray-50 border-2">
              <CardContent className="pt-6">
                <div className="flex justify-between items-center">
                  <div>
                    <strong data-testid="text-plan-name">{usage.plan === "premium" ? "Premium Plan" : "Free Plan"}</strong>
                    <div className="text-sm text-gray-600 mt-1" data-testid="text-usage-limits">
                      {usage.monthlyUsage.rewritesUsed}/{usage.limits.maxRewrites} AI rewrites, {usage.monthlyUsage.versionsSaved}/{usage.limits.maxVersions} versions saved
                    </div>
                  </div>
                  <Button className="spiral-btn spiral-btn-success text-sm" data-testid="button-upgrade">
                    Upgrade
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Title Input */}
          <div className="space-y-2">
            <Label htmlFor="titleInput" className="font-medium text-gray-600 text-sm uppercase tracking-wide">
              Version Title
            </Label>
            <Input
              id="titleInput"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a descriptive title for this version"
              className="spiral-input"
              data-testid="input-title"
            />
          </div>

          {/* Editor */}
          <div className="space-y-2">
            <Label className="font-medium text-gray-600 text-sm uppercase tracking-wide">
              Content Editor
            </Label>
            <div ref={editorRef} className="spiral-editor" data-testid="editor-content" />
          </div>

          {/* Book Import */}
          <Card className="border-2">
            <CardContent className="pt-6">
              <h3 className="font-semibold text-gray-800 mb-4">Import Full Book</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="bookContentInput">
                    Paste your book content (chapters will be automatically separated)
                  </Label>
                  <Textarea
                    id="bookContentInput"
                    value={bookContent}
                    onChange={(e) => setBookContent(e.target.value)}
                    placeholder="Paste your full book content here. Chapters should start with 'Chapter' to be automatically separated..."
                    className="min-h-[150px] resize-vertical spiral-input"
                    data-testid="textarea-book-content"
                  />
                </div>
                <Button
                  onClick={() => importBookMutation.mutate(bookContent)}
                  disabled={importBookMutation.isPending || !bookContent.trim()}
                  className="spiral-btn spiral-btn-tertiary"
                  data-testid="button-import-book"
                >
                  {importBookMutation.isPending ? "Importing..." : "Import & Split Chapters"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={handleSaveVersion}
              disabled={saveVersionMutation.isPending}
              className="spiral-btn spiral-btn-primary"
              data-testid="button-save"
            >
              {saveVersionMutation.isPending ? "Saving..." : "Save Version"}
            </Button>
            <Button
              onClick={() => handleRewrite("accessibility")}
              disabled={rewriteMutation.isPending}
              className="spiral-btn spiral-btn-secondary"
              data-testid="button-rewrite-accessibility"
            >
              {rewriteMutation.isPending ? "Rewriting..." : "AI Rewrite (Accessibility)"}
            </Button>
            <Button
              onClick={() => handleRewrite("flow")}
              disabled={rewriteMutation.isPending}
              className="spiral-btn spiral-btn-tertiary"
              data-testid="button-improve-flow"
            >
              {rewriteMutation.isPending ? "Improving..." : "Improve Flow"}
            </Button>
            <Button
              onClick={handleExport}
              className="spiral-btn spiral-btn-success"
              data-testid="button-export"
            >
              Export All
            </Button>
          </div>

          {/* Split Screen Comparison */}
          {isComparing && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardContent className="pt-4">
                    <h4 className="font-medium text-center mb-4 pb-2 border-b">Original Content</h4>
                    <div className="max-h-96 overflow-y-auto whitespace-pre-wrap text-sm leading-relaxed" data-testid="text-original-content">
                      {quill?.getText() || ""}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-4">
                    <h4 className="font-medium text-center mb-4 pb-2 border-b">Rewritten Content</h4>
                    <div className="max-h-96 overflow-y-auto whitespace-pre-wrap text-sm leading-relaxed" data-testid="text-rewritten-content">
                      {currentRewrite}
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div className="flex justify-center gap-3">
                <Button
                  onClick={acceptRewrite}
                  className="spiral-btn spiral-btn-success"
                  data-testid="button-accept-rewrite"
                >
                  Accept Rewrite
                </Button>
                <Button
                  onClick={rejectRewrite}
                  className="spiral-btn spiral-btn-warning"
                  data-testid="button-reject-rewrite"
                >
                  Keep Original
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="spiral-sidebar">
          {/* Saved Versions */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-5">Saved Versions</h2>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {versions.length === 0 ? (
                <div className="text-center text-gray-500 italic py-8" data-testid="text-no-versions">
                  No versions saved yet
                </div>
              ) : (
                versions.map((version) => (
                  <div key={version.id} className="spiral-version-item" data-testid={`version-item-${version.id}`}>
                    <button
                      onClick={() => loadVersionMutation.mutate(version.id)}
                      className="flex-1 p-3 text-left text-sm text-gray-600 hover:text-blue-500 transition-colors"
                      data-testid={`button-load-version-${version.id}`}
                    >
                      {version.filename}
                    </button>
                    <button
                      onClick={() => handleDeleteVersion(version.id, version.filename)}
                      className="p-2 text-red-500 hover:bg-red-500 hover:text-white transition-all rounded m-1"
                      title="Delete version"
                      data-testid={`button-delete-version-${version.id}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Chapter Flow */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-5">Chapter Flow</h2>
            <div className="space-y-2">
              {chapters.length === 0 ? (
                <div className="text-center text-gray-500 italic py-8" data-testid="text-no-chapters">
                  No chapters yet. Import a book to get started.
                </div>
              ) : (
                chapters.map((chapter) => (
                  <div 
                    key={chapter.id} 
                    className={`spiral-chapter-item ${chapter.status}`}
                    data-testid={`chapter-item-${chapter.id}`}
                  >
                    <GripVertical size={16} className="text-gray-400" />
                    <div className="flex-1">
                      <div className="font-medium text-sm" data-testid={`text-chapter-title-${chapter.id}`}>
                        {chapter.title}
                      </div>
                      <div className="text-xs text-gray-600 flex gap-4">
                        <span data-testid={`text-chapter-words-${chapter.id}`}>{chapter.wordCount} words</span>
                        <span data-testid={`text-chapter-status-${chapter.id}`}>{chapter.status}</span>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => loadChapterMutation.mutate(chapter.id)}
                        className="px-2 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 transition-colors"
                        data-testid={`button-load-chapter-${chapter.id}`}
                      >
                        <Play size={12} />
                      </button>
                      <button
                        className="px-2 py-1 bg-green-500 text-white text-xs rounded hover:bg-green-600 transition-colors"
                        data-testid={`button-complete-chapter-${chapter.id}`}
                      >
                        <Check size={12} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
