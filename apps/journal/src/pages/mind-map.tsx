import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Navigation } from "@/components/navigation";
import { Brain, Plus, X, Move, BookOpen, Users, Heart, Clock } from "lucide-react";

interface MindMapNode {
  id: string;
  text: string;
  x: number;
  y: number;
  type: 'main' | 'chapter' | 'character' | 'theme' | 'memory';
  connections: string[];
}

export default function MindMapPage() {
  const [nodes, setNodes] = useState<MindMapNode[]>([
    { id: '1', text: 'My Life Story', x: 400, y: 300, type: 'main', connections: [] }
  ]);
  const [newNodeText, setNewNodeText] = useState("");
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<string | null>(null);
  const [nodeType, setNodeType] = useState<MindMapNode['type']>('chapter');
  const svgRef = useRef<SVGSVGElement>(null);

  const nodeColors = {
    main: '#8b5cf6',
    chapter: '#3b82f6',
    character: '#10b981',
    theme: '#f59e0b',
    memory: '#ec4899'
  };

  const nodeIcons = {
    main: BookOpen,
    chapter: BookOpen,
    character: Users,
    theme: Heart,
    memory: Clock
  };

  const addNode = () => {
    if (!newNodeText.trim()) return;
    
    const newNode: MindMapNode = {
      id: Date.now().toString(),
      text: newNodeText,
      x: 300 + Math.random() * 400,
      y: 200 + Math.random() * 400,
      type: nodeType,
      connections: selectedNode ? [selectedNode] : []
    };

    if (selectedNode) {
      setNodes(prev => prev.map(node => 
        node.id === selectedNode 
          ? { ...node, connections: [...node.connections, newNode.id] }
          : node
      ));
    }

    setNodes(prev => [...prev, newNode]);
    setNewNodeText("");
  };

  const deleteNode = (nodeId: string) => {
    setNodes(prev => prev.filter(node => node.id !== nodeId)
      .map(node => ({
        ...node,
        connections: node.connections.filter(conn => conn !== nodeId)
      })));
    setSelectedNode(null);
  };

  const handleMouseDown = (nodeId: string, e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(nodeId);
    setSelectedNode(nodeId);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !svgRef.current) return;
    
    const rect = svgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setNodes(prev => prev.map(node => 
      node.id === isDragging ? { ...node, x, y } : node
    ));
  };

  const handleMouseUp = () => {
    setIsDragging(null);
  };

  const connectNodes = (fromId: string, toId: string) => {
    if (fromId === toId) return;
    
    setNodes(prev => prev.map(node => 
      node.id === fromId && !node.connections.includes(toId)
        ? { ...node, connections: [...node.connections, toId] }
        : node
    ));
  };

  const presetTemplates = [
    {
      name: "Life Chapters",
      nodes: [
        { id: '1', text: 'My Life Story', x: 400, y: 300, type: 'main' as const, connections: ['2', '3', '4', '5'] },
        { id: '2', text: 'Childhood', x: 200, y: 150, type: 'chapter' as const, connections: [] },
        { id: '3', text: 'Teenage Years', x: 600, y: 150, type: 'chapter' as const, connections: [] },
        { id: '4', text: 'Early Adulthood', x: 200, y: 450, type: 'chapter' as const, connections: [] },
        { id: '5', text: 'Present Day', x: 600, y: 450, type: 'chapter' as const, connections: [] }
      ]
    },
    {
      name: "Character Web",
      nodes: [
        { id: '1', text: 'My Life Story', x: 400, y: 300, type: 'main' as const, connections: ['2', '3', '4', '5'] },
        { id: '2', text: 'Family', x: 300, y: 150, type: 'character' as const, connections: [] },
        { id: '3', text: 'Friends', x: 500, y: 150, type: 'character' as const, connections: [] },
        { id: '4', text: 'Mentors', x: 300, y: 450, type: 'character' as const, connections: [] },
        { id: '5', text: 'Colleagues', x: 500, y: 450, type: 'character' as const, connections: [] }
      ]
    },
    {
      name: "Themes & Values",
      nodes: [
        { id: '1', text: 'My Core Values', x: 400, y: 300, type: 'main' as const, connections: ['2', '3', '4', '5'] },
        { id: '2', text: 'Love & Family', x: 250, y: 200, type: 'theme' as const, connections: [] },
        { id: '3', text: 'Growth & Learning', x: 550, y: 200, type: 'theme' as const, connections: [] },
        { id: '4', text: 'Resilience', x: 250, y: 400, type: 'theme' as const, connections: [] },
        { id: '5', text: 'Purpose', x: 550, y: 400, type: 'theme' as const, connections: [] }
      ]
    }
  ];

  const loadTemplate = (template: typeof presetTemplates[0]) => {
    setNodes(template.nodes);
    setSelectedNode(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <div className="spiral-header">
        <h1>Mind Map</h1>
        <p>Visualize your story structure and connections</p>
      </div>
      
      <div className="p-10">
        <Navigation />
        
        {/* Instructions and Examples */}
        <Card className="mb-6 bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="text-blue-600" />
              How to Use Your Mind Map
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">When to Use the Mind Map:</h4>
                <ul className="text-sm space-y-1 text-blue-700">
                  <li>• <strong>Before writing:</strong> Plan your memoir structure and identify key themes</li>
                  <li>• <strong>During writing:</strong> Track character relationships and story connections</li>
                  <li>• <strong>When stuck:</strong> Explore new directions and discover forgotten memories</li>
                  <li>• <strong>For organization:</strong> See how different life events connect to each other</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">How to Get Started:</h4>
                <ul className="text-sm space-y-1 text-blue-700">
                  <li>• <strong>Choose a template:</strong> Start with "Life Chapters" or "Character Web"</li>
                  <li>• <strong>Add your own nodes:</strong> Click a node type and enter your text</li>
                  <li>• <strong>Drag to arrange:</strong> Click and drag nodes to organize your layout</li>
                  <li>• <strong>Connect ideas:</strong> New nodes automatically connect to selected ones</li>
                </ul>
              </div>
            </div>
            
            <div className="bg-white p-4 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-blue-800 mb-2">Node Types & Examples:</h4>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                  <div>
                    <div className="font-medium">Chapter</div>
                    <div className="text-gray-600">"College Years"</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-green-500"></div>
                  <div>
                    <div className="font-medium">Character</div>
                    <div className="text-gray-600">"Mom", "Best Friend"</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-amber-500"></div>
                  <div>
                    <div className="font-medium">Theme</div>
                    <div className="text-gray-600">"Resilience", "Love"</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-pink-500"></div>
                  <div>
                    <div className="font-medium">Memory</div>
                    <div className="text-gray-600">"First Day of School"</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-purple-500"></div>
                  <div>
                    <div className="font-medium">Main</div>
                    <div className="text-gray-600">Central story hub</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Controls */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="text-blue-500" />
                  Add Node
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="node-text">Node Text</Label>
                  <Input
                    id="node-text"
                    value={newNodeText}
                    onChange={(e) => setNewNodeText(e.target.value)}
                    placeholder="Enter node text..."
                    data-testid="input-node-text"
                  />
                </div>
                
                <div>
                  <Label>Node Type</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {Object.entries(nodeColors).filter(([type]) => type !== 'main').map(([type, color]) => {
                      const Icon = nodeIcons[type as keyof typeof nodeIcons];
                      return (
                        <Button
                          key={type}
                          onClick={() => setNodeType(type as MindMapNode['type'])}
                          className={`text-xs h-8 text-white border-0`}
                          style={{
                            backgroundColor: nodeType === type ? color : '#e5e7eb',
                            color: nodeType === type ? 'white' : '#374151'
                          }}
                          data-testid={`button-type-${type}`}
                        >
                          <Icon size={12} className="mr-1" />
                          {type}
                        </Button>
                      );
                    })}
                  </div>
                </div>
                
                <Button
                  onClick={addNode}
                  className="w-full spiral-btn spiral-btn-primary"
                  disabled={!newNodeText.trim()}
                  data-testid="button-add-node"
                >
                  Add Node
                </Button>
                
                {selectedNode && (
                  <Button
                    onClick={() => deleteNode(selectedNode)}
                    className="w-full spiral-btn spiral-btn-danger"
                    data-testid="button-delete-node"
                  >
                    <X size={16} />
                    Delete Selected
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Templates */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="text-purple-500" />
                  Templates
                </CardTitle>
                <p className="text-sm text-gray-600 mt-1">Quick start options for different memoir approaches</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-3">
                  <div className="border border-gray-200 rounded-lg p-3">
                    <Button
                      onClick={() => loadTemplate(presetTemplates[0])}
                      className="w-full spiral-btn spiral-btn-secondary text-sm mb-2"
                      data-testid="button-template-life-chapters"
                    >
                      📖 Life Chapters
                    </Button>
                    <p className="text-xs text-gray-600">Perfect for chronological memoirs. Organize your life into major periods and explore how they connect.</p>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-3">
                    <Button
                      onClick={() => loadTemplate(presetTemplates[1])}
                      className="w-full spiral-btn spiral-btn-secondary text-sm mb-2"
                      data-testid="button-template-character-web"
                    >
                      👥 Character Web
                    </Button>
                    <p className="text-xs text-gray-600">Focus on relationships. Map the important people in your story and their influence on your journey.</p>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-3">
                    <Button
                      onClick={() => loadTemplate(presetTemplates[2])}
                      className="w-full spiral-btn spiral-btn-secondary text-sm mb-2"
                      data-testid="button-template-themes-values"
                    >
                      💝 Themes & Values
                    </Button>
                    <p className="text-xs text-gray-600">Explore deeper meanings. Connect life events through the themes and values that matter most to you.</p>
                  </div>
                </div>
                
                <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
                  <strong>💡 Tip:</strong> Start with a template, then customize by adding your own nodes and connections!
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Mind Map Canvas */}
          <div className="lg:col-span-3">
            <Card className="h-[600px] relative">
              <CardContent className="p-0 h-full">
                {nodes.length === 0 && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-50 bg-opacity-90 z-10">
                    <div className="text-center p-8 bg-white rounded-lg shadow-sm border border-gray-200 max-w-md">
                      <div className="text-4xl mb-4">🧠</div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">Your Mind Map Awaits!</h3>
                      <p className="text-sm text-gray-600 mb-4">
                        Start by choosing a template or create your first node to begin mapping your story connections.
                      </p>
                      <div className="text-xs text-gray-500">
                        👈 Try a template to get started quickly
                      </div>
                    </div>
                  </div>
                )}
                <svg
                  ref={svgRef}
                  className="w-full h-full cursor-grab"
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                >
                  {/* Connections */}
                  {nodes.map(node => 
                    node.connections.map(connectionId => {
                      const targetNode = nodes.find(n => n.id === connectionId);
                      if (!targetNode) return null;
                      
                      return (
                        <line
                          key={`${node.id}-${connectionId}`}
                          x1={node.x}
                          y1={node.y}
                          x2={targetNode.x}
                          y2={targetNode.y}
                          stroke="#cbd5e1"
                          strokeWidth="2"
                          strokeDasharray={node.type === 'main' ? "0" : "5,5"}
                        />
                      );
                    })
                  )}
                  
                  {/* Nodes */}
                  {nodes.map(node => {
                    const Icon = nodeIcons[node.type];
                    const radius = node.type === 'main' ? 50 : 35;
                    return (
                      <g key={node.id}>
                        {/* White background circle for better text readability */}
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={radius + 2}
                          fill="white"
                          stroke="#e2e8f0"
                          strokeWidth="2"
                        />
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={radius}
                          fill={nodeColors[node.type]}
                          className="cursor-pointer transition-all"
                          stroke={selectedNode === node.id ? "#000" : "transparent"}
                          strokeWidth="3"
                          onMouseDown={(e) => handleMouseDown(node.id, e)}
                          data-testid={`node-${node.id}`}
                        />
                        {/* Main text */}
                        <text
                          x={node.x}
                          y={node.y - 2}
                          textAnchor="middle"
                          className="text-white font-bold pointer-events-none select-none"
                          fontSize={node.type === 'main' ? "13" : "11"}
                          fill="white"
                          stroke="rgba(0,0,0,0.3)"
                          strokeWidth="0.5"
                        >
                          {node.text.length > 12 ? node.text.substring(0, 12) + '...' : node.text}
                        </text>
                        {/* Type label below the circle */}
                        <text
                          x={node.x}
                          y={node.y + radius + 15}
                          textAnchor="middle"
                          className="pointer-events-none select-none"
                          fontSize="10"
                          fill="#475569"
                          fontWeight="500"
                        >
                          {node.type}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </CardContent>
            </Card>
            
            <div className="mt-4 text-sm text-gray-600">
              <p><strong>Instructions:</strong></p>
              <ul className="list-disc list-inside space-y-1">
                <li>Click and drag nodes to reposition them</li>
                <li>Select a node first, then add new nodes to connect them</li>
                <li>Use different node types to organize your story elements</li>
                <li>Try the preset templates to get started quickly</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}