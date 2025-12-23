import React, { memo } from 'react';
import { Handle, Position, NodeResizer } from '@xyflow/react';
import { Image as ImageIcon, ChevronUp, ChevronDown } from 'lucide-react';

const BeatNode = ({ data, selected, id }) => {
    // data contains: label (title), body, image, color, fontStyle, etc.



    const handleTitleChange = (e) => {
        data.onTitleUpdate(id, e.target.value);
    };

    const handleBodyChange = (e) => {
        data.onBodyUpdate(id, e.target.value);
    };

    const handleCollapse = () => {
        data.onCollapse(id, !data.collapsed);
    };

    const style = {
        // Remove backgroundColor from here, handled in CSS/Header
        borderColor: selected ? '#38bdf8' : (data.borderColor || '#333'),
        color: data.textColor || '#fff',
        fontFamily: data.fontFamily || 'inherit',
        textAlign: data.textAlign || 'left',
    };

    const titleStyle = {
        fontWeight: data.bold ? 'bold' : 'normal',
        fontStyle: data.italic ? 'italic' : 'normal',
        textDecoration: data.underline ? 'underline' : 'none',
        textAlign: data.textAlign || 'left',
        fontFamily: data.fontFamily || 'inherit',
        fontSize: (data.fontSize || 16) + 'px',
    };

    return (
        <div className={`beat-node ${selected ? 'selected' : ''}`} style={style}>
            <NodeResizer
                color="#38bdf8"
                isVisible={selected}
                minWidth={200}
                minHeight={150}
            />

            <Handle type="target" position={Position.Top} className="w-3 h-3" />

            <div className="beat-header" style={{ backgroundColor: data.color || '#555555', borderColor: 'transparent' }}>
                <input
                    className="beat-input beat-title"
                    value={data.label}
                    onChange={handleTitleChange}
                    placeholder="BEAT TITLE"
                    style={{ ...titleStyle, color: 'white' }}
                />

                <div className="actions">
                    <button onClick={handleCollapse} className="text-gray-400 hover:text-white">
                        {data.collapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
                    </button>
                </div>
            </div>

            {!data.collapsed && (
                <div className="beat-content">
                    {data.image && (
                        <img src={data.image} alt="Beat" className="beat-image-preview" />
                    )}
                    <textarea
                        className={`beat-input beat-body ${data.showLines ? 'lined' : ''}`}
                        value={data.body || ''}
                        onChange={handleBodyChange}
                        placeholder="Describe the beat..."
                        style={titleStyle}
                    />

                    {data.tags && (
                        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 8 }}>
                            {data.tags.split(',').map((tag, i) => (
                                <span key={i} className="beat-tag">{tag.trim()}</span>
                            ))}
                        </div>
                    )}
                </div>
            )}

            <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
        </div>
    );
};

export default memo(BeatNode);
