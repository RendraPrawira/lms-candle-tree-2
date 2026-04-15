import React, { useState } from 'react';
import { Search, Plus, Trash2, ChevronDown, ChevronRight, Download, UserPlus, FileEdit } from 'lucide-react';

const userData = Array.from({ length: 20 }, (_, i) => ({
  name: i % 2 === 0 ? 'Alex Chen' : 'Sarah Smith',
  email: i % 2 === 0 ? 'alex.chen@school.sch.id' : 'sarah.smith@school.sch.id',
  status: 'Active',
  lastSignIn: '1 week ago',
  role: i % 3 === 0 ? 'Teacher' : 'Student',
}));

const UserManagement = () => {
  const [expandedGroups, setExpandedGroups] = useState({ primary: true, junior: false, senior: false });
  const [selectedGroup, setSelectedGroup] = useState('1A');

  const toggleGroup = (group) => {
    setExpandedGroups(prev => ({ ...prev, [group]: !prev[group] }));
  };

  return (
    <div className="fade-in" style={styles.wrapper}>
      {/* Sidebar - Directory */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
           <div style={styles.searchBox}>
             <Search size={14} color="#999" style={styles.searchIcon} />
             <input type="text" placeholder="Find personnel..." style={styles.searchInput} />
           </div>
           <button style={styles.newGroupBtn}>
             <Plus size={14} /> Create Directory
           </button>
        </div>

        <div style={styles.directoryStack}>
          <div style={styles.directoryItem}>
            <div style={{...styles.directoryHeader, background: '#fafafa'}}>
              <div style={styles.groupMain}>
                 <Users size={16} color="#333" />
                 <span style={styles.groupLabel}>Central Records</span>
              </div>
            </div>
          </div>

          {[
            { id: 'primary', label: 'Primary School', classes: ['1A', '1B', '2A'] },
            { id: 'junior', label: 'Junior High', classes: ['7A', '7B', '8A'] },
            { id: 'senior', label: 'Senior High', classes: ['10A', '10B', '11A'] }
          ].map(grp => (
            <div key={grp.id} style={styles.directoryItem}>
              <div 
                 style={{
                    ...styles.directoryHeader,
                    ...(expandedGroups[grp.id] ? styles.directoryHeaderActive : {})
                 }} 
                 onClick={() => toggleGroup(grp.id)}
              >
                <div style={styles.groupMain}>
                  {expandedGroups[grp.id] ? <ChevronDown size={14} color="#333" /> : <ChevronRight size={14} color="#999" />}
                  <span style={{
                     ...styles.groupLabel,
                     color: expandedGroups[grp.id] ? '#333' : '#666'
                  }}>{grp.label}</span>
                </div>
              </div>
              {expandedGroups[grp.id] && (
                <div style={styles.subDirectory}>
                  {grp.classes.map(cls => (
                    <div 
                      key={cls} 
                      style={{...styles.subNavItem, ...(selectedGroup === cls ? styles.subNavItemActive : {})}}
                      onClick={() => setSelectedGroup(cls)}
                    >
                      Class {cls}
                      {selectedGroup === cls && <div style={styles.activeDot} />}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.content}>
        <div style={styles.contentHeader}>
          <div>
            <h2 style={styles.mainTitle}>Access Management: {selectedGroup}</h2>
            <p style={styles.subLabel}>Audit and control authentication status for staff and students in this group.</p>
          </div>
          <div style={styles.headerActions}>
            <button className="btn-primary" style={{padding: '10px 24px'}}><UserPlus size={16} /> Register User</button>
            <button className="btn-ghost" style={{padding: '10px 16px'}}><Download size={16} /></button>
          </div>
        </div>

        <div style={styles.tableCard}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={{...styles.th, width: '60px', textAlign: 'center'}}><input type="checkbox" style={styles.checkbox} /></th>
                <th style={styles.th}>Full Identity</th>
                <th style={styles.th}>System Role</th>
                <th style={styles.th}>Primary Contact</th>
                <th style={styles.th}>Auth Status</th>
                <th style={styles.th}>Last Session</th>
                <th style={{ ...styles.th, textAlign: 'center' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {userData.map((user, idx) => (
                <tr key={idx} style={styles.tr}>
                  <td style={{...styles.td, textAlign: 'center'}}><input type="checkbox" style={styles.checkbox} /></td>
                  <td style={styles.tdName}>{user.name}</td>
                  <td style={styles.td}>
                     <span style={{
                        ...styles.roleTag,
                        background: user.role === 'Teacher' ? '#b23a8e10' : '#1a4d2e10',
                        color: user.role === 'Teacher' ? '#b23a8e' : '#1a4d2e'
                     }}>
                        {user.role}
                     </span>
                  </td>
                  <td style={styles.tdEmail}>{user.email}</td>
                  <td style={styles.td}>
                    <div style={styles.statusBadge}>
                       <div style={styles.statusDot} />
                       {user.status}
                    </div>
                  </td>
                  <td style={styles.tdDate}>{user.lastSignIn}</td>
                  <td style={styles.actionTd}>
                    <button style={styles.rowBtn}><FileEdit size={14} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={styles.tableFooter}>
             <span style={styles.footerText}>Total 1,245 Identities in Directory</span>
             <div style={styles.pagination}>
                <button style={styles.pageBtn}>Previous</button>
                <button style={{...styles.pageBtn, background: '#333', color: '#fff', border: 'none'}}>1</button>
                <button style={styles.pageBtn}>Next</button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: { display: 'flex', gap: '40px', paddingBottom: '40px' },
  sidebar: { width: '300px', minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '20px' },
  sidebarHeader: { display: 'flex', flexDirection: 'column', gap: '12px' },
  searchBox: { position: 'relative' },
  searchIcon: { position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' },
  searchInput: { width: '100%', padding: '12px 14px 12px 42px', borderRadius: '10px', border: '1px solid #f0f0f0', fontSize: '13px', outline: 'none', background: '#fff', boxSizing: 'border-box', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' },
  newGroupBtn: { width: '100%', padding: '12px', border: '1px dashed #ddd', borderRadius: '10px', background: '#fafafa', fontSize: '13px', fontWeight: '700', color: '#999', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer' },
  
  directoryStack: { display: 'flex', flexDirection: 'column', gap: '8px' },
  directoryItem: { background: '#fff', borderRadius: '12px', overflow: 'hidden', border: '1px solid #f0f0f0' },
  directoryHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', cursor: 'pointer', background: '#fff', transition: 'all 0.2s' },
  directoryHeaderActive: { background: '#fafafa' },
  groupMain: { display: 'flex', alignItems: 'center', gap: '12px' },
  groupLabel: { fontWeight: '700', fontSize: '14px' },
  
  subDirectory: { display: 'flex', flexDirection: 'column', borderTop: '1px solid #f5f5f5' },
  subNavItem: { padding: '12px 20px 12px 48px', fontSize: '13px', color: '#666', fontWeight: '600', cursor: 'pointer', borderRadius: '0', transition: 'all 0.15s', position: 'relative' },
  subNavItemActive: { background: '#fff', color: '#333' },
  activeDot: { position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', width: '6px', height: '6px', borderRadius: '50%', background: '#333' },

  content: { flex: 1, display: 'flex', flexDirection: 'column' },
  contentHeader: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '40px' },
  mainTitle: { fontSize: '20px', fontWeight: '800', color: '#333', margin: 0 },
  subLabel: { fontSize: '14px', color: '#999', marginTop: '6px' },
  headerActions: { display: 'flex', gap: '12px' },

  tableCard: { background: '#fff', borderRadius: '20px', border: '1px solid #f0f0f0', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', padding: '18px 24px', fontSize: '10px', fontWeight: '800', color: '#bbb', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #f5f5f5', background: '#fcfcfc' },
  tr: { borderBottom: '1px solid #f9f9f9', transition: 'background 0.2s' },
  td: { padding: '18px 24px', fontSize: '14px', color: '#666' },
  tdName: { padding: '18px 24px', fontSize: '14px', fontWeight: '800', color: '#333' },
  tdEmail: { padding: '18px 24px', fontSize: '13px', color: '#999' },
  tdDate: { padding: '18px 24px', fontSize: '13px', color: '#bbb' },
  roleTag: { padding: '4px 12px', borderRadius: '6px', fontSize: '11px', fontWeight: '800' },
  statusBadge: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: '700', color: '#10b981' },
  statusDot: { width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' },
  actionTd: { padding: '18px 24px', textAlign: 'center' },
  rowBtn: { background: '#fcfcfc', border: '1px solid #f0f0f0', borderRadius: '6px', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#bbb', cursor: 'pointer' },
  checkbox: { cursor: 'pointer', width: '16px', height: '16px' },

  tableFooter: { padding: '24px', borderTop: '1px solid #f5f5f5', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fcfcfc' },
  footerText: { fontSize: '13px', color: '#999', fontWeight: '600' },
  pagination: { display: 'flex', gap: '8px' },
  pageBtn: { padding: '8px 16px', borderRadius: '10px', border: '1px solid #f0f0f0', background: '#fff', fontSize: '12px', fontWeight: '700', color: '#333', cursor: 'pointer' }
};


export default UserManagement;

