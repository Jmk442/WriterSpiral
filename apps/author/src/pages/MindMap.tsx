import React, { useState, useRef } from 'react';
import { Card, Button } from '@spiral/ui';
import { 
  Brain, 
  Plus, 
  Trash2, 
  Users, 
  Heart, 
  MapPin, 
  Clock,
  BookOpen,
  Link as LinkIcon,
  Settings
} from 'lucide-react';

interface MindMapNode {
  id: string;
  text: string;
  x: number;
  y: number;
  type: 'main' | 'chapter' | 'character' | 'theme' | 'memory' | 'place';
  connections: string[];
}

export function MindMap() {
  const [nodes, setNodes] = useState<MindMapNode[]>([
    { id: '1', text: 'My Manuscript', x: 400, y: 300, type: 'main', connections: [] }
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
    memory: '#ec4899',
    place: '#06b6d4'
  };

  const nodeIcons = {
    main: BookOpen,
    chapter: BookOpen,
    character: Users,
    theme: Heart,
    memory: Clock,
    place: MapPin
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

  const loadTemplate = (templateType: string) => {
    let templateNodes: MindMapNode[] = [];
    
    switch (templateType) {
      case 'memoir':
        templateNodes = [
          { id: '1', text: 'My Life Story', x: 400, y: 200, type: 'main', connections: ['2', '3', '4'] },
          { id: '2', text: 'Childhood', x: 200, y: 300, type: 'chapter', connections: ['5', '6'] },
          { id: '3', text: 'Adulthood', x: 400, y: 350, type: 'chapter', connections: ['7', '8'] },
          { id: '4', text: 'Wisdom Years', x: 600, y: 300, type: 'chapter', connections: ['9'] },
          { id: '5', text: 'Family Home', x: 100, y: 400, type: 'place', connections: [] },
          { id: '6', text: 'First School', x: 300, y: 400, type: 'place', connections: [] },
          { id: '7', text: 'Career Growth', x: 350, y: 450, type: 'theme', connections: [] },
          { id: '8', text: 'Relationships', x: 450, y: 450, type: 'theme', connections: [] },
          { id: '9', text: 'Life Lessons', x: 600, y: 400, type: 'memory', connections: [] }
        ];
        break;
        
      case 'character':
        templateNodes = [
          { id: '1', text: 'Main Characters', x: 400, y: 200, type: 'main', connections: ['2', '3', '4'] },
          { id: '2', text: 'Protagonist', x: 200, y: 300, type: 'character', connections: ['5'] },
          { id: '3', text: 'Mentor Figure', x: 400, y: 350, type: 'character', connections: ['6'] },
          { id: '4', text: 'Supporting Cast', x: 600, y: 300, type: 'character', connections: [] },
          { id: '5', text: 'Character Growth', x: 150, y: 400, type: 'theme', connections: [] },
          { id: '6', text: 'Wisdom Shared', x: 400, y: 450, type: 'theme', connections: [] }
        ];
        break;
    }
    
    setNodes(templateNodes);
  };

  return (
    <div className="max-w-full mx-auto h-screen flex">
      {/* Left Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 p-6 overflow-y-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <Brain className="text-purple-600" size={28} />
          Professional Mind Map
        </h1>
        
        {/* Add Node */}
        <Card className="p-4 mb-6">
          <h3 className="font-semibold mb-3">Add New Element</h3>
          <div className="space-y-3">
            <input
              type="text"
              value={newNodeText}
              onChange={(e) => setNewNodeText(e.target.value)}
              placeholder="Enter element name..."
              className="w-full p-2 border border-gray-300 rounded-md text-sm"
            />
            
            <select
              value={nodeType}
              onChange={(e) => setNodeType(e.target.value as MindMapNode['type'])}
              className="w-full p-2 border border-gray-300 rounded-md text-sm"
            >
              <option value="chapter">Chapter</option>
              <option value="character">Character</option>
              <option value="theme">Theme</option>
              <option value="memory">Memory</option>
              <option value="place">Place</option>
            </select>
            
            <Button onClick={addNode} className="w-full" size="sm">
              <Plus size={14} className="mr-2" />
              Add Element
            </Button>
          </div>
        </Card>

        {/* Templates */}
        <Card className="p-4 mb-6">
          <h3 className="font-semibold mb-3">Quick Templates</h3>
          <div className="space-y-2">
            <Button 
              onClick={() => loadTemplate('memoir')} 
              variant="outline" 
              className="w-full" 
              size="sm"
            >
              Memoir Structure
            </Button>
            <Button 
              onClick={() => loadTemplate('character')} 
              variant="outline" 
              className="w-full" 
              size="sm"
            >
              Character Map
            </Button>
          </div>
        </Card>

        {/* Node List */}
        <Card className="p-4">
          <h3 className="font-semibold mb-3">Story Elements ({nodes.length})</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {nodes.map((node) => {
              const Icon = nodeIcons[node.type];
              return (
                <div
                  key={node.id}
                  className={`flex items-center justify-between p-2 rounded-md border cursor-pointer transition-colors ${
                    selectedNode === node.id
                      ? 'bg-blue-50 border-blue-300'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                  onClick={() => setSelectedNode(node.id)}
                >
                  <div className="flex items-center gap-2">
                    <Icon size={14} style={{ color: nodeColors[node.type] }} />
                    <span className="text-sm font-medium">{node.text}</span>
                  </div>
                  
                  {node.type !== 'main' && (
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNode(node.id);
                      }}
                      variant="ghost"
                      size="sm"
                    >
                      <Trash2 size={12} />
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Main Canvas */}
      <div className="flex-1 bg-gray-50 relative overflow-hidden">
        <svg
          ref={svgRef}
          className="w-full h-full cursor-move"
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          {/* Connections */}
          {nodes.map(node =>
            node.connections.map(connId => {
              const connectedNode = nodes.find(n => n.id === connId);
              if (!connectedNode) return null;
              
              return (
                <line
                  key={`${node.id}-${connId}`}
                  x1={node.x}
                  y1={node.y}
                  x2={connectedNode.x}
                  y2={connectedNode.y}
                  stroke="#d1d5db"
                  strokeWidth="2"
                />
              );
            })
          )}
          
          {/* Nodes */}
          {nodes.map(node => {
            const Icon = nodeIcons[node.type];
            return (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="40"
                  fill={nodeColors[node.type]}
                  stroke={selectedNode === node.id ? "#1f2937" : "white"}
                  strokeWidth={selectedNode === node.id ? "3" : "2"}
                  className="cursor-pointer hover:stroke-gray-600"
                  onMouseDown={(e) => handleMouseDown(node.id, e)}
                />
                
                <foreignObject
                  x={node.x - 35}
                  y={node.y - 10}
                  width="70"
                  height="20"
                  className="pointer-events-none"
                >
                  <div className="text-white text-xs font-medium text-center truncate">
                    {node.text}
                  </div>
                </foreignObject>
              </g>
            );
          })}
        </svg>
        
        {/* Instructions */}
        <div className="absolute top-4 right-4 bg-white p-4 rounded-lg shadow-lg border border-gray-200 max-w-xs">
          <h3 className="font-semibold mb-2">Professional Mind Mapping</h3>
          <div className="text-sm text-gray-600 space-y-1">
            <p>• Drag nodes to reposition</p>
            <p>• Click to select/connect nodes</p>
            <p>• Use templates for quick setup</p>
            <p>• Track relationships and cross-references</p>
          </div>
        </div>
      </div>
    </div>
  );
}