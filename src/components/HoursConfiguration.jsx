import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const HoursConfiguration = () => {
  const [applyPerLevel, setApplyPerLevel] = useState(true);

  // Reusable helpers
  const FormLabel = ({ children, indent = 0 }) => (
    <label style={{ ...styles.formLabel, paddingLeft: `${indent}px` }}>{children}</label>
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

  return (
    <div className="fade-in" style={{paddingBottom: '40px'}}>
      
      {/* Global Configuration */}
      <h3 style={styles.subTitle}>Global Time Settings</h3>
      <div style={styles.configGroup}>
        <div style={styles.fieldGroup}>
          <FormLabel>Term Format</FormLabel>
          <div style={{ flex: 1, maxWidth: '400px' }}>
            <CustomSelect value="Semester" options={['Semester', 'Quarter', 'Trimester', 'Annual']} />
          </div>
        </div>
        <div style={styles.fieldGroup}>
          <FormLabel>Effective Weeks per Term</FormLabel>
          <div style={{ flex: 1, maxWidth: '400px' }}>
            <CustomSelect value="18 Weeks" options={['16 Weeks', '17 Weeks', '18 Weeks', '20 Weeks', '22 Weeks']} />
          </div>
        </div>
        <div style={styles.fieldGroup}>
          <FormLabel>School Days per Week</FormLabel>
          <div style={{ flex: 1, maxWidth: '400px' }}>
            <CustomSelect value="5 Days (Mon-Fri)" options={['5 Days (Mon-Fri)', '6 Days (Mon-Sat)']} />
          </div>
        </div>
        
        <div style={{...styles.fieldGroup, marginTop: '16px', background: '#fafafa', padding: '20px', borderRadius: '12px', border: '1px solid #f0f0f0', maxWidth: '600px'}}>
          <div style={{display: 'flex', flexDirection: 'column', flex: 1}}>
             <span style={{fontSize: '13px', fontWeight: '700', color: '#333'}}>Apply per Level</span>
             <span style={{fontSize: '12px', color: '#999', marginTop: '4px'}}>Configure separate time allocations for each educational level.</span>
          </div>
          <label className="switch">
            <input type="checkbox" checked={applyPerLevel} onChange={e => setApplyPerLevel(e.target.checked)} />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      <div className="section-divider" style={{margin: '40px 0'}} />

      {/* Hours per Level */}
      <h3 style={styles.subTitle}>Hours Allocation</h3>
      {applyPerLevel ? (
        <div style={styles.levelCardContainer}>
          {/* Primary School */}
          <div style={styles.levelCard}>
            <div style={styles.levelHeader}>Primary School</div>
            <div style={styles.levelBody}>
              <div style={styles.fieldGroup}>
                <FormLabel indent={0}>Meetings per Day</FormLabel>
                <div style={{ flex: 1 }}>
                  <CustomSelect value="8 Sessions" options={['6 Sessions', '7 Sessions', '8 Sessions', '9 Sessions', '10 Sessions']} />
                </div>
              </div>
              <div style={styles.fieldGroup}>
                <FormLabel indent={0}>Duration per JP</FormLabel>
                <div style={{ flex: 1 }}>
                  <CustomSelect value="35 Minutes" options={['30 Minutes', '35 Minutes', '40 Minutes', '45 Minutes']} />
                </div>
              </div>
              <div style={styles.fieldGroup}>
                <FormLabel indent={0}>Break Duration</FormLabel>
                <div style={{ flex: 1 }}>
                  <CustomSelect value="15 Minutes" options={['10 Minutes', '15 Minutes', '20 Minutes', '30 Minutes']} />
                </div>
              </div>
              <div style={{height: '1px', background: '#f5f5f5', margin: '8px 0'}} />
              <div style={styles.fieldGroup}>
                <FormLabel indent={0}>Total JP per Week</FormLabel>
                <div style={{ flex: 1 }}>
                  <CustomSelect value="40 JP" options={['30 JP', '35 JP', '36 JP', '40 JP', '42 JP']} />
                </div>
              </div>
              <div style={styles.fieldGroup}>
                <FormLabel indent={0}>Total Hours per Term</FormLabel>
                <div style={{ flex: 1 }}>
                  <CustomSelect value="420 Hours" options={['360 Hours', '380 Hours', '400 Hours', '420 Hours', '450 Hours']} />
                </div>
              </div>
            </div>
          </div>

          {/* Junior High School */}
          <div style={styles.levelCard}>
            <div style={styles.levelHeader}>Junior High School</div>
            <div style={styles.levelBody}>
              <div style={styles.fieldGroup}>
                <FormLabel indent={0}>Meetings per Day</FormLabel>
                <div style={{ flex: 1 }}>
                  <CustomSelect value="10 Sessions" options={['8 Sessions', '9 Sessions', '10 Sessions', '11 Sessions', '12 Sessions']} />
                </div>
              </div>
              <div style={styles.fieldGroup}>
                <FormLabel indent={0}>Duration per JP</FormLabel>
                <div style={{ flex: 1 }}>
                  <CustomSelect value="40 Minutes" options={['35 Minutes', '40 Minutes', '45 Minutes', '50 Minutes']} />
                </div>
              </div>
              <div style={styles.fieldGroup}>
                <FormLabel indent={0}>Break Duration</FormLabel>
                <div style={{ flex: 1 }}>
                  <CustomSelect value="15 Minutes" options={['10 Minutes', '15 Minutes', '20 Minutes', '30 Minutes']} />
                </div>
              </div>
              <div style={{height: '1px', background: '#f5f5f5', margin: '8px 0'}} />
              <div style={styles.fieldGroup}>
                <FormLabel indent={0}>Total JP per Week</FormLabel>
                <div style={{ flex: 1 }}>
                  <CustomSelect value="46 JP" options={['40 JP', '42 JP', '44 JP', '46 JP', '48 JP']} />
                </div>
              </div>
              <div style={styles.fieldGroup}>
                <FormLabel indent={0}>Total Hours per Term</FormLabel>
                <div style={{ flex: 1 }}>
                  <CustomSelect value="540 Hours" options={['480 Hours', '500 Hours', '520 Hours', '540 Hours', '560 Hours']} />
                </div>
              </div>
            </div>
          </div>

          {/* Senior High School */}
          <div style={styles.levelCard}>
            <div style={styles.levelHeader}>Senior High School</div>
            <div style={styles.levelBody}>
              <div style={styles.fieldGroup}>
                <FormLabel indent={0}>Meetings per Day</FormLabel>
                <div style={{ flex: 1 }}>
                  <CustomSelect value="10 Sessions" options={['8 Sessions', '9 Sessions', '10 Sessions', '11 Sessions', '12 Sessions']} />
                </div>
              </div>
              <div style={styles.fieldGroup}>
                <FormLabel indent={0}>Duration per JP</FormLabel>
                <div style={{ flex: 1 }}>
                  <CustomSelect value="45 Minutes" options={['40 Minutes', '45 Minutes', '50 Minutes', '60 Minutes']} />
                </div>
              </div>
              <div style={styles.fieldGroup}>
                <FormLabel indent={0}>Break Duration</FormLabel>
                <div style={{ flex: 1 }}>
                  <CustomSelect value="15 Minutes" options={['10 Minutes', '15 Minutes', '20 Minutes', '30 Minutes']} />
                </div>
              </div>
              <div style={{height: '1px', background: '#f5f5f5', margin: '8px 0'}} />
              <div style={styles.fieldGroup}>
                <FormLabel indent={0}>Total JP per Week</FormLabel>
                <div style={{ flex: 1 }}>
                  <CustomSelect value="50 JP" options={['44 JP', '46 JP', '48 JP', '50 JP', '52 JP']} />
                </div>
              </div>
              <div style={styles.fieldGroup}>
                <FormLabel indent={0}>Total Hours per Term</FormLabel>
                <div style={{ flex: 1 }}>
                  <CustomSelect value="600 Hours" options={['540 Hours', '560 Hours', '580 Hours', '600 Hours', '630 Hours']} />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{...styles.configGroup, maxWidth: '600px'}}>
          <div style={styles.fieldGroup}>
            <FormLabel>Meetings per Day</FormLabel>
            <div style={{ flex: 1 }}>
              <CustomSelect value="10 Sessions" options={['6 Sessions', '8 Sessions', '10 Sessions', '12 Sessions']} />
            </div>
          </div>
          <div style={styles.fieldGroup}>
            <FormLabel>Duration per JP</FormLabel>
            <div style={{ flex: 1 }}>
              <CustomSelect value="45 Minutes" options={['30 Minutes', '35 Minutes', '40 Minutes', '45 Minutes', '50 Minutes', '60 Minutes']} />
            </div>
          </div>
          <div style={styles.fieldGroup}>
            <FormLabel>Break Duration</FormLabel>
            <div style={{ flex: 1 }}>
              <CustomSelect value="15 Minutes" options={['10 Minutes', '15 Minutes', '20 Minutes', '30 Minutes']} />
            </div>
          </div>
          <div style={{height: '1px', background: '#f5f5f5', margin: '8px 0'}} />
          <div style={styles.fieldGroup}>
            <FormLabel>Total JP per Week</FormLabel>
            <div style={{ flex: 1 }}>
              <CustomSelect value="46 JP" options={['30 JP', '36 JP', '40 JP', '42 JP', '46 JP', '50 JP']} />
            </div>
          </div>
          <div style={styles.fieldGroup}>
            <FormLabel>Total Hours per Term</FormLabel>
            <div style={{ flex: 1 }}>
              <CustomSelect value="540 Hours" options={['400 Hours', '450 Hours', '500 Hours', '540 Hours', '600 Hours']} />
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={styles.footer}>
        <button className="btn-ghost" style={{ width: '120px' }}>Discard</button>
        <button className="btn-primary" style={{ width: '150px', marginLeft: '12px' }}>Save Configuration</button>
      </div>
    </div>
  );
};

const styles = {
  subTitle: { fontSize: '18px', fontWeight: '800', color: '#333', marginBottom: '32px' },
  configGroup: { display: 'flex', flexDirection: 'column', gap: '24px' },
  
  fieldGroup: { display: 'flex', alignItems: 'center', gap: '20px' },
  formLabel: { width: '200px', fontSize: '13px', fontWeight: '700', color: '#666', flexShrink: 0 },
  
  selectWrapper: { position: 'relative', display: 'flex' },
  select: { width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #f0f0f0', background: '#fff', appearance: 'none', outline: 'none', fontSize: '14px', fontWeight: '600', color: '#333', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' },
  selectIcon: { position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#bbb' },
  
  levelCardContainer: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '32px' },
  levelCard: { border: '1px solid #f0f0f0', borderRadius: '16px', overflow: 'hidden', background: '#fff', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' },
  levelHeader: { fontSize: '14px', padding: '16px 24px', background: '#fcfcfc', color: '#333', fontWeight: '800', borderBottom: '1px solid #f5f5f5' },
  levelBody: { display: 'flex', flexDirection: 'column', gap: '20px', padding: '24px' },
  
  footer: { display: 'flex', justifyContent: 'flex-end', marginTop: '64px', padding: '32px 0 0 0', borderTop: '1px solid #f0f0f0' },
};

export default HoursConfiguration;
