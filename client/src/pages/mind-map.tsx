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
              </CardHeader>
              <CardContent className="space-y-2">
                {presetTemplates.map((template, index) => (
                  <Button
                    key={index}
                    onClick={() => loadTemplate(template)}
                    className="w-full spiral-btn spiral-btn-secondary text-sm"
                    data-testid={`button-template-${template.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {template.name}
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Mind Map Canvas */}
          <div className="lg:col-span-3">
            <Card className="h-[600px]">
              <CardContent className="p-0 h-full">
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