import React, { useState } from 'react';
import { Search, Settings, Plus, Upload, Download, Eye, Edit2 } from 'lucide-react';

const studentData = Array.from({ length: 20 }, (_, i) => ({
  id: 'STD001',
  name: 'Alex Chen',
  class: '10A',
  phase: 'Phase A',
  status: 'Active',
  registered: '24/07/2024',
}));

const MasterData = () => {
  const [activeTab, setActiveTab] = useState('student');

  const tabs = [
    { id: 'student', label: 'All Students' },
    { id: 'promotion', label: 'Academic Promotions' },
    { id: 'teachers', label: 'Teaching Faculty' },
    { id: 'transfer', label: 'Student Transfers' },
    { id: 'schedule', label: 'Standard Schedules' },
    { id: 'grade', label: 'Grading Scales' },
    { id: 'class', label: 'Class Management' },
    { id: 'subjects', label: 'Subject Directory' },
    { id: 'parents', label: 'Guardian Data' },
    { id: 'alumni', label: 'Alumni Network' },
  ];

  const statCards = [
    { label: 'Total Students', value: '1,245', color: '#1a4d2e', growth: '+12% this year' },
    { label: 'Active Faculty', value: '87', color: '#b23a8e', growth: '3 new recruits' },
    { label: 'Active Classes', value: '18', color: '#333', growth: 'Avg 24 std/cl' },
    { label: 'Core Subjects', value: '45', color: '#333', growth: '6 curriculums' },
  ];

  return (
    <div className="fade-in" style={{paddingBottom: '40px'}}>
      {/* Summary Row */}
      <div style={styles.summaryGrid}>
        {statCards.map((card, idx) => (
          <div key={idx} style={styles.statCard}>
            <div style={styles.statInfo}>
               <div style={styles.statLabel}>{card.label}</div>
               <div style={{...styles.statValue, color: card.color}}>{card.value}</div>
               <div style={styles.statGrowth}>{card.growth}</div>
            </div>
            <div style={{...styles.statIconBox, background: `${card.color}08`, color: card.color}}>
               {idx === 0 ? <Users size={20} /> : idx === 1 ? <UserCheck size={20} /> : <Database size={20} />}
            </div>
          </div>
        ))}
      </div>

      <div className="section-divider" style={{margin: '40px 0'}} />

      {/* Tabs Row - Modern Chip Style */}
      <div style={styles.navRow}>
        <div style={styles.chipList}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                ...styles.chipBtn,
                ...(activeTab === tab.id ? styles.chipBtnActive : {}),
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Toolbar */}
      <div style={styles.toolbar}>
        <div style={styles.searchWrapper}>
          <Search size={16} color="#bbb" style={styles.searchIcon} />
          <input type="text" placeholder="Search institutional records..." style={styles.searchInput} />
        </div>
        <div style={styles.actions}>
          <button style={styles.primaryActionBtn}><Plus size={16} /> Add New Entry</button>
          <div style={styles.secondaryActions}>
             <button style={styles.iconActionBtn} title="Bulk Import"><Upload size={16} /></button>
             <button style={styles.iconActionBtn} title="Download CSV"><Download size={16} /></button>
             <button style={styles.iconActionBtn} title="Records Meta"><Settings size={16} /></button>
          </div>
        </div>
      </div>

      {/* Table Area */}
      <div style={styles.tableCard}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Record ID</th>
              <th style={styles.th}>Full Name</th>
              <th style={styles.th}>Assign. Class</th>
              <th style={styles.th}>Curriculum Phase</th>
              <th style={styles.th}>Record Status</th>
              <th style={styles.th}>Enrollment Date</th>
              <th style={{ ...styles.th, textAlign: 'center' }}>Manage</th>
            </tr>
          </thead>
          <tbody>
            {studentData.map((row, idx) => (
              <tr key={idx} style={styles.tr}>
                <td style={styles.tdID}>{row.id}</td>
                <td style={styles.tdName}>{row.name}</td>
                <td style={styles.td}>{row.class}</td>
                <td style={styles.td}><span style={styles.phaseTag}>{row.phase}</span></td>
                <td style={styles.td}>
                   <div style={styles.statusBadge}>
                      <div style={styles.statusDot} />
                      {row.status}
                   </div>
                </td>
                <td style={styles.tdDate}>{row.registered}</td>
                <td style={styles.actionTd}>
                  <div style={styles.actionGroup}>
                     <button style={styles.rowBtn}><Eye size={14} /></button>
                     <button style={styles.rowBtn}><Edit2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={styles.tableFooter}>
           <span style={styles.footerText}>Showing 1 - 20 of 1,245 Students</span>
           <div style={styles.pagination}>
              <button style={styles.pageBtn} disabled>Prev</button>
              <button style={{...styles.pageBtn, background: '#333', color: '#fff', border: 'none'}}>1</button>
              <button style={styles.pageBtn}>2</button>
              <button style={styles.pageBtn}>3</button>
              <button style={styles.pageBtn}>Next</button>
           </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  summaryGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' },
  statCard: { background: '#fff', borderRadius: '16px', border: '1px solid #f0f0f0', padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' },
  statLabel: { fontSize: '11px', fontWeight: '800', color: '#bbb', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' },
  statValue: { fontSize: '28px', fontWeight: '800', color: '#333', lineHeight: '1' },
  statGrowth: { fontSize: '11px', color: '#10b981', fontWeight: '600', marginTop: '10px' },
  statIconBox: { width: '40px', height: '40px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' },

  navRow: { marginBottom: '32px', overflowX: 'auto', paddingBottom: '8px' },
  chipList: { display: 'flex', gap: '8px', minWidth: 'max-content' },
  chipBtn: { padding: '8px 20px', fontSize: '13px', fontWeight: '700', color: '#999', background: '#fcfcfc', border: '1px solid #eee', borderRadius: '25px', cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap' },
  chipBtnActive: { color: '#fff', background: '#333', borderColor: '#333' },

  toolbar: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', gap: '24px' },
  searchWrapper: { position: 'relative', flex: 1, maxWidth: '440px' },
  searchIcon: { position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' },
  searchInput: { width: '100%', padding: '12px 14px 12px 48px', borderRadius: '12px', border: '1px solid #f0f0f0', fontSize: '14px', outline: 'none', background: '#fff', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' },
  actions: { display: 'flex', gap: '12px', alignItems: 'center' },
  primaryActionBtn: { display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 24px', borderRadius: '12px', background: '#333', color: '#fff', border: 'none', fontSize: '13px', fontWeight: '700', cursor: 'pointer' },
  secondaryActions: { display: 'flex', gap: '8px', paddingLeft: '8px', borderLeft: '1px solid #eee' },
  iconActionBtn: { width: '42px', height: '42px', borderRadius: '10px', border: '1px solid #f0f0f0', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666', cursor: 'pointer' },

  tableCard: { background: '#fff', borderRadius: '16px', border: '1px solid #f0f0f0', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', padding: '18px 24px', fontSize: '10px', fontWeight: '800', color: '#bbb', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #f5f5f5', background: '#fcfcfc' },
  tr: { borderBottom: '1px solid #f9f9f9', transition: 'background 0.2s' },
  td: { padding: '18px 24px', fontSize: '14px', color: '#666' },
  tdID: { padding: '18px 24px', fontSize: '13px', fontWeight: '700', color: '#bbb' },
  tdName: { padding: '18px 24px', fontSize: '14px', fontWeight: '700', color: '#333' },
  tdDate: { padding: '18px 24px', fontSize: '13px', color: '#999' },
  phaseTag: { padding: '4px 10px', borderRadius: '6px', background: '#f0f0f0', fontSize: '11px', fontWeight: '700', color: '#666' },
  statusBadge: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: '700', color: '#10b981' },
  statusDot: { width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' },
  actionTd: { padding: '18px 24px', textAlign: 'center' },
  actionGroup: { display: 'flex', gap: '4px', justifyContent: 'center' },
  rowBtn: { background: '#fcfcfc', border: '1px solid #f0f0f0', borderRadius: '6px', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#bbb', cursor: 'pointer' },

  tableFooter: { padding: '24px', borderTop: '1px solid #f5f5f5', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fcfcfc' },
  footerText: { fontSize: '13px', color: '#999', fontWeight: '500' },
  pagination: { display: 'flex', gap: '6px' },
  pageBtn: { padding: '8px 14px', borderRadius: '8px', border: '1px solid #f0f0f0', background: '#fff', fontSize: '12px', fontWeight: '700', color: '#666', cursor: 'pointer' }
};


export default MasterData;

