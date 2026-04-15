import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Check, Plus, Minus, ChevronLeft } from 'lucide-react';

const GradingSystem = () => {
  const [showSubjectDropdown, setShowSubjectDropdown] = useState(false);
  const [selectedSubjects, setSelectedSubjects] = useState(['Mathematics']);
  const [allowDecimal, setAllowDecimal] = useState(false);
  const [enableRemedial, setEnableRemedial] = useState(false);
  const [enableDueDate, setEnableDueDate] = useState(true);
  const [allowLate, setAllowLate] = useState(true);
  const [gradingType, setGradingType] = useState('Percentage-Based Grading');
  
  // NEW STATE: Manage sub-page navigation
  const [showTemplate, setShowTemplate] = useState(false);
  const [templateSteps, setTemplateSteps] = useState([
    { id: 1, name: 'Standard Template' },
    { id: 2, name: 'Midterm Template' }
  ]);
  const [activeTemplateId, setActiveTemplateId] = useState(1);
  const [selectedTemplateId, setSelectedTemplateId] = useState(1);
  
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowSubjectDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Helper Components
  const SectionHeader = ({ title }) => (
    <h3 style={styles.sectionHeader}>{title}</h3>
  );

  const FormLabel = ({ children, width = '200px' }) => (
    <label style={{ ...styles.formLabel, width }}>{children}</label>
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

  const CalcRuleRow = ({ label, items = '4', weight = '10%' }) => (
    <div style={styles.calcRow}>
      <span style={styles.calcLabel}>{label}</span>
      <div style={styles.calcInputs}>
        <div style={styles.miniInputGroup}>
          <CustomSelect width="74px" value={items} options={['1', '2', '3', '4']} />
          <span style={styles.calcText}>Item(s)</span>
        </div>
        <div style={styles.miniInputGroup}>
          <CustomSelect width="84px" value={weight} options={['10%', '15%', '20%', '50%']} />
          <span style={styles.calcText}>Weight(s)</span>
        </div>
      </div>
    </div>
  );

  if (showTemplate) {
    return (
      <div className="fade-in" style={{paddingBottom: '40px'}}>
        <div style={styles.innerContent}>
          
          <div style={styles.templateHeaderRow}>
            <button style={styles.backBtn} onClick={() => setShowTemplate(false)}>
              <ChevronLeft size={18} />
            </button>
            <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: '#333', margin: 0 }}>
              Grading Configuration Template
            </h2>
          </div>

          {/* Step Indicator */}
          <div style={styles.stepContainer}>
            {templateSteps.map((step, idx) => (
              <div 
                key={step.id} 
                style={{...styles.step, ...(activeTemplateId === step.id ? styles.activeStep : {})}}
                onClick={() => setActiveTemplateId(step.id)}
              >
                Template {idx + 1}
              </div>
            ))}
            <div style={styles.addStep} onClick={() => {
              const nextId = Math.max(...templateSteps.map(t => t.id)) + 1;
              setTemplateSteps([...templateSteps, { id: nextId, name: `Template ${nextId}` }]);
              setActiveTemplateId(nextId);
            }}>
              <Plus size={14} />
            </div>
          </div>

          {/* Template Identity */}
          <div style={{...styles.fieldGroup, marginBottom: '40px', maxWidth: '600px'}}>
             <label style={styles.mainLabel}>Active Template Name</label>
             <input 
                style={styles.input} 
                value={templateSteps.find(t => t.id === activeTemplateId)?.name || ''} 
                onChange={(e) => {
                   setTemplateSteps(templateSteps.map(t => t.id === activeTemplateId ? {...t, name: e.target.value} : t));
                }}
                placeholder="Enter template name..."
             />
          </div>

          {/* Vertical Layout */}
          <div style={styles.templateLayout}>
            
            {/* Calculation Rule */}
            <div style={{maxWidth: '800px'}}>
              <SectionHeader title="Calculation Rule" />
              <div style={styles.calcList}>
                <CalcRuleRow label="Homework" items="4" weight="10%" />
                <CalcRuleRow label="Exercise" items="4" weight="10%" />
                <CalcRuleRow label="Quiz" items="4" weight="10%" />
                <CalcRuleRow label="Exam" items="2" weight="15%" />
                <CalcRuleRow label="Midterm Exam" items="1" weight="15%" />
                <CalcRuleRow label="Practical Exam" items="1" weight="20%" />
                <CalcRuleRow label="Final Exam" items="1" weight="20%" />
              </div>
            </div>

            <div className="section-divider" style={{margin: '40px 0'}} />

            {/* Configuration */}
            <div>
              <SectionHeader title="Standard Configuration" />
              <div style={styles.vFormStack}>
                
                {gradingType === 'Percentage-Based Grading' && (
                  <>
                    <div style={styles.fieldGroup}>
                      <FormLabel>Maximum Score</FormLabel>
                      <div style={{ width: '240px' }}><CustomSelect value="100" options={['100', '90']} /></div>
                    </div>
                    <div style={styles.fieldGroup}>
                      <FormLabel>Minimum Passing Grade</FormLabel>
                      <div style={{ width: '240px' }}><CustomSelect value="75" options={['75', '70']} /></div>
                    </div>
                    <div style={styles.fieldGroup}>
                      <FormLabel>Score Rounding Rule</FormLabel>
                      <div style={{ width: '240px' }}><CustomSelect value="Standard rounding" options={['Standard rounding', 'Round up']} /></div>
                    </div>
                    <div style={styles.fieldGroup}>
                      <FormLabel>Allow Decimal Places</FormLabel>
                      <label className="switch">
                        <input type="checkbox" checked={allowDecimal} onChange={e => setAllowDecimal(e.target.checked)} />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </>
                )}

                {gradingType === 'Letter-Based Grading' && (
                  <>
                    <div style={styles.scaleGrid}>
                      <div style={styles.sectionHeaderRow}>
                        <div style={{width: '90px'}}><span style={styles.columnHeader}>Grade</span></div>
                        <div style={{flex: 1, maxWidth: '240px'}}><span style={styles.columnHeader}>Definition</span></div>
                        <div style={{width: '90px'}}><span style={styles.columnHeader}>GPA Point</span></div>
                        <div style={{width: '80px'}}></div>
                      </div>
                      {[
                        {grade: 'A', desc: 'Excellent', gpa: '4.0'},
                        {grade: 'B', desc: 'Good', gpa: '3.0'}
                      ].map((s, idx, arr) => (
                        <div key={idx} style={styles.scaleRowFlat}>
                          <div style={{width: '90px'}}><CustomSelect value={s.grade} options={['A','B','C']} /></div>
                          <div style={{flex: 1, maxWidth: '240px'}}><CustomSelect value={s.desc} options={['Excellent','Good']} /></div>
                          <div style={{width: '90px'}}><CustomSelect value={s.gpa} options={['4.0','3.7']} /></div>
                          <div style={styles.rowActions}>
                            {idx === arr.length - 1 && (
                              <button style={styles.actionBtnPrimary}>
                                <Plus size={14} />
                              </button>
                            )}
                            <button style={styles.actionBtn}>
                              <Minus size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="section-divider" style={{margin: '12px 0', maxWidth: '500px'}} />
                    <div style={styles.fieldGroup}>
                      <FormLabel>Calculation Method</FormLabel>
                      <div style={{ width: '240px' }}><CustomSelect value="Teacher assigns" options={['Teacher assigns', 'Automatic']} /></div>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="section-divider" style={{margin: '40px 0'}} />

            {/* Side-by-Side Policies */}
            <div style={styles.policyGrid}>
              {/* Remedial System */}
              <div style={styles.gridSection}>
                <SectionHeader title="Remedial Policy" />
                <div style={styles.vFormStack}>
                  <div style={styles.fieldGroup}>
                    <FormLabel width="160px">Enable Remedial</FormLabel>
                    <label className="switch">
                      <input type="checkbox" checked={enableRemedial} onChange={e => setEnableRemedial(e.target.checked)} />
                      <span className="slider"></span>
                    </label>
                  </div>
                  {enableRemedial && (
                    <>
                      <div style={styles.fieldGroup}>
                        <FormLabel width="160px">Eligibility</FormLabel>
                        <div style={{ width: '220px' }}><CustomSelect value="Below Minimum Score" options={['Below Minimum Score', 'Below Average']} /></div>
                      </div>
                      <div style={styles.fieldGroup}>
                        <FormLabel width="160px">Max Attempts</FormLabel>
                        <div style={{ width: '220px' }}><CustomSelect value="2" options={['1', '2', '3']} /></div>
                      </div>
                      <div style={styles.fieldGroup}>
                        <FormLabel width="160px">Score Policy</FormLabel>
                        <div style={{ width: '220px' }}><CustomSelect value="Replace Score" options={['Replace Score', 'Weighted Average']} /></div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Due Date System */}
              <div style={styles.gridSection}>
                <SectionHeader title="Submission Policy" />
                <div style={styles.vFormStack}>
                  <div style={styles.fieldGroup}>
                    <FormLabel width="160px">Strict Due Date</FormLabel>
                    <label className="switch">
                      <input type="checkbox" checked={enableDueDate} onChange={e => setEnableDueDate(e.target.checked)} />
                      <span className="slider"></span>
                    </label>
                  </div>

                  <div style={styles.fieldGroup}>
                    <FormLabel width="160px">Allow Late Entry</FormLabel>
                    <label className="switch">
                      <input type="checkbox" checked={allowLate} onChange={e => setAllowLate(e.target.checked)} />
                      <span className="slider"></span>
                    </label>
                  </div>

                  {allowLate && (
                    <div style={styles.fieldGroup}>
                      <FormLabel width="160px">Penalty Rule</FormLabel>
                      <div style={{ width: '220px' }}><CustomSelect value="Percentage Deduction" options={['Percentage Deduction', 'Point Deduction']} /></div>
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>

        <div style={styles.footer}>
           <button className="btn-ghost" style={{width: '120px'}} onClick={() => setShowTemplate(false)}>Discard</button>
           <button className="btn-primary" style={{width: '160px', marginLeft: '12px'}} onClick={() => setShowTemplate(false)}>Apply Template</button>
        </div>
      </div>
    );
  }

  // --- STANDARD VIEW ---
  return (
    <div className="fade-in" style={{paddingBottom: '40px'}}>
      <div style={styles.innerContent}>
        
        {/* Header with Template Button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h3 style={styles.subTitle}>Subject Grading Setup</h3>
          <button 
            style={styles.templateBtnSmall} 
            onClick={() => setShowTemplate(true)}
          >
            Configure Grading Templates
          </button>
        </div>

        {/* Form Inputs Grid */}
        <div style={styles.topSection}>
          <div style={styles.fieldGroup}>
            <label style={styles.mainLabel}>Assign to Subject</label>
            <div style={{ ...styles.selectWrapper, flex: 1, maxWidth: '500px' }} ref={dropdownRef}>
              <div style={{ ...styles.customDisplay, width: '100%' }} onClick={() => setShowSubjectDropdown(!showSubjectDropdown)}>
                <span>{selectedSubjects.join(', ')}</span>
                <ChevronDown size={14} style={styles.selectIcon} />
              </div>
              {showSubjectDropdown && (
                <div className="multi-select-dropdown">
                  {['Mathematics', 'English', 'Science', 'Social', 'Arts', 'Physical Ed'].map(s => (
                    <div key={s} className="dropdown-item" onClick={() => {
                      setSelectedSubjects(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
                    }}>
                      <span>{s}</span>
                      {selectedSubjects.includes(s) && <Check size={14} color="var(--primary)" />}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.mainLabel}>Grading Methodology</label>
            <div style={{ flex: 1, maxWidth: '500px' }}>
              <CustomSelect 
                value={gradingType} 
                options={[
                  'Percentage-Based Grading', 
                  'Letter-Based Grading', 
                  'GPA Based Grading',
                  'Pass/Fail',
                  'Narrative Assessment'
                ]} 
                onChange={setGradingType} 
              />
            </div>
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.mainLabel}>Select Template</label>
            <div style={{ flex: 1, maxWidth: '500px' }}>
              <CustomSelect 
                value={templateSteps.find(t => t.id === selectedTemplateId)?.name || ''} 
                options={templateSteps.map(t => t.name)} 
                onChange={(val) => {
                  const found = templateSteps.find(t => t.name === val);
                  if (found) setSelectedTemplateId(found.id);
                }}
              />
            </div>
          </div>

          <div style={styles.infoRowGrid}>
             <div style={styles.vFieldGroup}>
                <label style={styles.smallLabel}>Period / Week</label>
                <input style={styles.input} defaultValue="5" />
             </div>
             <div style={styles.vFieldGroup}>
                <label style={styles.smallLabel}>Mins / Period</label>
                <input style={styles.input} defaultValue="40" />
             </div>
             <div style={styles.vFieldGroup}>
                <label style={styles.smallLabel}>Unique Code</label>
                <input style={styles.input} defaultValue="GRD-2425-PRM-MATH-A" />
             </div>
          </div>
        </div>

        <div className="section-divider" style={{margin: '40px 0'}} />

        {/* Output Preview */}
        <div style={styles.outputSection}>
          <div style={styles.outputHeader}>
            <span style={styles.outputTitle}>Dynamic Output Preview</span>
            <span style={styles.outputBadge}>{gradingType.toUpperCase()}</span>
          </div>

          <div style={styles.outputGrid}>
            {gradingType === 'Percentage-Based Grading' && (
              <>
                <div style={styles.outputCard}>
                  <span style={styles.outputCardLabel}>Score Range</span>
                  <span style={styles.outputCardValue}>0 — 100</span>
                </div>
                <div style={styles.outputCard}>
                  <span style={styles.outputCardLabel}>Passing Grade</span>
                  <span style={styles.outputCardValue}>75.0</span>
                </div>
                <div style={styles.outputCard}>
                  <span style={styles.outputCardLabel}>Rounding</span>
                  <span style={styles.outputCardValue}>Standard</span>
                </div>
                <div style={styles.outputCard}>
                  <span style={styles.outputCardLabel}>Decimal Support</span>
                  <span style={styles.outputCardValue}>{allowDecimal ? 'Enabled' : 'Disabled'}</span>
                </div>
              </>
            )}

            {gradingType === 'Letter-Based Grading' && (
              <>
                <div style={styles.outputCard}>
                  <span style={styles.outputCardLabel}>Format</span>
                  <span style={styles.outputCardValue}>Alphabetical</span>
                </div>
                <div style={styles.outputCard}>
                  <span style={styles.outputCardLabel}>Passing Grade</span>
                  <span style={styles.outputCardValue}>C (Minimum)</span>
                </div>
                <div style={styles.outputCard}>
                  <span style={styles.outputCardLabel}>Method</span>
                  <span style={styles.outputCardValue}>Teacher Manual</span>
                </div>
              </>
            )}

            {gradingType === 'GPA Based Grading' && (
              <>
                <div style={styles.outputCard}>
                  <span style={styles.outputCardLabel}>Range</span>
                  <span style={styles.outputCardValue}>0.0 — 4.0</span>
                </div>
                <div style={styles.outputCard}>
                  <span style={styles.outputCardLabel}>Passing GPA</span>
                  <span style={styles.outputCardValue}>2.0+</span>
                </div>
                <div style={styles.outputCard}>
                  <span style={styles.outputCardLabel}>Scale</span>
                  <span style={styles.outputCardValue}>A to F</span>
                </div>
              </>
            )}
          </div>

          <div style={styles.summaryBox}>
             <div style={styles.outputSummaryRow}>
               <span style={styles.outputSummaryLabel}>Linked Configuration</span>
               <span style={styles.outputSummaryValue}>{templateSteps.find(t => t.id === selectedTemplateId)?.name || 'None'}</span>
             </div>
             <div style={styles.outputSummaryRow}>
               <span style={styles.outputSummaryLabel}>Remedial Access</span>
               <span style={{...styles.outputSummaryValue, color: enableRemedial ? '#10b981' : '#ef4444'}}>{enableRemedial ? 'Activated' : 'Inactive'}</span>
             </div>
             <div style={styles.outputSummaryRow}>
               <span style={styles.outputSummaryLabel}>Strict Due Date</span>
               <span style={{...styles.outputSummaryValue, color: enableDueDate ? '#10b981' : '#f59e0b'}}>{enableDueDate ? 'Enforced' : 'Flexible'}</span>
             </div>
          </div>
        </div>

        {/* Final Footer Actions */}
        <div style={styles.footer}>
          <button className="btn-ghost" style={{width: '120px'}}>Discard</button>
          <button className="btn-primary" style={{width: '160px', marginLeft: '12px'}}>Apply Subject Settings</button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  innerContent: { padding: '0', maxWidth: '1040px' },
  subTitle: { fontSize: '16px', fontWeight: '700', color: '#333', margin: 0 },
  sectionHeader: { fontSize: '14px', fontWeight: '600', color: '#666', borderBottom: '1px solid #f0f0f0', paddingBottom: '10px', marginBottom: '20px' },
  
  templateHeaderRow: { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' },
  backBtn: { width: '36px', height: '36px', borderRadius: '10px', border: '1px solid #eee', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#666' },
  
  stepContainer: { display: 'flex', gap: '8px', marginBottom: '32px' },
  step: { padding: '8px 20px', borderRadius: '20px', border: '1px solid #eee', background: '#fff', color: '#999', fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' },
  activeStep: { background: '#333', color: '#fff', borderColor: '#333' },
  addStep: { width: '36px', height: '36px', borderRadius: '50%', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999', cursor: 'pointer', border: '1px solid #eee' },
  
  templateBtnSmall: { padding: '8px 16px', backgroundColor: '#333', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' },
  
  topSection: { display: 'flex', flexDirection: 'column', gap: '24px' },
  mainLabel: { fontSize: '11px', fontWeight: '700', color: '#999', textTransform: 'uppercase', letterSpacing: '0.05em', width: '200px', flexShrink: 0 },
  smallLabel: { fontSize: '11px', fontWeight: '700', color: '#999', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px', display: 'block' },
  
  templateLayout: { display: 'flex', flexDirection: 'column' },
  vFieldGroup: { display: 'flex', flexDirection: 'column', flex: 1 },
  infoRowGrid: { display: 'flex', gap: '24px', maxWidth: '800px' },

  vFormStack: { display: 'flex', flexDirection: 'column', gap: '20px' },
  fieldGroup: { display: 'flex', alignItems: 'center', gap: '24px' },
  formLabel: { fontSize: '14px', fontWeight: '600', color: '#666', borderLeft: '3px solid #eee', paddingLeft: '12px' },
  
  input: { flex: 1, padding: '12px 16px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--input-bg)', color: '#333', outline: 'none', fontSize: '14px' },
  selectWrapper: { position: 'relative', display: 'flex' },
  select: { width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--input-bg)', appearance: 'none', outline: 'none', fontSize: '14px', color: '#333' },
  selectIcon: { position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#999' },
  customDisplay: { padding: '12px 16px', borderRadius: '10px', border: '1px solid var(--border)', background: 'var(--input-bg)', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px', color: '#333' },
  
  calcList: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px', padding: '20px', background: '#fafafa', borderRadius: '12px', border: '1px solid #eee' },
  calcRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderBottom: '1px solid #f0f0f0' },
  calcLabel: { fontSize: '14px', color: '#333', fontWeight: '700' },
  calcInputs: { display: 'flex', gap: '16px' },
  miniInputGroup: { display: 'flex', alignItems: 'center', gap: '6px' },
  calcText: { fontSize: '11px', color: '#999', textTransform: 'uppercase', fontWeight: '700' },
  
  policyGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' },
  gridSection: { display: 'flex', flexDirection: 'column' },

  scaleGrid: { display: 'flex', flexDirection: 'column', gap: '12px', background: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #f0f0f0' },
  sectionHeaderRow: { display: 'flex', alignItems: 'center', marginBottom: '8px', gap: '10px' },
  columnHeader: { fontSize: '11px', fontWeight: '700', color: '#ccc', textTransform: 'uppercase' },
  scaleRowFlat: { display: 'flex', alignItems: 'center', gap: '10px' },
  
  rowActions: { display: 'flex', gap: '6px', minWidth: '74px', justifyContent: 'flex-end' },
  actionBtn: { width: '32px', height: '32px', borderRadius: '8px', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #eee', color: '#999' },
  actionBtnPrimary: { width: '32px', height: '32px', borderRadius: '8px', background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', color: '#fff' },
  
  outputSection: { display: 'flex', flexDirection: 'column', gap: '24px' },
  outputHeader: { display: 'flex', alignItems: 'center', gap: '12px' },
  outputTitle: { fontSize: '16px', fontWeight: '700', color: '#333' },
  outputBadge: { fontSize: '10px', fontWeight: '700', color: '#333', background: '#fff', padding: '4px 12px', borderRadius: '20px', border: '1px solid #eee' },
  outputGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' },
  outputCard: { display: 'flex', flexDirection: 'column', gap: '8px', padding: '20px', borderRadius: '12px', background: '#fff', border: '1px solid #f0f0f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' },
  outputCardLabel: { fontSize: '10px', fontWeight: '700', color: '#999', textTransform: 'uppercase', letterSpacing: '0.1em' },
  outputCardValue: { fontSize: '18px', fontWeight: '800', color: '#333' },
  
  summaryBox: { padding: '20px', background: '#fcfcfc', borderRadius: '12px', border: '1px solid #eee', marginTop: '8px', maxWidth: '600px' },
  outputSummaryRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f1f1f1' },
  outputSummaryLabel: { fontSize: '13px', fontWeight: '600', color: '#999' },
  outputSummaryValue: { fontSize: '13px', fontWeight: '700', color: '#333' },
  
  footer: { display: 'flex', justifyContent: 'flex-end', marginTop: '40px', paddingBottom: '30px', borderTop: '1px solid #f0f0f0', paddingTop: '30px' }
};

const styles = {
  innerContent: { padding: '0', maxWidth: '1000px' },
  
  templateHeaderRow: { display: 'flex', alignItems: 'center', gap: '16px' },
  backBtn: { width: '40px', height: '40px', borderRadius: '10px', border: '1px solid #eee', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#666' },
  stepContainer: { display: 'flex', gap: '12px', margin: '24px 0', paddingBottom: '20px', borderBottom: '1px solid #eee' },
  step: { width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999', fontSize: '14px', fontWeight: '600', background: '#fff', cursor: 'pointer', transition: 'all 0.2s' },
  activeStep: { background: '#fff', color: '#333', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' },
  addStep: { width: '32px', height: '32px', borderRadius: '50%', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999', cursor: 'pointer', transition: 'all 0.2s' },
  templateBtn: { padding: '12px 24px', backgroundColor: '#f0fdf4', color: '#10b981', border: '1px dashed #10b981', borderRadius: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', flex: 1, maxWidth: '500px', display: 'flex', justifyContent: 'center', transition: 'all 0.2s' },
  templateBtnSmall: { padding: '8px 16px', backgroundColor: '#333', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap' },
  
  topSection: { display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '1000px' },
  mainLabel: { width: '200px', fontSize: '14px', fontWeight: '600', color: '#666', flexShrink: 0 },
  
  templateLayout: { display: 'flex', flexDirection: 'column' },

  fieldGroup: { display: 'flex', alignItems: 'center', gap: '16px' },
  formLabel: { fontSize: '14px', fontWeight: '600', color: '#666', flexShrink: 0, paddingLeft: '0' },
  
  input: { flex: 1, padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--input-bg)', color: 'var(--text-main)', outline: 'none', fontSize: '14px' },
  selectWrapper: { position: 'relative', display: 'flex' },
  select: { width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--input-bg)', appearance: 'none', outline: 'none', fontSize: '14px', color: 'var(--text-main)' },
  selectIcon: { position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#999' },
  customDisplay: { padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--input-bg)', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px', color: 'var(--text-main)', boxSizing: 'border-box', minHeight: '40px' },
  
  sectionHeader: { fontSize: '16px', fontWeight: '700', color: '#333', marginBottom: '24px' },
  
  calcList: { display: 'flex', flexDirection: 'column', gap: '12px' },
  calcRow: { display: 'flex', alignItems: 'center', gap: '16px' },
  calcLabel: { fontSize: '14px', color: '#444', width: '180px', fontWeight: '500' },
  calcInputs: { display: 'flex', gap: '16px', flex: 1, maxWidth: '400px' },
  miniInputGroup: { display: 'flex', alignItems: 'center', gap: '8px' },
  calcText: { fontSize: '13px', color: '#999', whiteSpace: 'nowrap' },
  
  scaleGrid: { display: 'flex', flexDirection: 'column', gap: '12px' },
  sectionHeaderRow: { display: 'flex', alignItems: 'center', marginBottom: '8px', gap: '10px', paddingRight: '0' },
  columnHeader: { fontSize: '12px', fontWeight: '600', color: '#999' },
  scaleRowFlat: { display: 'flex', alignItems: 'center', gap: '10px' },
  
  rowActions: { display: 'flex', gap: '8px' },
  actionBtn: { width: '32px', height: '32px', borderRadius: '6px', background: '#f8f8f8', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #eee', color: '#999', cursor: 'pointer', transition: 'all 0.15s' },
  
  footer: { display: 'flex', justifyContent: 'flex-end', marginTop: '40px', paddingBottom: '40px' },

  outputSection: { display: 'flex', flexDirection: 'column', gap: '16px' },
  outputHeader: { display: 'flex', alignItems: 'center', gap: '12px' },
  outputTitle: { fontSize: '16px', fontWeight: '700', color: '#333' },
  outputBadge: { fontSize: '11px', fontWeight: '600', color: '#10b981', background: '#f0fdf4', padding: '4px 12px', borderRadius: '20px', border: '1px solid #d1fae5' },
  outputGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '12px', marginTop: '4px' },
  outputCard: { display: 'flex', flexDirection: 'column', gap: '6px', padding: '16px', borderRadius: '10px', background: '#fafafa', border: '1px solid #eee' },
  outputCardLabel: { fontSize: '11px', fontWeight: '600', color: '#999', textTransform: 'uppercase', letterSpacing: '0.03em' },
  outputCardValue: { fontSize: '16px', fontWeight: '700', color: '#333' },
  outputSummaryRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #f5f5f5' },
  outputSummaryLabel: { fontSize: '13px', fontWeight: '500', color: '#999' },
  outputSummaryValue: { fontSize: '13px', fontWeight: '600', color: '#444' }
};

export default GradingSystem;
