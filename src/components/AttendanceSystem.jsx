import React, { useState } from 'react';
import { ChevronDown, Plus, Minus, Trash2 } from 'lucide-react';

const AttendanceSystem = () => {
  const [roles, setRoles] = useState([
    { 
      id: 1, 
      name: 'Student', 
      enabled: true, 
      method: 'Manual Input', 
      tolerance: '15',
      schedules: [
        { label: 'Primary School', grades: ['1A', '1B', '2A'], start: '07:00', end: '14:00' },
        { label: 'Junior High School', grades: ['7A', '7B'], start: '07:00', end: '14:00' },
        { label: 'Senior High School', grades: ['10A', '10B'], start: '07:00', end: '14:00' }
      ]
    },
    { 
      id: 2, 
      name: 'Teacher', 
      enabled: true, 
      method: 'Manual Input', 
      tolerance: '15',
      schedules: [
        { label: 'Standard Shift', start: '06:30', end: '16:00' }
      ]
    }
  ]);

  const [categories, setCategories] = useState([
    'Present', 'Absent', 'Permission (Izin)', 'Sick', 'Late'
  ]);
  
  const [newRoleInput, setNewRoleInput] = useState('');

  const addCategory = () => setCategories([...categories, '']);
  const removeCategory = (index) => setCategories(categories.filter((_, i) => i !== index));

  const addRole = () => {
    if (!newRoleInput.trim()) return;
    const newRole = {
      id: Date.now(),
      name: newRoleInput,
      enabled: true,
      method: 'Manual Input',
      tolerance: '15',
      schedules: [
        { label: 'Standard Shift', start: '08:00', end: '16:00' }
      ]
    };
    setRoles([...roles, newRole]);
    setNewRoleInput('');
  };

  const removeRole = (id) => setRoles(roles.filter(r => r.id !== id));

  const updateRole = (id, field, value) => {
    setRoles(roles.map(r => r.id === id ? { ...r, [field]: value } : r));
  };

  const updateSchedule = (roleId, index, field, value) => {
    setRoles(roles.map(r => {
      if (r.id === roleId) {
        const nextSched = [...r.schedules];
        nextSched[index] = { ...nextSched[index], [field]: value };
        return { ...r, schedules: nextSched };
      }
      return r;
    }));
  };

  const addSchedule = (roleId) => {
    setRoles(roles.map(r => {
      if (r.id === roleId) {
        return { ...r, schedules: [...r.schedules, { label: '', grades: [], start: '07:00', end: '14:00' }] };
      }
      return r;
    }));
  };

  const removeSchedule = (roleId, index) => {
    setRoles(roles.map(r => {
      if (r.id === roleId) {
        return { ...r, schedules: r.schedules.filter((_, i) => i !== index) };
      }
      return r;
    }));
  };

  const addGrade = (roleId, schedIndex) => {
    setRoles(roles.map(r => {
      if (r.id === roleId) {
        const nextSched = [...r.schedules];
        nextSched[schedIndex] = { ...nextSched[schedIndex], grades: [...(nextSched[schedIndex].grades || []), ''] };
        return { ...r, schedules: nextSched };
      }
      return r;
    }));
  };

  const removeGrade = (roleId, schedIndex, gradeIndex) => {
    setRoles(roles.map(r => {
      if (r.id === roleId) {
        const nextSched = [...r.schedules];
        const nextGrades = [...(nextSched[schedIndex].grades || [])];
        nextGrades.splice(gradeIndex, 1);
        nextSched[schedIndex] = { ...nextSched[schedIndex], grades: nextGrades };
        return { ...r, schedules: nextSched };
      }
      return r;
    }));
  };

  const updateGrade = (roleId, schedIndex, gradeIndex, value) => {
    setRoles(roles.map(r => {
      if (r.id === roleId) {
        const nextSched = [...r.schedules];
        const nextGrades = [...(nextSched[schedIndex].grades || [])];
        nextGrades[gradeIndex] = value;
        nextSched[schedIndex] = { ...nextSched[schedIndex], grades: nextGrades };
        return { ...r, schedules: nextSched };
      }
      return r;
    }));
  };

  // Reusable helpers
  const SectionHeader = ({ title, onRemove }) => (
    <div style={styles.sectionHeaderRow}>
      <h3 style={styles.sectionHeader}>{title} Configuration</h3>
      {onRemove && (
        <button style={styles.deleteRoleBtn} onClick={onRemove}>
          <Trash2 size={14} />
          <span>Delete Role</span>
        </button>
      )}
    </div>
  );

  const FormLabel = ({ children, indent = 0, width = '200px' }) => (
    <label style={{ ...styles.formLabel, width, paddingLeft: `${indent}px` }}>{children}</label>
  );

  const CustomSelect = ({ value, width = '100%', options = [], onChange }) => (
    <div style={{ ...styles.selectWrapper, width }}>
      <select
        style={styles.select}
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
      >
        {options.map(opt => <option key={opt}>{opt}</option>)}
      </select>
      <ChevronDown size={14} style={styles.selectIcon} />
    </div>
  );

  const RoleSection = ({ role }) => (
    <div key={role.id} style={styles.roleCard}>
      <SectionHeader 
        title={role.name} 
        onRemove={role.name !== 'Student' && role.name !== 'Teacher' ? () => removeRole(role.id) : null} 
      />
      
      <div style={styles.vFormStack}>
        <div style={styles.fieldGroup}>
          <FormLabel>Enable Attendance Logic</FormLabel>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={role.enabled} 
              onChange={e => updateRole(role.id, 'enabled', e.target.checked)} 
            />
            <span className="slider"></span>
          </label>
        </div>

        {role.enabled && (
          <>
            <div style={styles.fieldGroup}>
              <FormLabel>Capture Method</FormLabel>
              <div style={{ width: '260px' }}>
                <CustomSelect 
                  value={role.method} 
                  options={['Manual Input', 'QR Code Scan', 'RFID Card Tap', 'Face Recognition AI']} 
                  onChange={(val) => updateRole(role.id, 'method', val)}
                />
              </div>
            </div>

            <div style={styles.fieldGroup}>
              <FormLabel>Late Tolerance</FormLabel>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <input 
                  style={{ ...styles.input, width: '100px', flex: 'none' }} 
                  value={role.tolerance} 
                  onChange={(e) => updateRole(role.id, 'tolerance', e.target.value)} 
                  placeholder="0" 
                />
                <span style={{ fontSize: '13px', color: '#999', fontWeight: '600' }}>MINS</span>
              </div>
            </div>

            {role.name === 'Teacher' && (
               <div style={styles.fieldGroup}>
                 <FormLabel>Standard Working Days</FormLabel>
                 <div style={{ width: '260px' }}>
                   <CustomSelect value="Monday - Friday" options={['Monday - Friday', 'Monday - Saturday']} />
                 </div>
               </div>
            )}

            <div style={styles.subTitleSeparator}>
               <span style={styles.subTitleText}>Scheduled Hours & Scope</span>
            </div>

            <div style={styles.scheduleGrid}>
              {role.schedules.map((sched, idx) => (
                <div key={idx} style={styles.scheduleItem}>
                  <div style={styles.schedHeader}>
                    <input 
                      style={styles.schedLabelInput} 
                      value={sched.label} 
                      placeholder="e.g. Morning Session"
                      onChange={(e) => updateSchedule(role.id, idx, 'label', e.target.value)}
                    />
                    <div style={styles.schedActions}>
                      {idx === role.schedules.length - 1 && (
                        <button style={styles.actionBtnPrimary} onClick={() => addSchedule(role.id)}>
                           <Plus size={14} />
                        </button>
                      )}
                      <button style={styles.actionBtn} onClick={() => removeSchedule(role.id, idx)}>
                         <Minus size={14} />
                      </button>
                    </div>
                  </div>

                  <div style={styles.timeRangeRow}>
                    <div style={styles.timeInputBox}>
                       <label style={styles.tinyLabel}>Start</label>
                       <CustomSelect 
                         value={sched.start} 
                         options={['06:00', '06:30', '07:00', '07:30', '08:00']} 
                         onChange={(val) => updateSchedule(role.id, idx, 'start', val)}
                       />
                    </div>
                    <span style={styles.timeDash}>—</span>
                    <div style={styles.timeInputBox}>
                       <label style={styles.tinyLabel}>End</label>
                       <CustomSelect 
                         value={sched.end} 
                         options={['14:00', '15:00', '15:30', '16:00', '17:00']} 
                         onChange={(val) => updateSchedule(role.id, idx, 'end', val)}
                       />
                    </div>
                  </div>
                  
                  {role.name === 'Student' && (
                    <div style={styles.gradeContainer}>
                       <div style={styles.gradeHeader}>
                          <span style={styles.gradeTitle}>Linked Grades/Classes</span>
                          <button style={styles.gradeAddBtn} onClick={() => addGrade(role.id, idx)}>
                             <Plus size={12} /> Add
                          </button>
                       </div>
                       <div style={styles.gradeGrid}>
                         {(sched.grades || []).map((grade, gIdx) => (
                           <div key={gIdx} style={styles.gradeTag}>
                             <input
                               style={styles.gradeInput}
                               value={grade}
                               placeholder="1A"
                               onChange={(e) => updateGrade(role.id, idx, gIdx, e.target.value)}
                             />
                             <button 
                               style={styles.gradeRemoveBtn}
                               onClick={() => removeGrade(role.id, idx, gIdx)}
                             >
                               <Minus size={10} />
                             </button>
                           </div>
                         ))}
                         {(sched.grades || []).length === 0 && (
                           <div style={styles.emptyGrades}>No grades linked.</div>
                         )}
                       </div>
                    </div>
                  )}
                </div>
              ))}
              
              {role.schedules.length === 0 && (
                <div style={styles.emptySchedPlaceholder}>
                   <button className="btn-ghost" onClick={() => addSchedule(role.id)}>
                      <Plus size={14} style={{ marginRight: '8px' }} /> Create New Schedule
                   </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );

  return (
    <div className="fade-in" style={{paddingBottom: '40px'}}>
      <div style={styles.innerContent}>

        {/* Dynamic Roles */}
        <div style={styles.rolesStack}>
          {roles.map(role => <RoleSection key={role.id} role={role} />)}
        </div>

        {/* Add New Role Section */}
        <div style={styles.addRoleWrapper}>
           <div style={styles.addRoleInputBox}>
              <input 
                 style={styles.input} 
                 placeholder="Enter new role name (e.g. Administrative)..." 
                 value={newRoleInput}
                 onChange={(e) => setNewRoleInput(e.target.value)}
              />
              <button style={styles.addRoleBtn} onClick={addRole}>
                 <Plus size={16} />
                 <span>Register Role</span>
              </button>
           </div>
        </div>

        <div className="section-divider" style={{margin: '48px 0'}} />

        {/* Attendance Categories */}
        <div style={styles.categoryWrap}>
          <SectionHeader title="Global Status" />
          <div style={styles.categoryGrid}>
            {categories.map((cat, idx) => (
              <div key={idx} style={styles.categoryItem}>
                <input
                  style={{...styles.input, border: 'none', background: 'transparent', fontWeight: '600'}}
                  value={cat}
                  placeholder="Category Name"
                  onChange={(e) => {
                    const updated = [...categories];
                    updated[idx] = e.target.value;
                    setCategories(updated);
                  }}
                />
                <div style={styles.rowActions}>
                  {idx === categories.length - 1 && (
                    <button style={styles.actionBtnPrimary} onClick={addCategory}><Plus size={14} /></button>
                  )}
                  <button style={styles.actionBtn} onClick={() => removeCategory(idx)}><Minus size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={styles.footer}>
          <button className="btn-ghost" style={{ width: '120px' }}>Discard</button>
          <button className="btn-primary" style={{ width: '160px', marginLeft: '12px' }}>Save Attendance</button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  innerContent: { padding: '0', maxWidth: '1040px' },
  rolesStack: { display: 'flex', flexDirection: 'column', gap: '32px' },
  roleCard: { background: '#fff', borderRadius: '16px', border: '1px solid #f0f0f0', padding: '24px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' },
  
  sectionHeaderRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  sectionHeader: { fontSize: '16px', fontWeight: '700', color: '#333', margin: 0 },
  deleteRoleBtn: { display: 'flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', color: '#ff4d4f', fontSize: '12px', fontWeight: '700', cursor: 'pointer', textTransform: 'uppercase' },
  
  fieldGroup: { display: 'flex', alignItems: 'center', gap: '24px' },
  vFormStack: { display: 'flex', flexDirection: 'column', gap: '20px' },
  formLabel: { fontSize: '14px', fontWeight: '600', color: '#666' },
  
  selectWrapper: { position: 'relative', display: 'flex' },
  select: { width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--input-bg)', appearance: 'none', outline: 'none', fontSize: '14px', color: '#333' },
  selectIcon: { position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#999' },
  
  subTitleSeparator: { margin: '24px 0 12px 0', borderBottom: '1px solid #f5f5f5', display: 'flex' },
  subTitleText: { fontSize: '11px', fontWeight: '700', color: '#999', textTransform: 'uppercase', letterSpacing: '0.05em', background: '#fff', paddingBottom: '8px', paddingRight: '12px' },
  
  scheduleGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px', marginTop: '12px' },
  scheduleItem: { display: 'flex', flexDirection: 'column', gap: '16px', background: '#fafafa', padding: '20px', borderRadius: '12px', border: '1px solid #f0f0f0' },
  schedHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  schedLabelInput: { background: 'transparent', border: 'none', fontSize: '14px', fontWeight: '700', color: '#333', outline: 'none', width: '180px' },
  schedActions: { display: 'flex', gap: '6px' },
  
  timeRangeRow: { display: 'flex', alignItems: 'center', gap: '12px' },
  timeInputBox: { flex: 1 },
  tinyLabel: { fontSize: '10px', fontWeight: '700', color: '#bbb', textTransform: 'uppercase', marginBottom: '6px', display: 'block' },
  timeDash: { color: '#ccc', paddingTop: '18px' },

  gradeContainer: { background: '#fff', borderRadius: '10px', padding: '16px', border: '1px solid #f0f0f0' },
  gradeHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' },
  gradeTitle: { fontSize: '11px', fontWeight: '700', color: '#999', textTransform: 'uppercase' },
  gradeAddBtn: { background: '#333', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '10px', fontWeight: '700', padding: '4px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' },
  gradeGrid: { display: 'flex', flexWrap: 'wrap', gap: '8px' },
  gradeTag: { display: 'flex', alignItems: 'center', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', overflow: 'hidden' },
  gradeInput: { background: 'transparent', border: 'none', width: '50px', padding: '6px 8px', fontSize: '12px', fontWeight: '600', color: '#333', textAlign: 'center', outline: 'none' },
  gradeRemoveBtn: { background: '#fff', border: 'none', borderLeft: '1px solid #e2e8f0', width: '24px', height: '28px', color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' },
  emptyGrades: { fontSize: '12px', color: '#bbb', fontStyle: 'italic' },
  emptySchedPlaceholder: { gridColumn: '1 / -1', display: 'flex', justifyContent: 'center', padding: '20px', background: '#fcfcfc', border: '1px dashed #ddd', borderRadius: '12px' },

  input: { flex: 1, padding: '12px 16px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--input-bg)', color: '#333', outline: 'none', fontSize: '14px' },
  
  addRoleWrapper: { marginTop: '32px', padding: '24px', background: '#fff', borderRadius: '16px', border: '1px dashed #ccc' },
  addRoleInputBox: { display: 'flex', gap: '16px', maxWidth: '600px' },
  addRoleBtn: { background: '#333', color: '#fff', border: 'none', padding: '0 24px', borderRadius: '10px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' },

  categoryWrap: { display: 'flex', flexDirection: 'column', gap: '20px' },
  categoryGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' },
  categoryItem: { display: 'flex', alignItems: 'center', border: '1px solid #f0f0f0', borderRadius: '12px', padding: '6px 12px', background: '#fff' },
  
  rowActions: { display: 'flex', gap: '6px' },
  actionBtn: { width: '28px', height: '28px', borderRadius: '6px', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #eee', color: '#999', cursor: 'pointer' },
  actionBtnPrimary: { width: '28px', height: '28px', borderRadius: '6px', background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', color: '#fff', cursor: 'pointer' },

  footer: { display: 'flex', justifyContent: 'flex-end', marginTop: '64px', paddingBottom: '40px', borderTop: '1px solid #f0f0f0', paddingTop: '32px' },
};

const styles = {
  scrollContainer: { height: '100%' },
  innerContent: { padding: '0', maxWidth: '1000px' },
  sectionHeaderRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', marginTop: '24px' },
  sectionHeader: { fontSize: '14px', fontWeight: '700', color: '#333' },
  deleteRoleBtn: { display: 'flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', color: '#ef4444', fontSize: '12px', fontWeight: '600', cursor: 'pointer' },
  fieldGroup: { display: 'flex', alignItems: 'center', gap: '20px' },
  formLabel: { width: '180px', fontSize: '14px', fontWeight: '600', color: '#666' },
  selectWrapper: { position: 'relative', display: 'flex' },
  select: { width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--input-bg)', appearance: 'none', outline: 'none', fontSize: '14px', color: 'var(--text-main)' },
  selectIcon: { position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#999' },
  subTitle: { fontSize: '12px', fontWeight: '700', color: '#999', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '24px 0 12px 20px' },
  
  scheduleSection: { display: 'flex', flexDirection: 'column', gap: '12px', paddingLeft: '20px' },
  levelGroup: { display: 'flex', alignItems: 'center', gap: '20px' },
  subLabel: { fontSize: '14px', color: '#444', width: '160px', fontWeight: '500' },
  scheduleInputs: { display: 'flex', gap: '24px', flex: 1 },
  miniInputGroup: { display: 'flex', alignItems: 'center', gap: '12px' },
  tinyLabel: { fontSize: '12px', color: '#999', width: '40px' },

  input: { flex: 1, padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--input-bg)', color: 'var(--text-main)', outline: 'none', fontSize: '14px' },
  categoryContainer: { display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '600px', marginLeft: '20px' },
  categoryRow: { display: 'flex', alignItems: 'center', gap: '10px' },
  rowActions: { display: 'flex', gap: '8px' },
  actionBtn: { width: '32px', height: '32px', borderRadius: '6px', background: '#f8f8f8', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #eee', color: '#999', cursor: 'pointer' },
  hGroup: { display: 'flex', alignItems: 'center', gap: '12px' },
  
  addRoleContainer: { marginTop: '20px', padding: '16px', background: '#f8fafc', borderRadius: '12px', border: '1px dashed #cbd5e1' },
  addRoleBtn: { display: 'flex', alignItems: 'center', gap: '8px', background: '#333', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },

  footer: { display: 'flex', justifyContent: 'flex-end', marginTop: '60px', paddingBottom: '20px', borderTop: '1px solid #eee', paddingTop: '24px' },
};

export default AttendanceSystem;
