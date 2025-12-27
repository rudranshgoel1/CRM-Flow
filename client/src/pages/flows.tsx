import { Layout } from "@/components/layout";
import { useCallback } from 'react';
import ReactFlow, { 
  Controls, 
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  MarkerType
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Button } from "@/components/ui/button";
import { Plus, Zap, MessageSquare, UserPlus, Save } from "lucide-react";

const initialNodes = [
  { 
    id: '1', 
    type: 'input', 
    data: { label: 'Incoming Message' }, 
    position: { x: 250, y: 25 },
    style: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px', width: 200 }
  },
  { 
    id: '2', 
    data: { label: 'Check Keywords' }, 
    position: { x: 250, y: 125 },
    style: { background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '10px', width: 200 }
  },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#22c55e' } },
];

export default function Flows() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback((params: Connection | Edge) => {
    setEdges((eds) => addEdge({ 
      ...params, 
      animated: true, 
      style: { stroke: '#22c55e' },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#22c55e' },
    }, eds));
  }, [setEdges]);

  return (
    <Layout>
      <div className="h-full flex flex-col">
        <div className="border-b border-slate-200 bg-white p-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Flow Builder</h1>
            <p className="text-sm text-slate-500">Design your automation workflows visually.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Plus className="w-4 h-4 mr-2" />
              Add Node
            </Button>
            <Button className="shadow-lg shadow-primary/20">
              <Save className="w-4 h-4 mr-2" />
              Save Flow
            </Button>
          </div>
        </div>
        
        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar */}
          <div className="w-64 border-r border-slate-200 bg-white p-4 space-y-4 z-10">
            <div className="text-xs font-bold text-slate-400 uppercase">Triggers</div>
            <div className="p-3 border border-slate-200 rounded-lg cursor-grab hover:border-primary/50 transition-colors flex items-center gap-3 bg-slate-50">
              <Zap className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-medium">Webhook</span>
            </div>
            
            <div className="text-xs font-bold text-slate-400 uppercase mt-4">Actions</div>
            <div className="p-3 border border-slate-200 rounded-lg cursor-grab hover:border-primary/50 transition-colors flex items-center gap-3 bg-slate-50">
              <MessageSquare className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-medium">Send Message</span>
            </div>
            <div className="p-3 border border-slate-200 rounded-lg cursor-grab hover:border-primary/50 transition-colors flex items-center gap-3 bg-slate-50">
              <UserPlus className="w-4 h-4 text-purple-500" />
              <span className="text-sm font-medium">Assign Agent</span>
            </div>
          </div>

          {/* Canvas */}
          <div className="flex-1 bg-slate-50">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              fitView
            >
              <Background color="#94a3b8" gap={16} size={1} />
              <Controls />
            </ReactFlow>
          </div>
        </div>
      </div>
    </Layout>
  );
}
