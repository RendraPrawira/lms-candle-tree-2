import React, { useState } from 'react';
import { Plus, Minus, Calendar as CalendarIcon, ChevronDown } from 'lucide-react';

const AcademicYear = () => {
  const [grades, setGrades] = useState({
    primary: [
      { level: '1', classes: ['A', 'B', 'C'] },
      { level: '2', classes: ['A', 'B'] }
    ],
    junior: [
      { level: '7', classes: ['A', 'B'] }
    ],
    senior: [
      { level: '10', classes: ['A', 'B'] }
    ]
  });

  const addLevel = (schoolKey) => {
    const next = [...grades[schoolKey], { level: '', classes: [''] }];
    setGrades({ ...grades, [schoolKey]: next });
  };

  const removeLevel = (schoolKey, lIdx) => {
    const next = grades[schoolKey].filter((_, i) => i !== lIdx);
    setGrades({ ...grades, [schoolKey]: next });
  };

  const updateLevel = (schoolKey, lIdx, val) => {
    const next = [...grades[schoolKey]];
    next[lIdx].level = val;
    setGrades({ ...grades, [schoolKey]: next });
  };

  const addClass = (schoolKey, lIdx) => {
    const next = [...grades[schoolKey]];
    next[lIdx].classes = [...next[lIdx].classes, ''];
    setGrades({ ...grades, [schoolKey]: next });
  };

  const removeClass = (schoolKey, lIdx, cIdx) => {
    const next = [...grades[schoolKey]];
    next[lIdx].classes = next[lIdx].classes.filter((_, i) => i !== cIdx);
    setGrades({ ...grades, [schoolKey]: next });
  };

  const updateClass = (schoolKey, lIdx, cIdx, val) => {
    const next = [...grades[schoolKey]];
    const newClasses = [...next[lIdx].classes];
    newClasses[cIdx] = val;
    next[lIdx].classes = newClasses;
    setGrades({ ...grades, [schoolKey]: next });
  };

  const GradeSection = ({ title, schoolKey, levelData }) => (
    <div style={styles.levelGroup}>
      <h4 style={styles.sectionSubTitle}>{title}</h4>
      <div style={styles.levelList}>
        {levelData.map((lvl, lIdx) => (
          <div key={lIdx} style={styles.levelCard}>
            <div style={styles.levelHeader}>
              <div style={styles.miniLabelGroup}>
                <span style={styles.tinyLabel}>Level</span>
                <input 
                  style={styles.levelInput} 
                  value={lvl.level} 
                  placeholder="e.g. 1" 
                  onChange={(e) => updateLevel(schoolKey, lIdx, e.target.value)} 
                />
              </div>
              <div style={styles.rowActions}>
                 {lIdx === levelData.length - 1 && (
                   <button style={styles.actionBtnPrimary} onClick={() => addLevel(schoolKey)}>
                     <Plus size={14} /> 
                   </button>
                 )}
                 <button style={styles.actionBtn} onClick={() => removeLevel(schoolKey, lIdx)}>
                   <Minus size={14} />
                 </button>
              </div>
            </div>
            
            <div style={styles.gradeGrid}>
              {lvl.classes.map((cls, cIdx) => (
                <div key={cIdx} style={styles.gradeRow}>
                  <input 
                    style={styles.gradeInput} 
                    value={cls} 
                    placeholder="e.g. A"
                    onChange={(e) => updateClass(schoolKey, lIdx, cIdx, e.target.value)} 
                  />
                  <div style={styles.rowActions}>
                    {cIdx === lvl.classes.length - 1 && (
                      <button style={{...styles.actionBtnPrimary, width: '24px', height: '24px'}} onClick={() => addClass(schoolKey, lIdx)}>
                        <Plus size={12} />
                      </button>
                    )}
                    <button style={styles.actionBtnSmall} onClick={() => removeClass(schoolKey, lIdx, cIdx)}>
                      <Minus size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        {levelData.length === 0 && (
          <button style={styles.addLevelBtn} onClick={() => addLevel(schoolKey)}>
            <Plus size={14} /> Add First Level
          </button>
        )}
      </div>
    </div>
  );

  const flatLevels = [];
  ['primary', 'junior', 'senior'].forEach(k => {
    grades[k].forEach(lvl => {
      if (lvl.level) flatLevels.push(lvl.level);
    });
  });

  return (
    <div className="fade-in" style={{paddingBottom: '40px'}}>
      
      {/* Top Section: Basic Period Setup */}
      <h3 style={styles.subTitle}>Academic Period Configuration</h3>
      <div style={styles.periodRow}>
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Academic Year</label>
          <div style={{...styles.selectWrapper, width: '240px'}}>
            <select style={styles.select}>
              <option>2024 / 2025</option>
              <option>2023 / 2024</option>
              <option>2022 / 2023</option>
            </select>
            <ChevronDown size={14} style={styles.selectIcon} />
          </div>
        </div>

        <div style={styles.fieldGroup}>
          <label style={styles.label}>Active Duration</label>
          <div style={styles.dateRangeRow}>
            <div style={styles.dateInputWrapper}>
              <input style={styles.dateInput} defaultValue="07/07/2027" readOnly />
              <CalendarIcon size={14} style={styles.dateIcon} />
            </div>
            <span style={styles.dateSeparator}>—</span>
            <div style={styles.dateInputWrapper}>
              <input style={styles.dateInput} defaultValue="07/07/2028" readOnly />
              <CalendarIcon size={14} style={styles.dateIcon} />
            </div>
          </div>
        </div>
      </div>

      <div className="section-divider" style={{margin: '48px 0'}} />

      {/* Grade Management */}
      <h3 style={styles.subTitle}>Grade & Class Management</h3>
      <div style={styles.gradeManagementContainer}>
        <GradeSection title="Primary School" schoolKey="primary" levelData={grades.primary} />
        <GradeSection title="Junior High School" schoolKey="junior" levelData={grades.junior} />
        <GradeSection title="Senior High School" schoolKey="senior" levelData={grades.senior} />
      </div>

      <div className="section-divider" style={{margin: '48px 0'}} />

      {/* Curriculum Assignment */}
      <h3 style={styles.subTitle}>Curriculum Mapping</h3>
      <div style={styles.curriculumAssignmentContainer}>
         <div style={styles.sectionHeaderRow}>
            <span style={styles.columnHeader}>Education Level</span>
            <span style={styles.columnHeaderMain}>Curriculum Implementation Rule</span>
         </div>
         <div style={styles.assignmentRows}>
            {flatLevels.map((lvl, idx) => (
              <div key={idx} style={styles.assignmentRow}>
                <span style={styles.gradeLabel}>Level {lvl}</span>
                <div style={styles.selectWrapper}>
                  <select style={styles.select}>
                    <option>Kurikulum Merdeka (Nasional)</option>
                    <option>Cambridge Secondary</option>
                    <option>IB Diploma Program</option>
                  </select>
                  <ChevronDown size={14} style={styles.selectIcon} />
                </div>
              </div>
            ))}
            {flatLevels.length === 0 && (
              <div style={styles.emptyState}>
                <span style={{ fontSize: '13px', color: '#999' }}>Please create class levels first to map curriculums.</span>
              </div>
            )}
         </div>

         <div style={{...styles.fieldGroup, marginTop: '32px', background: '#fafafa', padding: '24px', borderRadius: '16px', border: '1px solid #f0f0f0'}}>
           <div style={{display: 'flex', flexDirection: 'column'}}>
             <label style={{...styles.label, width: 'auto', marginBottom: '4px'}}>Automatic Curriculum Inheritance</label>
             <span style={{fontSize: '12px', color: '#999'}}>New lower levels automatically inherit the core curriculum setting.</span>
           </div>
           <label className="switch-mini" style={{marginLeft: 'auto'}}>
             <input type="checkbox" defaultChecked />
             <span className="slider-mini"></span>
           </label>
         </div>
      </div>

      <div style={styles.footer}>
        <button className="btn-ghost" style={{width: '120px'}}>Discard</button>
        <button className="btn-primary" style={{width: '140px', marginLeft: '12px'}}>Save Structure</button>
      </div>
    </div>
  );
};

const styles = {
  subTitle: { fontSize: '18px', fontWeight: '800', color: '#333', marginBottom: '32px' },
  sectionSubTitle: { fontSize: '14px', fontWeight: '800', color: '#bbb', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #f5f5f5', paddingBottom: '12px', marginBottom: '20px' },
  
  periodRow: { display: 'flex', gap: '48px', alignItems: 'center' },
  fieldGroup: { display: 'flex', alignItems: 'center', gap: '24px' },
  label: { width: 'auto', minWidth: '130px', fontSize: '13px', fontWeight: '700', color: '#666' },
  
  selectWrapper: { position: 'relative', display: 'flex', flex: 1 },
  select: { width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #f0f0f0', background: '#fff', appearance: 'none', outline: 'none', color: '#333', fontSize: '14px', fontWeight: '600', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' },
  selectIcon: { position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#bbb' },
  
  dateRangeRow: { flex: 1, display: 'flex', alignItems: 'center', gap: '16px' },
  dateInputWrapper: { display: 'flex', alignItems: 'center', background: '#fff', border: '1px solid #f0f0f0', borderRadius: '10px', padding: '0 16px', cursor: 'pointer', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' },
  dateInput: { border: 'none', background: 'transparent', padding: '12px 0', width: '90px', outline: 'none', color: '#333', fontSize: '14px', fontWeight: '600' },
  dateIcon: { color: '#bbb' },
  dateSeparator: { color: '#bbb', fontSize: '14px', fontWeight: '800' },

  gradeManagementContainer: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' },
  levelGroup: { display: 'flex', flexDirection: 'column' },
  
  levelList: { display: 'flex', flexDirection: 'column', gap: '16px' },
  levelCard: { display: 'flex', flexDirection: 'column', gap: '20px', padding: '24px', background: '#fff', borderRadius: '16px', border: '1px solid #f0f0f0', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' },
  levelHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' },
  miniLabelGroup: { display: 'flex', alignItems: 'center', gap: '12px' },
  tinyLabel: { fontSize: '12px', fontWeight: '800', color: '#bbb', textTransform: 'uppercase' },
  levelInput: { width: '80px', padding: '10px 14px', borderRadius: '8px', border: '1px solid #eee', background: '#fcfcfc', fontSize: '14px', outline: 'none', fontWeight: '700', color: '#333', textAlign: 'center' },
  addLevelBtn: { alignSelf: 'flex-start', background: '#fafafa', border: '1px dashed #ddd', borderRadius: '12px', padding: '12px 24px', fontSize: '13px', fontWeight: '700', color: '#999', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s', width: '100%', justifyContent: 'center' },

  gradeGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '16px', borderTop: '1px solid #f5f5f5', paddingTop: '20px' },
  gradeRow: { display: 'flex', flexDirection: 'column', gap: '8px' },
  gradeInput: { flex: 1, padding: '10px 14px', borderRadius: '8px', border: '1px solid #eee', background: '#fff', fontSize: '14px', fontWeight: '600', outline: 'none', textAlign: 'center' },
  
  curriculumAssignmentContainer: { display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '800px' },
  sectionHeaderRow: { display: 'flex', alignItems: 'center', gap: '24px', paddingBottom: '12px', borderBottom: '1px solid #f5f5f5' },
  columnHeader: { width: '140px', fontSize: '11px', fontWeight: '800', color: '#bbb', textTransform: 'uppercase', letterSpacing: '0.05em' },
  columnHeaderMain: { flex: 1, fontSize: '11px', fontWeight: '800', color: '#bbb', textTransform: 'uppercase', letterSpacing: '0.05em' },
  assignmentRows: { display: 'flex', flexDirection: 'column', gap: '12px' },
  assignmentRow: { display: 'flex', alignItems: 'center', gap: '24px', padding: '16px 20px', background: '#fff', borderRadius: '12px', border: '1px solid #f0f0f0', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' },
  gradeLabel: { width: '140px', fontSize: '14px', color: '#333', fontWeight: '800' },
  emptyState: { padding: '40px', background: '#fafafa', borderRadius: '16px', textAlign: 'center', border: '1px dashed #ddd' },

  rowActions: { display: 'flex', gap: '6px', justifyContent: 'center' },
  actionBtn: { width: '32px', height: '32px', borderRadius: '8px', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #eee', color: '#999', cursor: 'pointer' },
  actionBtnSmall: { width: '24px', height: '24px', borderRadius: '6px', background: '#fcfcfc', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #eee', color: '#bbb', cursor: 'pointer' },
  actionBtnPrimary: { width: '32px', height: '32px', borderRadius: '8px', background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', color: '#fff', cursor: 'pointer' },
  
  footer: { marginTop: '64px', display: 'flex', justifyContent: 'flex-end', padding: '32px 0 0 0', borderTop: '1px solid #f5f5f5' }
};

export default AcademicYear;

