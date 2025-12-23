import React from 'react';
import {
    Bold, Italic, Underline,
    AlignLeft, AlignCenter, AlignRight, AlignJustify,
    Type, Palette, Image as ImageIcon, Grid
} from 'lucide-react';

const COLORS = [
    '#2a2a2a', // Default Dark
    '#1e293b', // Slate
    '#7f1d1d', // Red
    '#14532d', // Green
    '#1e3a8a', // Blue
    '#581c87', // Purple
    '#713f12', // Orange
];

const FONTS = [
    { name: 'Inter', value: '"Inter", sans-serif' },
    { name: 'Serif', value: '"Merriweather", serif' },
    { name: 'Mono', value: '"Fira Code", monospace' },
    { name: 'Cursive', value: '"Comic Sans MS", cursive' },
];

const PropertiesPanel = ({ selectedNode, updateNodeData }) => {
    if (!selectedNode) return null;

    const data = selectedNode.data;

    const handleColorChange = (color) => {
        updateNodeData(selectedNode.id, { color });
    };

    const toggleFormat = (key) => {
        updateNodeData(selectedNode.id, { [key]: !data[key] });
    };

    const setAlignment = (align) => {
        updateNodeData(selectedNode.id, { textAlign: align });
    };

    const setFont = (font) => {
        updateNodeData(selectedNode.id, { fontFamily: font });
    };

    const setFontSize = (size) => {
        updateNodeData(selectedNode.id, { fontSize: parseInt(size) });
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                updateNodeData(selectedNode.id, { image: event.target.result });
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="glass-panel" style={{
            position: 'absolute',
            right: 20,
            top: 20,
            width: 260,
            borderRadius: 12,
            padding: 16,
            color: 'white',
            zIndex: 10
        }}>
            <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Palette size={16} /> Appearance
            </h3>

            {/* Colors */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
                {COLORS.map(c => (
                    <div
                        key={c}
                        className="color-swatch"
                        onClick={() => handleColorChange(c)}
                        style={{
                            backgroundColor: c,
                            borderColor: data.color === c ? '#fff' : 'transparent'
                        }}
                    />
                ))}
            </div>

            <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Type size={16} /> Typography
            </h3>

            {/* Formatting */}
            <div style={{ display: 'flex', gap: 4, marginBottom: 12, background: 'rgba(0,0,0,0.2)', padding: 4, borderRadius: 6 }}>
                <button className={`control-btn ${data.bold ? 'active' : ''}`} onClick={() => toggleFormat('bold')} style={{ padding: 6 }}><Bold size={16} /></button>
                <button className={`control-btn ${data.italic ? 'active' : ''}`} onClick={() => toggleFormat('italic')} style={{ padding: 6 }}><Italic size={16} /></button>
                <button className={`control-btn ${data.underline ? 'active' : ''}`} onClick={() => toggleFormat('underline')} style={{ padding: 6 }}><Underline size={16} /></button>
            </div>

            {/* Alignment */}
            <div style={{ display: 'flex', gap: 4, marginBottom: 12, background: 'rgba(0,0,0,0.2)', padding: 4, borderRadius: 6 }}>
                <button className={`control-btn`} onClick={() => setAlignment('left')} style={{ padding: 6 }}><AlignLeft size={16} /></button>
                <button className={`control-btn`} onClick={() => setAlignment('center')} style={{ padding: 6 }}><AlignCenter size={16} /></button>
                <button className={`control-btn`} onClick={() => setAlignment('right')} style={{ padding: 6 }}><AlignRight size={16} /></button>
                <button className={`control-btn`} onClick={() => setAlignment('justify')} style={{ padding: 6 }}><AlignJustify size={16} /></button>
            </div>

            {/* Font Family */}
            <select
                style={{ width: '100%', padding: 8, borderRadius: 6, background: '#333', color: 'white', border: '1px solid #444' }}
                onChange={(e) => setFont(e.target.value)}
                value={data.fontFamily || FONTS[0].value}
            >
                {FONTS.map(f => (
                    <option key={f.name} value={f.value}>{f.name}</option>
                ))}
            </select>

            {/* Font Size */}
            <div style={{ marginTop: 12 }}>
                <label style={{ fontSize: '12px', color: '#888', marginBottom: 4, display: 'block' }}>Font Size: {data.fontSize || 16}px</label>
                <input
                    type="range"
                    min="12"
                    max="48"
                    value={data.fontSize || 16}
                    onChange={(e) => setFontSize(e.target.value)}
                    style={{ width: '100%', accentColor: '#38bdf8' }}
                />
            </div>

            <h3 style={{ margin: '16px 0 12px 0', fontSize: '14px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <ImageIcon size={16} /> Media
            </h3>

            <label className="control-btn" style={{ justifyContent: 'center', background: '#333', border: '1px dashed #555' }}>
                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                <span>Choose Image...</span>
            </label>

        </div>
    );
};

export default PropertiesPanel;
