import React from 'react';
import {
    Bold, Italic, Underline,
    AlignLeft, AlignCenter, AlignRight, AlignJustify,
    Type, Palette, Image as ImageIcon,
    LayoutList, Tag
} from 'lucide-react';

const COLORS = [
    '#555555', // Grey (Default)
    '#ef4444', // Red (Plot Point)
    '#f59e0b', // Orange (Idea)
    '#10b981', // Green (Action)
    '#3b82f6', // Blue (Character)
    '#8b5cf6', // Purple (Theme)
    '#ec4899', // Pink (Love)
    '#000000', // Black
];

const FONTS = [
    { name: 'Inter', value: '"Inter", sans-serif' },
    { name: 'Serif', value: '"Merriweather", serif' },
    { name: 'Mono', value: '"Fira Code", monospace' },
    { name: 'Cursive', value: '"Comic Sans MS", cursive' },
];

const TopBar = ({ selectedNode, updateNodeData, isFullScreen }) => {
    if (isFullScreen || !selectedNode) return null;

    const data = selectedNode.data;

    const handleColorChange = (color) => updateNodeData(selectedNode.id, { color });
    const toggleFormat = (key) => updateNodeData(selectedNode.id, { [key]: !data[key] });
    const setAlignment = (align) => updateNodeData(selectedNode.id, { textAlign: align });
    const setFont = (font) => updateNodeData(selectedNode.id, { fontFamily: font });
    const setFontSize = (size) => updateNodeData(selectedNode.id, { fontSize: parseInt(size) });
    const toggleLined = () => updateNodeData(selectedNode.id, { showLines: !data.showLines });
    const handleTagsChange = (e) => updateNodeData(selectedNode.id, { tags: e.target.value });
    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => updateNodeData(selectedNode.id, { image: event.target.result });
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="glass-panel" style={{
            position: 'absolute',
            left: 100, // Offset for sidebar
            right: 20,
            top: 20,
            height: 60,
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            padding: '0 20px',
            borderRadius: 12,
            zIndex: 50,
            overflowX: 'auto'
        }}>
            <div className="control-group">
                <Palette size={16} className="text-gray-400 mr-2" />
                <div style={{ display: 'flex', gap: 6 }}>
                    {COLORS.map(c => (
                        <div
                            key={c}
                            className="color-swatch"
                            onClick={() => handleColorChange(c)}
                            style={{
                                backgroundColor: c,
                                width: 20, height: 20,
                                borderColor: data.color === c ? '#fff' : 'transparent',
                                borderRadius: '50%'
                            }}
                        />
                    ))}
                </div>
            </div>

            <div className="v-separator" />

            <div className="control-group">
                <Type size={16} className="text-gray-400 mr-2" />
                <div className="btn-group">
                    <button className={`icon-btn sm ${data.bold ? 'active' : ''}`} onClick={() => toggleFormat('bold')}><Bold size={14} /></button>
                    <button className={`icon-btn sm ${data.italic ? 'active' : ''}`} onClick={() => toggleFormat('italic')}><Italic size={14} /></button>
                    <button className={`icon-btn sm ${data.underline ? 'active' : ''}`} onClick={() => toggleFormat('underline')}><Underline size={14} /></button>
                </div>

                <div className="btn-group ml-2">
                    <button className="icon-btn sm" onClick={() => setAlignment('left')}><AlignLeft size={14} /></button>
                    <button className="icon-btn sm" onClick={() => setAlignment('center')}><AlignCenter size={14} /></button>
                    <button className="icon-btn sm" onClick={() => setAlignment('right')}><AlignRight size={14} /></button>
                </div>
            </div>

            <div className="v-separator" />

            <div className="control-group">
                <select
                    style={{ background: '#333', border: '1px solid #444', borderRadius: 4, padding: '4px 8px', color: 'white' }}
                    onChange={(e) => setFont(e.target.value)}
                    value={data.fontFamily || FONTS[0].value}
                >
                    {FONTS.map(f => <option key={f.name} value={f.value}>{f.name}</option>)}
                </select>

                <input
                    type="range"
                    min="12"
                    max="48"
                    value={data.fontSize || 16}
                    onChange={(e) => setFontSize(e.target.value)}
                    style={{ width: 80, accentColor: '#38bdf8' }}
                    title={`Font Size: ${data.fontSize || 16}px`}
                />
            </div>

            <div className="v-separator" />

            <button
                className={`icon-btn sm ${data.showLines ? 'active' : ''}`}
                onClick={toggleLined}
                title="Toggle Index Card Lines"
            >
                <LayoutList size={14} />
            </button>

            <div className="control-group ml-2">
                <Tag size={14} className="text-gray-400 mr-2" />
                <input
                    type="text"
                    placeholder="Add tags..."
                    value={data.tags || ''}
                    onChange={handleTagsChange}
                    style={{ background: 'transparent', border: 'none', color: 'white', fontSize: 12, width: 100, borderBottom: '1px solid #444' }}
                />
            </div>

            <div className="v-separator" />

            <label className="icon-btn" title="Upload Image">
                <ImageIcon size={18} />
                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
            </label>
        </div>
    );
};

export default TopBar;
