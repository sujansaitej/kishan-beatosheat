import React from 'react';
import {
    Plus, FileText, Download, Grid, Layout,
    Maximize2, Minimize2
} from 'lucide-react';

const Sidebar = ({
    onAddBeat,
    onTemplate,
    onExport,
    gridMode,
    setGridMode,
    isFullScreen,
    toggleFullScreen
}) => {
    if (isFullScreen) return null;

    return (
        <div className="glass-panel" style={{
            position: 'absolute',
            left: 20,
            top: 20,
            bottom: 20,
            width: 60,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 16,
            padding: '20px 0',
            zIndex: 50,
            borderRadius: 16,
            transition: 'all 0.3s ease'
        }}>
            <button
                title="New Beat (B)"
                className="icon-btn"
                onClick={onAddBeat}
            >
                <Plus size={24} />
            </button>

            <div className="separator" style={{ width: '60%', height: 1, background: 'rgba(255,255,255,0.1)' }} />

            <button
                title="Grid Mode"
                className={`icon-btn ${gridMode ? 'active' : ''}`}
                onClick={() => setGridMode(!gridMode)}
            >
                {gridMode ? <Grid size={20} /> : <Layout size={20} />}
            </button>

            <button
                title="Save the Cat"
                className="icon-btn"
                onClick={() => onTemplate('save-the-cat')}
            >
                <div style={{ fontSize: 10, fontWeight: 700 }}>STC</div>
            </button>

            <button
                title="3-Act Structure"
                className="icon-btn"
                onClick={() => onTemplate('3-act')}
            >
                <div style={{ fontSize: 10, fontWeight: 700 }}>3ACT</div>
            </button>

            <div className="separator" style={{ width: '60%', height: 1, background: 'rgba(255,255,255,0.1)' }} />

            <button
                title="Export PDF"
                className="icon-btn"
                onClick={onExport}
            >
                <Download size={20} />
            </button>

            <div style={{ marginTop: 'auto' }}>
                <button
                    title="Full Screen"
                    className="icon-btn"
                    onClick={toggleFullScreen}
                >
                    <Maximize2 size={20} />
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
