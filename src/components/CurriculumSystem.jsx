import React, { useState } from 'react';
import { Plus, Minus, Calendar as CalendarIcon, ChevronDown } from 'lucide-react';

const defaultGrades = [true, true, true, true, true, true];

const CurriculumSystem = () => {
  const [coreSubjects, setCoreSubjects] = useState([
    { name: 'Mathematics', lh: '5', mins: '40', grades: [...defaultGrades] },
    { name: 'English', lh: '4', mins: '40', grades: [...defaultGrades] }
  ]);
  const [electiveSubjects, setElectiveSubjects] = useState([
    { name: 'Mandarin', lh: '2', mins: '35', grades: [false, false, false, true, true, true] },
    { name: 'Robotics', lh: '2', mins: '45', grades: [false, false, false, true, true, true] }
  ]);
  const [specialSubjects, setSpecialSubjects] = useState([
    { name: 'Choir', lh: '1', mins: '60', grades: [true, true, true, false, false, false] },
    { name: 'Basketball', lh: '2', mins: '60', grades: [false, false, false, true, true, true] }
  ]);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const addSubject = (setter, list) => setter([...list, { name: '', lh: '', mins: '40', grades: [...defaultGrades] }]);
  const removeSubject = (setter, list, index) => setter(list.filter((_, i) => i !== index));
  const updateSubject = (setter, list, index, field, value) => {
    const next = [...list];
    next[index][field] = value;
    setter(next);
  };

  const SubjectSection = ({ title, subjects, setter }) => (
    <div style={{...styles.subjectTypeGroup, marginTop: title === 'Core Subjects' ? 0 : '48px'}}>
      <h4 style={styles.sectionSubTitle}>{title}</h4>
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.thSubject}>Subject Name</th>
              <th style={styles.thNumber}>LH / Wk</th>
              <th style={styles.thNumber}>Mins / LH</th>
              {[1, 2, 3, 4, 5, 6].map(g => (
                <th key={g} style={styles.thCheck}>G-{g}</th>
              ))}
              <th style={styles.thAction}></th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((sub, idx) => (
              <tr key={idx} style={styles.tr}>
                <td style={styles.td}>
                  <input 
                    style={styles.subjectInput} 
                    value={sub.name} 
                    placeholder="Enter subject name..." 
                    onChange={(e) => updateSubject(setter, subjects, idx, 'name', e.target.value)} 
                  />
                </td>
                <td style={styles.tdCenter}>
                  <input 
                    style={styles.miniInput} 
                    value={sub.lh} 
                    onChange={(e) => updateSubject(setter, subjects, idx, 'lh', e.target.value)} 
                  />
                </td>
                <td style={styles.tdCenter}>
                  <input 
                    style={styles.miniInput} 
                    value={sub.mins} 
                    onChange={(e) => updateSubject(setter, subjects, idx, 'mins', e.target.value)} 
                  />
                </td>
                {sub.grades.map((checked, gIdx) => (
                  <td key={gIdx} style={styles.tdCenter}>
                    <input 
                      type="checkbox" 
                      style={styles.checkbox} 
                      checked={checked} 
                      onChange={() => {
                        const next = [...subjects];
                        next[idx].grades[gIdx] = !checked;
                        setter(next);
                      }} 
                    />
                  </td>
                ))}
                <td style={styles.tdAction}>
                  <div style={styles.rowActions}>
                    {idx === subjects.length - 1 && (
                      <button style={styles.actionBtnPrimary} onClick={() => addSubject(setter, subjects)}>
                        <Plus size={14} />
                      </button>
                    )}
                    <button style={styles.actionBtnSmall} onClick={() => removeSubject(setter, subjects, idx)}>
                      <Minus size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="fade-in" style={{paddingBottom: '40px'}}>
      
      {/* Top Header Row with Step Indicator */}
      <div style={styles.headerRow}>
        <h3 style={styles.subTitle}>Subject & Curriculum Configuration</h3>
        <div style={styles.stepContainer}>
          <div style={{...styles.step, ...styles.activeStep}}>Curriculum 01</div>
          <div style={styles.step}>Curriculum 02</div>
          <div style={styles.addStep}><Plus size={14} /></div>
        </div>
      </div>

      <div style={styles.formGrid}>
        <div style={{...styles.fieldGroup, flex: 2}}>
          <label style={styles.label}>Template Name</label>
          <input style={styles.input} defaultValue="Kurikulum Merdeka (Primary)" />
        </div>

        <div style={{...styles.fieldGroup, flex: 1.5}}>
          <label style={styles.label}>Term Structure</label>
          <div style={styles.selectWrapper}>
            <select style={styles.select}>
              <option>Semester (2 Terms)</option>
              <option>Quarter (4 Terms)</option>
              <option>Trimester (3 Terms)</option>
              <option>Annual (1 Term)</option>
            </select>
            <ChevronDown size={14} style={styles.selectIcon} />
          </div>
        </div>

        <div style={{...styles.fieldGroup, flex: 2}}>
          <label style={styles.label}>Implementation Period</label>
          <div style={styles.dateRangeRow}>
            <div style={styles.dateInputWrapper} onClick={() => setShowDatePicker(!showDatePicker)}>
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

      <div className="section-divider" style={{margin: '40px 0'}} />

      {/* Subject Management Container */}
      <div style={styles.subjectContainer}>
        <SubjectSection title="Core Subjects" subjects={coreSubjects} setter={setCoreSubjects} />
        <SubjectSection title="Elective Subjects" subjects={electiveSubjects} setter={setElectiveSubjects} />
        <SubjectSection title="Special Subjects" subjects={specialSubjects} setter={setSpecialSubjects} />
      </div>

      <div style={styles.footer}>
        <button className="btn-ghost" style={{width: '120px'}}>Discard</button>
        <button className="btn-primary" style={{width: '150px', marginLeft: '12px'}}>Save Config</button>
      </div>
    </div>
  );
};

const styles = {
  headerRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' },
  subTitle: { fontSize: '18px', fontWeight: '800', color: '#333', margin: 0 },
  sectionSubTitle: { fontSize: '14px', fontWeight: '800', color: '#bbb', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #f5f5f5', paddingBottom: '12px', marginBottom: '20px' },

  stepContainer: { display: 'flex', gap: '8px' },
  step: { padding: '8px 16px', borderRadius: '24px', border: '1px solid #eee', background: '#fff', color: '#999', fontSize: '13px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' },
  activeStep: { background: '#333', color: '#fff', borderColor: '#333' },
  addStep: { width: '34px', height: '34px', borderRadius: '50%', background: '#fafafa', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999', cursor: 'pointer', border: '1px solid #eee', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' },

  formGrid: { display: 'flex', gap: '32px', alignItems: 'flex-end' },
  fieldGroup: { display: 'flex', flexDirection: 'column', gap: '10px' },
  label: { fontSize: '12px', fontWeight: '800', color: '#bbb', textTransform: 'uppercase', letterSpacing: '0.05em' },
  input: { padding: '12px 16px', borderRadius: '10px', border: '1px solid #f0f0f0', background: '#fff', color: '#333', outline: 'none', fontSize: '14px', fontWeight: '600', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' },
  
  selectWrapper: { position: 'relative', display: 'flex' },
  select: { width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #f0f0f0', background: '#fff', appearance: 'none', outline: 'none', color: '#333', fontSize: '14px', fontWeight: '600', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' },
  selectIcon: { position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#bbb' },

  dateRangeRow: { display: 'flex', alignItems: 'center', gap: '16px' },
  dateInputWrapper: { display: 'flex', alignItems: 'center', background: '#fff', border: '1px solid #f0f0f0', borderRadius: '10px', padding: '0 16px', cursor: 'pointer', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' },
  dateInput: { border: 'none', background: 'transparent', padding: '12px 0', width: '90px', outline: 'none', color: '#333', fontSize: '14px', fontWeight: '600' },
  dateIcon: { color: '#bbb' },
  dateSeparator: { color: '#bbb', fontSize: '14px', fontWeight: '800' },

  subjectContainer: { display: 'flex', flexDirection: 'column' },
  subjectTypeGroup: { display: 'flex', flexDirection: 'column' },
  
  tableWrapper: { background: '#fff', borderRadius: '16px', border: '1px solid #f0f0f0', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' },
  table: { width: '100%', borderCollapse: 'collapse' },
  thSubject: { textAlign: 'left', padding: '14px 20px', fontSize: '11px', color: '#bbb', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', background: '#fcfcfc', borderBottom: '1px solid #f0f0f0' },
  thNumber: { textAlign: 'center', padding: '14px 10px', fontSize: '11px', color: '#bbb', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', background: '#fcfcfc', width: '90px', borderBottom: '1px solid #f0f0f0' },
  thCheck: { textAlign: 'center', padding: '14px 5px', fontSize: '11px', color: '#bbb', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', background: '#fcfcfc', width: '60px', borderBottom: '1px solid #f0f0f0' },
  thAction: { textAlign: 'right', padding: '14px 24px', fontSize: '11px', background: '#fcfcfc', width: '100px', borderBottom: '1px solid #f0f0f0' },
  
  tr: { borderBottom: '1px solid #f5f5f5' },
  td: { padding: '12px 20px' },
  tdCenter: { padding: '12px 5px', textAlign: 'center' },
  tdAction: { padding: '12px 24px', textAlign: 'right' },
  
  subjectInput: { width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #eee', background: '#fff', fontSize: '14px', fontWeight: '600', outline: 'none' },
  miniInput: { width: '60px', padding: '10px 0', borderRadius: '8px', border: '1px solid #eee', background: '#fff', fontSize: '14px', fontWeight: '600', outline: 'none', textAlign: 'center' },
  checkbox: { width: '16px', height: '16px', cursor: 'pointer', accentColor: '#333' },
  
  rowActions: { display: 'flex', gap: '6px', justifyContent: 'flex-end' },
  actionBtnSmall: { width: '32px', height: '32px', borderRadius: '8px', background: '#fcfcfc', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #eee', color: '#bbb', cursor: 'pointer' },
  actionBtnPrimary: { width: '32px', height: '32px', borderRadius: '8px', background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', color: '#fff', cursor: 'pointer' },
  
  footer: { marginTop: '64px', display: 'flex', justifyContent: 'flex-end', padding: '32px 0 0 0', borderTop: '1px solid #f0f0f0' }
};

export default CurriculumSystem;

