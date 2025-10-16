import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './OverlayManager.css';

const OverlayManager = ({ overlays, onOverlaysChange }) => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingOverlay, setEditingOverlay] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'text',
    content: '',
    position: { x: 50, y: 50 },
    size: { width: 200, height: 50 },
    style: {
      color: '#ffffff',
      fontSize: '16px',
      fontWeight: 'normal',
      opacity: 1
    }
  });

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'text',
      content: '',
      position: { x: 50, y: 50 },
      size: { width: 200, height: 50 },
      style: {
        color: '#ffffff',
        fontSize: '16px',
        fontWeight: 'normal',
        opacity: 1
      }
    });
    setEditingOverlay(null);
    setShowCreateForm(false);
  };

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingOverlay) {
        // Update existing overlay
        await axios.put(`http://localhost:5000/api/overlays/${editingOverlay._id}`, formData);
      } else {
        // Create new overlay
        await axios.post('http://localhost:5000/api/overlays/', formData);
      }
      
      onOverlaysChange();
      resetForm();
    } catch (error) {
      console.error('Error saving overlay:', error);
      alert('Failed to save overlay');
    }
  };

  const handleDelete = async (overlayId) => {
    if (window.confirm('Are you sure you want to delete this overlay?')) {
      try {
        await axios.delete(`http://localhost:5000/api/overlays/${overlayId}`);
        onOverlaysChange();
      } catch (error) {
        console.error('Error deleting overlay:', error);
        alert('Failed to delete overlay');
      }
    }
  };

  const handleEdit = (overlay) => {
    setFormData({
      name: overlay.name,
      type: overlay.type,
      content: overlay.content,
      position: overlay.position,
      size: overlay.size,
      style: overlay.style || {
        color: '#ffffff',
        fontSize: '16px',
        fontWeight: 'normal',
        opacity: 1
      }
    });
    setEditingOverlay(overlay);
    setShowCreateForm(true);
  };

  return (
    <div className="overlay-manager">
      <div className="overlay-header">
        <h2>Overlay Manager</h2>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="add-button"
        >
          {showCreateForm ? 'Cancel' : 'Add Overlay'}
        </button>
      </div>

      {showCreateForm && (
        <form onSubmit={handleSubmit} className="overlay-form">
          <h3>{editingOverlay ? 'Edit Overlay' : 'Create New Overlay'}</h3>
          
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Type:</label>
            <select
              value={formData.type}
              onChange={(e) => handleInputChange('type', e.target.value)}
            >
              <option value="text">Text</option>
              <option value="logo">Logo/Image</option>
            </select>
          </div>

          <div className="form-group">
            <label>Content:</label>
            {formData.type === 'text' ? (
              <textarea
                value={formData.content}
                onChange={(e) => handleInputChange('content', e.target.value)}
                placeholder="Enter text content"
                required
              />
            ) : (
              <input
                type="url"
                value={formData.content}
                onChange={(e) => handleInputChange('content', e.target.value)}
                placeholder="Enter image URL"
                required
              />
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>X Position:</label>
              <input
                type="number"
                value={formData.position.x}
                onChange={(e) => handleInputChange('position.x', parseInt(e.target.value))}
                min="0"
              />
            </div>
            <div className="form-group">
              <label>Y Position:</label>
              <input
                type="number"
                value={formData.position.y}
                onChange={(e) => handleInputChange('position.y', parseInt(e.target.value))}
                min="0"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Width:</label>
              <input
                type="number"
                value={formData.size.width}
                onChange={(e) => handleInputChange('size.width', parseInt(e.target.value))}
                min="10"
              />
            </div>
            <div className="form-group">
              <label>Height:</label>
              <input
                type="number"
                value={formData.size.height}
                onChange={(e) => handleInputChange('size.height', parseInt(e.target.value))}
                min="10"
              />
            </div>
          </div>

          {formData.type === 'text' && (
            <>
              <div className="form-group">
                <label>Text Color:</label>
                <input
                  type="color"
                  value={formData.style.color}
                  onChange={(e) => handleInputChange('style.color', e.target.value)}
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Font Size:</label>
                  <select
                    value={formData.style.fontSize}
                    onChange={(e) => handleInputChange('style.fontSize', e.target.value)}
                  >
                    <option value="12px">12px</option>
                    <option value="14px">14px</option>
                    <option value="16px">16px</option>
                    <option value="18px">18px</option>
                    <option value="20px">20px</option>
                    <option value="24px">24px</option>
                    <option value="32px">32px</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Font Weight:</label>
                  <select
                    value={formData.style.fontWeight}
                    onChange={(e) => handleInputChange('style.fontWeight', e.target.value)}
                  >
                    <option value="normal">Normal</option>
                    <option value="bold">Bold</option>
                  </select>
                </div>
              </div>
            </>
          )}

          <div className="form-group">
            <label>Opacity:</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={formData.style.opacity}
              onChange={(e) => handleInputChange('style.opacity', parseFloat(e.target.value))}
            />
            <span>{formData.style.opacity}</span>
          </div>

          <div className="form-buttons">
            <button type="submit" className="save-button">
              {editingOverlay ? 'Update' : 'Create'}
            </button>
            <button type="button" onClick={resetForm} className="cancel-button">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="overlay-list">
        <h3>Existing Overlays ({overlays.length})</h3>
        {overlays.length === 0 ? (
          <p className="no-overlays">No overlays created yet</p>
        ) : (
          overlays.map((overlay) => (
            <div key={overlay._id} className="overlay-item">
              <div className="overlay-info">
                <h4>{overlay.name}</h4>
                <p>
                  <span className="overlay-type">{overlay.type}</span>
                  {' • '}
                  Position: ({overlay.position.x}, {overlay.position.y})
                  {' • '}
                  Size: {overlay.size.width}x{overlay.size.height}
                </p>
                <div className="overlay-preview">
                  {overlay.type === 'text' ? (
                    <span style={{
                      color: overlay.style?.color || '#ffffff',
                      fontSize: '12px',
                      background: 'rgba(0,0,0,0.8)',
                      padding: '2px 6px',
                      borderRadius: '3px'
                    }}>
                      {overlay.content}
                    </span>
                  ) : (
                    <img 
                      src={overlay.content} 
                      alt={overlay.name}
                      style={{
                        width: '40px',
                        height: '20px',
                        objectFit: 'contain',
                        background: 'rgba(0,0,0,0.8)',
                        borderRadius: '3px'
                      }}
                    />
                  )}
                </div>
              </div>
              <div className="overlay-actions">
                <button
                  onClick={() => handleEdit(overlay)}
                  className="edit-button"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(overlay._id)}
                  className="delete-button"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default OverlayManager;