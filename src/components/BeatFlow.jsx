import React, { useState, useCallback, useRef } from 'react';
import {
    ReactFlow,
    useNodesState,
    useEdgesState,
    addEdge,
    Background,
    Controls,
    Panel,
    ReactFlowProvider,
    useReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { Download, FileText, Plus, Grid, Layout } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import BeatNode from './BeatNode';
import TopBar from './TopBar';
import Sidebar from './Sidebar';
import { Minimize2 } from 'lucide-react';

const nodeTypes = {
    beat: BeatNode,
};

const initialNodes = [
    {
        id: '1',
        type: 'beat',
        position: { x: 250, y: 250 },
        data: { label: 'Opening Image', body: 'Set the tone of the movie...', color: '#2a2a2a' },
    },
];

const BeatFlowContent = () => {

    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const [selectedNodeId, setSelectedNodeId] = useState(null);
    const [gridMode, setGridMode] = useState(true); // Default to Grid
    const [isFullScreen, setIsFullScreen] = useState(false);

    const flowWrapper = useRef(null);
    const { screenToFlowPosition, fitView } = useReactFlow();

    // Update Node Data Helper
    const updateNodeData = useCallback((id, newData) => {
        setNodes((nds) =>
            nds.map((node) => {
                if (node.id === id) {
                    return { ...node, data: { ...node.data, ...newData } };
                }
                return node;
            })
        );
    }, [setNodes]);

    // Inject update handlers into nodes
    const nodesWithHandlers = nodes.map(node => ({
        ...node,
        data: {
            ...node.data,
            onTitleUpdate: (id, val) => updateNodeData(id, { label: val }),
            onBodyUpdate: (id, val) => updateNodeData(id, { body: val }),
            onImageUpdate: (id, val) => updateNodeData(id, { image: val }),
            onCollapse: (id, val) => updateNodeData(id, { collapsed: val }),
        }
    }));

    const addBeat = useCallback((position) => {
        const newNode = {
            id: `beat-${Date.now()}`,
            type: 'beat',
            position,
            data: { label: 'New Beat', body: '', color: '#2a2a2a' },
        };
        setNodes((nds) => nds.concat(newNode));
    }, [setNodes]);

    const onConnect = useCallback(
        (params) => setEdges((eds) => addEdge({ ...params, animated: true }, eds)),
        [setEdges],
    );

    const onNodeClick = useCallback((event, node) => {
        setSelectedNodeId(node.id);
    }, []);

    const onPaneClick = useCallback(() => {
        setSelectedNodeId(null);
    }, []);

    const onContextMenu = useCallback(
        (event) => {
            event.preventDefault();
            const position = screenToFlowPosition({
                x: event.clientX,
                y: event.clientY,
            });
            addBeat(position);
        },
        [screenToFlowPosition, addBeat],
    );

    // Double Right Click Logic
    // React doesn't have onDoubleContextMenu. We simulate it.
    const lastRightClick = useRef(0);
    const handleRightClick = (event) => {
        event.preventDefault();
        const now = Date.now();
        if (now - lastRightClick.current < 300) {
            // It's a double right click
            onContextMenu(event);
        }
        lastRightClick.current = now;
    };

    // Keyboard Shortcut 'B'
    React.useEffect(() => {
        const handleKeyDown = (event) => {
            if (['INPUT', 'TEXTAREA'].includes(event.target.tagName)) return;
            if (event.key.toLowerCase() === 'b') {
                const position = screenToFlowPosition({
                    x: window.innerWidth / 2,
                    y: window.innerHeight / 2
                });
                addBeat({ x: position.x + (Math.random() * 40 - 20), y: position.y + (Math.random() * 40 - 20) });
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [addBeat, screenToFlowPosition]);


    const applyTemplate = (type) => {
        let newNodes = [];
        let newEdges = [];

        if (type === 'save-the-cat') {
            const beats = ['Opening Image', 'Theme Stated', 'Set-up', 'Catalyst', 'Debate', 'Break into Two', 'B Story', 'Fun and Games', 'Midpoint', 'Bad Guys Close In', 'All is Lost', 'Dark Night of the Soul', 'Break into Three', 'Finale', 'Final Image'];
            beats.forEach((title, index) => {
                newNodes.push({
                    id: `stc-${index}`,
                    type: 'beat',
                    position: { x: 100 + (index * 300), y: 300 },
                    data: { label: title, body: '', color: index === 8 ? '#7f1d1d' : '#2a2a2a' }
                });
                if (index > 0) {
                    newEdges.push({ id: `e-${index}`, source: `stc-${index - 1}`, target: `stc-${index}`, animated: true });
                }
            });
        } else if (type === '3-act') {
            newNodes = [
                { id: 'act1', type: 'beat', position: { x: 100, y: 100 }, data: { label: 'Act I: Setup', color: '#1e3a8a' }, width: 300, height: 400 },
                { id: 'act2', type: 'beat', position: { x: 500, y: 100 }, data: { label: 'Act II: Confrontation', color: '#581c87' }, width: 300, height: 400 },
                { id: 'act3', type: 'beat', position: { x: 900, y: 100 }, data: { label: 'Act III: Resolution', color: '#14532d' }, width: 300, height: 400 },
            ];
        }

        setNodes(newNodes);
        setEdges(newEdges);
        setTimeout(() => fitView(), 100);
    };

    const exportPDF = async () => {
        // Basic export implementation
        // Ideally we would maximize the stream, capture it, then restore.
        const element = document.querySelector('.react-flow__viewport');
        if (!element) return;

        const canvas = await html2canvas(element, {
            backgroundColor: '#121212',
            scale: 2
        });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
            orientation: 'landscape',
            unit: 'px',
            format: [canvas.width, canvas.height]
        });
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save('screenplay-beats.pdf');
    };

    const selectedNode = nodes.find(n => n.id === selectedNodeId);

    return (
        <div style={{ width: '100vw', height: '100vh', background: '#121212' }} ref={flowWrapper} onContextMenu={handleRightClick}>
            <ReactFlow
                nodes={nodesWithHandlers}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onNodeClick={onNodeClick}
                onPaneClick={onPaneClick}
                nodeTypes={nodeTypes}
                fitView
                colorMode="dark"
                snapToGrid={gridMode}
                snapGrid={gridMode ? [20, 20] : undefined}
            >
                {gridMode && <Background gap={20} size={1} color="#333" />}
                <Controls showInteractive={false} position="bottom-right" />

                <div style={{ position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)', color: '#666', fontSize: 12, pointerEvents: 'none', opacity: isFullScreen ? 0 : 1 }}>
                    Double Right-Click to create a new beat
                </div>

            </ReactFlow>

            <Sidebar
                onAddBeat={() => {
                    const position = screenToFlowPosition({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
                    addBeat({ x: position.x + (Math.random() * 40 - 20), y: position.y + (Math.random() * 40 - 20) });
                }}
                onTemplate={applyTemplate}
                onExport={exportPDF}
                gridMode={gridMode}
                setGridMode={setGridMode}
                isFullScreen={isFullScreen}
                toggleFullScreen={() => setIsFullScreen(!isFullScreen)}
            />

            <TopBar
                selectedNode={selectedNode}
                updateNodeData={updateNodeData}
                isFullScreen={isFullScreen}
            />

            {isFullScreen && (
                <button className="fullscreen-exit-btn" onClick={() => setIsFullScreen(false)}>
                    <Minimize2 size={16} /> Exit Full Screen
                </button>
            )}

            {/* Hidden PropertiesPanel removal */}
        </div>
    );
};

export default function BeatFlow() {
    return (
        <ReactFlowProvider>
            <BeatFlowContent />
        </ReactFlowProvider>
    );
}
