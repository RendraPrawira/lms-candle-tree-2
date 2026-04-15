import React, { useState } from 'react';
import { X, Plus, GripVertical, Trash2, CheckCircle2, Circle } from 'lucide-react';

const ColumnManager = ({ columns, setColumns, onClose }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newColumn, setNewColumn] = useState({
    name: '',
    type: 'text',
    width: 150,
    visible: true,
    editable: true
  });

  const handleAddColumn = () => {
    if (!newColumn.name) return;
    const columnWithId = { ...newColumn, id: `col-${Date.now()}` };
    setColumns([...columns, columnWithId]);
    setNewColumn({ name: '', type: 'text', width: 150, visible: true, editable: true });
    setShowAddForm(false);
  };

  const removeColumn = (id) => {
    setColumns(columns.filter(col => col.id !== id));
  };

  const toggleProperty = (id, property) => {
    setColumns(columns.map(col => 
      col.id === id ? { ...col, [property]: !col[property] } : col
    ));
  };

  const onDragStart = (e, index) => {
    e.dataTransfer.setData('index', index);
  };

  const onDrop = (e, index) => {
    const sourceIndex = parseInt(e.dataTransfer.getData('index'));
    const newColumns = [...columns];
    const item = newColumns.splice(sourceIndex, 1)[0];
    newColumns.splice(index, 0, item);
    setColumns(newColumns);
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal} className="fade-in">
        <div style={styles.header}>
          <div>
            <h2 style={styles.title}>Column Manager</h2>
            <p style={styles.subLabel}>Create and manage custom columns for your tables</p>
          </div>
          <button onClick={onClose} style={styles.closeBtn}><X size={20} /></button>
        </div>

        <div style={styles.content}>
          <div style={styles.topActions}>
            <span style={styles.countText}>Columns ({columns.length})</span>
            {!showAddForm && (
              <button 
                onClick={() => setShowAddForm(true)} 
                style={styles.addBtn}
              >
                <Plus size={16} /> Add Column
              </button>
            )}
          </div>

          {showAddForm && (
            <div style={styles.addForm}>
              <h3 style={styles.formTitle}>Create New Column</h3>
              <div style={styles.formGrid}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Column Name *</label>
                  <input 
                    style={styles.input} 
                    placeholder="e.g., Duration, Rating"
                    value={newColumn.name}
                    onChange={(e) => setNewColumn({...newColumn, name: e.target.value})}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Column Type *</label>
                  <select 
                    style={styles.input}
                    value={newColumn.type}
                    onChange={(e) => setNewColumn({...newColumn, type: e.target.value})}
                  >
                    <option value="text">text</option>
                    <option value="dropdown">dropdown</option>
                    <option value="date">date</option>
                    <option value="number">number</option>
                  </select>
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Width (px)</label>
                  <input 
                    type="number" 
                    style={styles.input}
                    value={newColumn.width}
                    onChange={(e) => setNewColumn({...newColumn, width: parseInt(e.target.value) || 100})}
                  />
                </div>
                <div style={{...styles.formGroup, justifyContent: 'center', paddingTop: '25px'}}>
                   <div style={{display: 'flex', gap: '20px'}}>
                      <label style={styles.toggleLabel}>
                        <input type="checkbox" checked={newColumn.visible} onChange={(e) => setNewColumn({...newColumn, visible: e.target.checked})} />
                        Visible
                      </label>
                      <label style={styles.toggleLabel}>
                        <input type="checkbox" checked={newColumn.editable} onChange={(e) => setNewColumn({...newColumn, editable: e.target.checked})} />
                        Editable
                      </label>
                   </div>
                </div>
              </div>
              <div style={styles.formActions}>
                <button onClick={handleAddColumn} style={styles.primaryBtn}>Add Column</button>
                <button onClick={() => setShowAddForm(false)} style={styles.cancelBtn}>Cancel</button>
              </div>
            </div>
          )}

          <div style={styles.list}>
            {columns.map((col, index) => (
              <div 
                key={col.id} 
                style={styles.listItem}
                draggable
                onDragStart={(e) => onDragStart(e, index)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => onDrop(e, index)}
              >
                <div style={styles.itemLeft}>
                  <GripVertical size={16} color="#bbb" />
                  <div style={styles.itemInfo}>
                    <div style={styles.itemName}>{col.name}</div>
                    <div style={styles.itemMeta}>Type: {col.type} • Width: {col.width}px</div>
                  </div>
                </div>
                <div style={styles.itemRight}>
                  <button 
                    onClick={() => toggleProperty(col.id, 'visible')}
                    style={{...styles.toggleBtn, color: col.visible ? '#3b82f6' : '#999'}}
                  >
                    {col.visible ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                    <span style={{fontSize: '12px'}}>Visible</span>
                  </button>
                  <button 
                    onClick={() => toggleProperty(col.id, 'editable')}
                    style={{...styles.toggleBtn, color: col.editable ? '#3b82f6' : '#999'}}
                  >
                    {col.editable ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                    <span style={{fontSize: '12px'}}>Editable</span>
                  </button>
                  <button onClick={() => removeColumn(col.id)} style={styles.deleteBtn}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={styles.footer}>
          <button onClick={onClose} style={styles.doneBtn}>Done</button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0,0,0,0.4)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2000,
  },
  modal: {
    width: '90%',
    maxWidth: '800px',
    maxHeight: '85vh',
    background: '#fff',
    borderRadius: '16px',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
  },
  header: {
    padding: '24px 30px',
    borderBottom: '1px solid #eee',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#1a1a1a',
    margin: 0,
  },
  subLabel: {
    fontSize: '14px',
    color: '#666',
    margin: '4px 0 0 0',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: '#999',
    cursor: 'pointer',
  },
  content: {
    flex: 1,
    overflowY: 'auto',
    padding: '24px 30px',
  },
  topActions: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  countText: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333',
  },
  addBtn: {
    background: '#3b82f6',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    padding: '8px 16px',
    fontSize: '14px',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
  },
  addForm: {
    background: '#fafafa',
    border: '1px solid #eee',
    borderRadius: '12px',
    padding: '20px',
    marginBottom: '20px',
  },
  formTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#333',
    margin: '0 0 16px 0',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#555',
  },
  input: {
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    fontSize: '14px',
    outline: 'none',
  },
  toggleLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    color: '#444',
  },
  formActions: {
    display: 'flex',
    gap: '12px',
    marginTop: '20px',
  },
  primaryBtn: {
    background: '#3b82f6',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    padding: '10px 20px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  cancelBtn: {
    background: '#fff',
    border: '1px solid #ddd',
    color: '#666',
    borderRadius: '6px',
    padding: '10px 20px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 20px',
    background: '#fff',
    border: '1px solid #eee',
    borderRadius: '10px',
    transition: 'all 0.2s',
  },
  itemLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  itemInfo: {
    display: 'flex',
    flexDirection: 'column',
  },
  itemName: {
    fontSize: '15px',
    fontWeight: '600',
    color: '#333',
  },
  itemMeta: {
    fontSize: '12px',
    color: '#888',
  },
  itemRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  toggleBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    color: '#f43f5e',
    cursor: 'pointer',
    padding: '4px',
  },
  footer: {
    padding: '20px 30px',
    borderTop: '1px solid #eee',
    display: 'flex',
    justifyContent: 'flex-end',
  },
  doneBtn: {
    background: '#3b82f6',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    padding: '10px 30px',
    fontWeight: '700',
    cursor: 'pointer',
  }
};

export default ColumnManager;
