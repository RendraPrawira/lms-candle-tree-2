import React, { useState } from 'react';
import { Plus, Minus, ChevronDown } from 'lucide-react';

const SchoolInfo = ({ levels, setLevels }) => {
  const [branches, setBranches] = useState(['Candle Tree School Jelupang']);

  const addBranch = () => setBranches([...branches, '']);
  const removeBranch = (index) => setBranches(branches.filter((_, i) => i !== index));

  const addLevel = () => setLevels([...levels, { name: '', type: 'Primary School' }]);
  const removeLevel = (index) => setLevels(levels.filter((_, i) => i !== index));

  const levelTypes = ['Playgroup', 'Kindergarten', 'Primary School', 'Junior High School', 'High School'];

  return (
    <div className="fade-in" style={{paddingBottom: '40px'}}>
      
      {/* Top Section: Basic & Logo */}
      <h3 style={styles.subTitle}>Identity & Branding</h3>
      <div style={styles.topRow}>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: '24px'}}>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>School Name</label>
            <input style={styles.input} defaultValue="Candle Tree School" />
          </div>

          <div style={{...styles.fieldGroup, alignItems: 'flex-start'}}>
            <label style={{...styles.label, paddingTop: '12px'}}>Branch Schools</label>
            <div style={styles.branchContainer}>
              {branches.map((branch, index) => (
                <div key={index} style={styles.dynamicRow}>
                  <input 
                    style={styles.input} 
                    value={branch} 
                    onChange={(e) => {
                      const newBranches = [...branches];
                      newBranches[index] = e.target.value;
                      setBranches(newBranches);
                    }}
                  />
                  <div style={styles.rowActions}>
                    {index === branches.length - 1 && (
                      <button style={styles.actionBtnPrimary} onClick={addBranch}>
                        <Plus size={14} />
                      </button>
                    )}
                    <button style={styles.actionBtnSmall} onClick={() => removeBranch(index)}>
                      <Minus size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Logo Upload Area */}
        <div style={styles.logoUploadWrapper}>
           <div style={styles.logoPlaceholder}>
              <div style={styles.logoCircle}>
                 <span style={{fontSize: '11px', fontWeight: '700', color: '#bbb', textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'center', padding: '0 10px'}}>Upload Logo</span>
              </div>
              <button style={styles.uploadBtn}>Change Logo</button>
           </div>
        </div>
      </div>

      <div className="section-divider" style={{margin: '40px 0'}} />

      {/* Grid for Contact & Education Info */}
      <div style={styles.infoGrid}>
        {/* Left: Contact Info */}
        <div style={styles.gridSection}>
          <h3 style={styles.subTitle}>Contact Information</h3>
          
          <div style={styles.vFieldGroup}>
            <label style={styles.smallLabel}>Headquarters Address</label>
            <textarea 
              style={{...styles.input, height: '120px', paddingTop: '16px', resize: 'none'}} 
              defaultValue="Jl. Education Boulevard No. 15, Serpong, Tangerang Selatan, Indonesia" 
            />
          </div>

          <div style={styles.vFieldGroup}>
            <label style={styles.smallLabel}>Official Website URL</label>
            <input style={styles.input} defaultValue="www.candletreeschool.com" />
          </div>

          <div style={styles.vFieldGroup}>
            <label style={styles.smallLabel}>General Inquiry E-mail</label>
            <input style={styles.input} defaultValue="info@candletreeschool.sch.id" />
          </div>

          <div style={styles.vFieldGroup}>
            <label style={styles.smallLabel}>Primary Bank Account Tracker</label>
            <input style={styles.input} defaultValue="127418925810924" />
          </div>
        </div>

        {/* Right: Education Levels */}
        <div style={styles.gridSection}>
          <h3 style={styles.subTitle}>Educational Offerings</h3>
          
          <div style={styles.levelContainer}>
            {levels.length > 0 && (
              <div style={styles.sectionHeaderRow}>
                <div style={{flex: 1}}><span style={styles.columnHeader}>Level Category</span></div>
                <div style={{flex: 2}}><span style={styles.columnHeader}>Display Name</span></div>
                <div style={{width: '74px'}}></div>
              </div>
            )}
            <div style={styles.levelRows}>
              {levels.map((level, index) => (
                <div key={index} style={styles.dynamicRow}>
                  <div style={{position: 'relative', flex: 1}}>
                    <select
                      style={{...styles.select, width: '100%'}}
                      value={level.type}
                      onChange={(e) => {
                        const newLevels = [...levels];
                        newLevels[index].type = e.target.value;
                        setLevels(newLevels);
                      }}
                    >
                      {levelTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                    <ChevronDown size={14} style={styles.selectIcon} />
                  </div>
                  <input 
                    style={{...styles.input, flex: 2}} 
                    placeholder="e.g. SDS Candle Tree"
                    value={level.name} 
                    onChange={(e) => {
                      const newLevels = [...levels];
                      newLevels[index].name = e.target.value;
                      setLevels(newLevels);
                    }}
                  />
                  <div style={styles.rowActions}>
                    {index === levels.length - 1 && (
                      <button style={styles.actionBtnPrimary} onClick={addLevel}>
                        <Plus size={14} />
                      </button>
                    )}
                    <button style={styles.actionBtnSmall} onClick={() => removeLevel(index)}>
                      <Minus size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={styles.footer}>
        <button className="btn-ghost" style={{width: '120px'}}>Discard</button>
        <button className="btn-primary" style={{width: '150px', marginLeft: '12px'}}>Save Identity</button>
      </div>
    </div>
  );
};

const styles = {
  subTitle: { fontSize: '18px', fontWeight: '800', color: '#333', marginBottom: '24px' },
  topRow: { display: 'flex', gap: '60px', marginBottom: '10px' },
  
  fieldGroup: { display: 'flex', alignItems: 'center', gap: '24px' },
  vFieldGroup: { display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' },
  
  label: { width: '160px', fontSize: '13px', fontWeight: '700', color: '#666' },
  smallLabel: { fontSize: '12px', fontWeight: '800', color: '#bbb', textTransform: 'uppercase', letterSpacing: '0.05em' },
  
  input: { flex: 1, padding: '12px 16px', borderRadius: '10px', border: '1px solid #f0f0f0', background: '#fff', color: '#333', outline: 'none', fontSize: '14px', fontWeight: '600', transition: 'border-color 0.2s', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' },
  select: { width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #f0f0f0', background: '#fff', appearance: 'none', outline: 'none', color: '#333', fontSize: '14px', fontWeight: '600', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' },
  selectIcon: { position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#bbb' },
  
  logoUploadWrapper: { width: '240px', flexShrink: 0 },
  logoPlaceholder: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', padding: '32px 24px', background: '#fff', borderRadius: '16px', border: '1px dashed #ddd', textAlign: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' },
  logoCircle: { width: '120px', height: '120px', borderRadius: '50%', background: '#fafafa', border: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  uploadBtn: { fontSize: '12px', color: '#333', fontWeight: '700', padding: '8px 24px', background: '#f5f5f5', border: '1px solid #eee', borderRadius: '20px', cursor: 'pointer' },

  infoGrid: { display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(400px, 1fr)', gap: '80px' },
  gridSection: { display: 'flex', flexDirection: 'column' },
  
  branchContainer: { flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' },
  levelContainer: { display: 'flex', flexDirection: 'column', background: '#fff', padding: '24px', borderRadius: '16px', border: '1px solid #f0f0f0', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' },
  sectionHeaderRow: { display: 'flex', alignItems: 'center', marginBottom: '16px', gap: '12px' },
  columnHeader: { fontSize: '11px', fontWeight: '800', color: '#bbb', textTransform: 'uppercase', letterSpacing: '0.05em' },
  
  levelRows: { display: 'flex', flexDirection: 'column', gap: '16px' },
  dynamicRow: { display: 'flex', alignItems: 'center', gap: '12px' },
  rowActions: { display: 'flex', gap: '6px', minWidth: '74px', justifyContent: 'flex-end' },
  actionBtnSmall: { width: '32px', height: '32px', borderRadius: '8px', background: '#fcfcfc', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #eee', color: '#bbb', cursor: 'pointer' },
  actionBtnPrimary: { width: '32px', height: '32px', borderRadius: '8px', background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', color: '#fff', cursor: 'pointer' },
  
  footer: { marginTop: '64px', display: 'flex', justifyContent: 'flex-end', padding: '32px 0 0 0', borderTop: '1px solid #f5f5f5' }
};

export default SchoolInfo;
