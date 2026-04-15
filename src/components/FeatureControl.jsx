import React, { useState } from 'react';
import { Search, Plus, Trash2, ChevronDown, ChevronRight } from 'lucide-react';
import { roleAllowedItems } from '../config/permissions';

const roleAccents = {
  student: '#1a4d2e',
  teacher: '#b23a8e',
  parent: '#003399',
  admin: '#333333'
};

const defaultPermissions = {
  navigation_core: [
    { name: 'Dashboard', desc: 'Main dashboard view and statistics', view: true, edit: false, delete: false },
    { name: 'Calendar & Schedule', desc: 'Academic calendar and time schedules', view: true, edit: true, delete: false },
  ],
  academic_admin: [
    { name: 'Learning Outcome', desc: 'Manage Learning Outcomes', view: true, edit: false, delete: false },
    { name: 'Learning Objective', desc: 'Manage Learning Objectives', view: true, edit: false, delete: false },
    { name: 'Learning Path', desc: 'Define and track educational schemes', view: true, edit: false, delete: false },
    { name: 'Lesson Plan', desc: 'Daily and weekly lesson planning', view: true, edit: true, delete: true },
    { name: 'Learning Material', desc: 'Access and upload learning resources', view: true, edit: true, delete: true },
  ],
  assessment_grading: [
    { name: 'Assignment & Exam', desc: 'Manage tests, tasks, and examinations', view: true, edit: true, delete: true },
    { name: 'Grade', desc: 'Student grading and GPA tracking', view: true, edit: true, delete: false },
    { name: 'Report', desc: 'Academic performance reports', view: true, edit: false, delete: false },
  ],
  general_admin: [
    { name: 'General Settings', desc: 'Core school and system settings', view: true, edit: true, delete: false },
    { name: 'Content Management', desc: 'Manage sidebar and module visibility', view: true, edit: true, delete: false },
    { name: 'Feature Control', desc: 'Role-based permission management', view: true, edit: true, delete: false },
    { name: 'Master Data', desc: 'Management of basic data entities', view: true, edit: true, delete: true },
    { name: 'User Management', desc: 'Manage system users and personas', view: true, edit: true, delete: true },
    { name: 'Calendar Management', desc: 'Institutional calendar controls', view: true, edit: true, delete: false },
  ],
  communication_ops: [
    { name: 'Message', desc: 'Internal messaging and notifications', view: true, edit: true, delete: true },
    { name: 'Attendance', desc: 'Student and staff attendance tracking', view: true, edit: true, delete: false },
    { name: 'Library', desc: 'Access and manage library resources', view: true, edit: true, delete: false },
    { name: 'Student', desc: 'Student database and profiles', view: true, edit: true, delete: false },
    { name: 'Teacher', desc: 'Staff database and profiles', view: true, edit: true, delete: false },
    { name: 'Teacher Attendance', desc: 'Staff presence monitoring', view: true, edit: true, delete: false },
    { name: 'Finance', desc: 'Billing, fees, and financial controls', view: true, edit: true, delete: false },
    { name: 'Store', desc: 'Institutional store and inventory', view: true, edit: true, delete: false },
    { name: 'Salary', desc: 'Payroll and financial slips', view: true, edit: false, delete: false },
    { name: 'My Account', desc: 'User profile and personal settings', view: true, edit: true, delete: false },
  ]
};

const usersData = {
  student: {
    label: 'Student Group',
    color: roleAccents.student,
    members: [
      { name: 'Student 1', email: 'student1@gmail.com' },
      { name: 'Student 2', email: 'student2@gmail.com' },
    ],
  },
  teacher: {
    label: 'Teacher Group',
    color: roleAccents.teacher,
    members: [
      { name: 'Teacher 1', email: 'teacher1@school.com' },
      { name: 'Teacher 2', email: 'teacher2@school.com' },
    ],
  },
  parent: {
    label: 'Parent Group',
    color: roleAccents.parent,
    members: [
      { name: 'Parent 1', email: 'parent1@gmail.com' },
    ],
  },
};

const FeatureControl = () => {
  const [expandedGroups, setExpandedGroups] = useState({ student: true, teacher: false, parent: false });
  const [selectedUser, setSelectedUser] = useState({ group: 'student', index: 0 });
  const [searchQuery, setSearchQuery] = useState('');

  const [features, setFeatures] = useState(() => JSON.parse(JSON.stringify(defaultPermissions)));

  const toggleGroup = (groupKey) => {
    setExpandedGroups(prev => ({ ...prev, [groupKey]: !prev[groupKey] }));
  };

  const selectUser = (group, index) => {
    setSelectedUser({ group, index });
  };

  const toggleCheck = (category, index, field) => {
    setFeatures(prev => {
      const updated = JSON.parse(JSON.stringify(prev));
      updated[category][index][field] = !updated[category][index][field];
      return updated;
    });
  };

  const categoryLabels = {
    navigation_core: 'Core System Navigation',
    academic_admin: 'Academic Administration',
    assessment_grading: 'Assessment & Grading Logic',
    general_admin: 'General System Administration',
    communication_ops: 'Communication & Campus Operations',
  };

  const currentUser = usersData[selectedUser.group]?.members[selectedUser.index];

  const isFeatureAllowed = (featureName) => {
    const allowed = roleAllowedItems[selectedUser.group] || [];
    return allowed.includes(featureName);
  };

  return (
    <div className="fade-in" style={styles.wrapper}>
      {/* Left Sidebar - User Navigation */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
           <div style={styles.searchBox}>
             <Search size={14} color="#999" style={styles.searchIcon} />
             <input
               type="text"
               placeholder="Find member..."
               style={styles.searchInput}
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
             />
           </div>
           <button style={styles.newGroupBtn}>
             <Plus size={14} /> New User Group
           </button>
        </div>

        <div style={styles.groupStack}>
          {Object.entries(usersData).map(([groupKey, group]) => (
            <div key={groupKey} style={styles.groupCard}>
              <div
                style={{
                   ...styles.groupHeader,
                   ...(expandedGroups[groupKey] ? styles.groupHeaderActive : {})
                }}
                onClick={() => toggleGroup(groupKey)}
              >
                <div style={styles.groupMain}>
                  {expandedGroups[groupKey]
                    ? <ChevronDown size={14} color="#333" />
                    : <ChevronRight size={14} color="#999" />
                  }
                  <span style={{
                     ...styles.groupLabel,
                     color: expandedGroups[groupKey] ? '#333' : '#666'
                  }}>{group.label}</span>
                </div>
                <div style={{...styles.badge, background: `${group.color}15`, color: group.color}}>
                   {group.members.length}
                </div>
              </div>

              {expandedGroups[groupKey] && (
                <div style={styles.memberList}>
                  {group.members
                    .filter(m =>
                      !searchQuery ||
                      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      m.email.toLowerCase().includes(searchQuery.toLowerCase())
                    )
                    .map((member, idx) => {
                      const isActive = selectedUser.group === groupKey && selectedUser.index === idx;
                      return (
                        <div
                          key={idx}
                          style={{
                            ...styles.memberItem,
                            ...(isActive ? styles.memberActive : {}),
                          }}
                          onClick={() => selectUser(groupKey, idx)}
                        >
                          <div style={styles.memberName}>{member.name}</div>
                          <div style={styles.memberEmail}>{member.email}</div>
                          {isActive && <div style={{...styles.activeIndicator, background: group.color}} />}
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Right Content - Permission Tables */}
      <div style={styles.content}>
        {currentUser ? (
          <div className="fade-in">
            <div style={styles.contentHeader}>
               <h2 style={styles.userTitle}>
                  Granting Permissions for <span style={{color: usersData[selectedUser.group].color}}>{currentUser.name}</span>
               </h2>
               <p style={styles.userSubLabel}>Specific overrides for {currentUser.email} in the {usersData[selectedUser.group].label}.</p>
            </div>

            <div style={styles.featureList}>
               {Object.entries(features).map(([categoryKey, items]) => {
                 const filteredItems = items.filter(item => isFeatureAllowed(item.name));
                 if (filteredItems.length === 0) return null;

                 return (
                   <div key={categoryKey} style={styles.categoryBlock}>
                     <div style={styles.categoryHeader}>
                        <span style={styles.categoryLabel}>{categoryLabels[categoryKey]}</span>
                     </div>
                     <div style={styles.tableWrapper}>
                        <table style={styles.table}>
                          <thead>
                            <tr>
                              <th style={styles.thFeature}>Module / Functionality</th>
                              <th style={styles.thAction}>VIEW</th>
                              <th style={styles.thAction}>EDIT</th>
                              <th style={styles.thAction}>DELETE</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredItems.map((item) => {
                              const originalIdx = items.findIndex(i => i.name === item.name);
                              return (
                                <tr key={item.name} style={styles.tr}>
                                  <td style={styles.tdFeature}>
                                    <div style={styles.featureName}>{item.name}</div>
                                    <div style={styles.featureDesc}>{item.desc}</div>
                                  </td>
                                  <td style={styles.tdAction}>
                                    <label className="switch-mini">
                                       <input 
                                         type="checkbox" 
                                         checked={item.view} 
                                         onChange={() => toggleCheck(categoryKey, originalIdx, 'view')} 
                                         style={{accentColor: usersData[selectedUser.group].color}} 
                                       />
                                       <span className="slider-mini"></span>
                                    </label>
                                  </td>
                                  <td style={styles.tdAction}>
                                    <label className="switch-mini">
                                       <input 
                                         type="checkbox" 
                                         checked={item.edit} 
                                         onChange={() => toggleCheck(categoryKey, originalIdx, 'edit')} 
                                         style={{accentColor: usersData[selectedUser.group].color}} 
                                       />
                                       <span className="slider-mini"></span>
                                    </label>
                                  </td>
                                  <td style={styles.tdAction}>
                                    <label className="switch-mini">
                                       <input 
                                          type="checkbox" 
                                          checked={item.delete} 
                                          onChange={() => toggleCheck(categoryKey, originalIdx, 'delete')} 
                                          style={{accentColor: usersData[selectedUser.group].color}} 
                                       />
                                       <span className="slider-mini"></span>
                                    </label>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                     </div>
                   </div>
                 );
               })}
            </div>

            <div style={styles.footer}>
              <button className="btn-ghost" style={{ width: '120px' }}>Discard</button>
              <button 
                 className="btn-primary" 
                 style={{ 
                    width: '180px', 
                    marginLeft: '12px', 
                    background: usersData[selectedUser.group].color 
                 }}
              >
                 Authorize Changes
              </button>
            </div>
          </div>
        ) : (
          <div style={styles.emptyContainer}>
            <ShieldCheck size={48} color="#f0f0f0" />
            <p style={styles.emptyText}>Select an administrative member from the left navigation to audit and manage granular feature permissions.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  wrapper: { display: 'flex', gap: '40px', height: '100%', paddingBottom: '40px' },
  sidebar: { width: '320px', minWidth: '320px', display: 'flex', flexDirection: 'column', gap: '20px' },
  sidebarHeader: { display: 'flex', flexDirection: 'column', gap: '12px' },
  searchBox: { position: 'relative' },
  searchIcon: { position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' },
  searchInput: { width: '100%', padding: '12px 14px 12px 42px', borderRadius: '10px', border: '1px solid #f0f0f0', fontSize: '13px', outline: 'none', background: '#fff', boxSizing: 'border-box', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' },
  newGroupBtn: { width: '100%', padding: '12px', border: '1px dashed #ddd', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: '#999', fontSize: '13px', fontWeight: '600', cursor: 'pointer', background: '#fafafa' },
  
  groupStack: { display: 'flex', flexDirection: 'column', gap: '12px' },
  groupCard: { background: '#fff', borderRadius: '12px', overflow: 'hidden', border: '1px solid #f0f0f0' },
  groupHeader: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', cursor: 'pointer', background: '#fff', transition: 'background 0.2s' },
  groupHeaderActive: { background: '#fafafa' },
  groupMain: { display: 'flex', alignItems: 'center', gap: '12px' },
  groupLabel: { fontSize: '14px', fontWeight: '700' },
  badge: { padding: '2px 8px', borderRadius: '10px', fontSize: '11px', fontWeight: '800' },
  
  memberList: { display: 'flex', flexDirection: 'column', borderTop: '1px solid #f5f5f5' },
  memberItem: { padding: '12px 20px 12px 48px', cursor: 'pointer', transition: 'all 0.2s', position: 'relative' },
  memberActive: { background: '#fff' },
  memberName: { fontSize: '13px', color: '#333', fontWeight: '700' },
  memberEmail: { fontSize: '11px', color: '#999', marginTop: '2px' },
  activeIndicator: { position: 'absolute', left: '0', top: '0', bottom: '0', width: '4px' },

  content: { flex: 1, display: 'flex', flexDirection: 'column' },
  contentHeader: { marginBottom: '32px' },
  userTitle: { fontSize: '20px', fontWeight: '800', color: '#333', margin: 0 },
  userSubLabel: { fontSize: '14px', color: '#999', marginTop: '6px' },
  
  featureList: { display: 'flex', flexDirection: 'column', gap: '40px' },
  categoryBlock: { display: 'flex', flexDirection: 'column', gap: '16px' },
  categoryHeader: { borderBottom: '1px solid #f5f5f5', paddingBottom: '8px' },
  categoryLabel: { fontSize: '11px', fontWeight: '800', color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.05em' },
  
  tableWrapper: { background: '#fff', borderRadius: '16px', border: '1px solid #f0f0f0', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' },
  table: { width: '100%', borderCollapse: 'collapse' },
  thFeature: { textAlign: 'left', padding: '16px 24px', fontSize: '10px', color: '#999', fontWeight: '700', textTransform: 'uppercase', borderBottom: '1px solid #f5f5f5' },
  thAction: { textAlign: 'center', padding: '16px 12px', fontSize: '10px', color: '#999', fontWeight: '700', textTransform: 'uppercase', borderBottom: '1px solid #f5f5f5', width: '100px' },
  tr: { borderBottom: '1px solid #f9f9f9', transition: 'background 0.2s' },
  tdFeature: { padding: '16px 24px' },
  tdAction: { textAlign: 'center', padding: '16px 12px' },
  featureName: { fontSize: '14px', fontWeight: '700', color: '#333' },
  featureDesc: { fontSize: '12px', color: '#999', marginTop: '4px', maxWidth: '400px' },
  
  footer: { display: 'flex', justifyContent: 'flex-end', marginTop: '64px', paddingBottom: '40px', borderTop: '1px solid #f0f0f0', paddingTop: '32px' },
  
  emptyContainer: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', background: '#fafafa', borderRadius: '32px', border: '1px dashed #ddd', padding: '60px' },
  emptyText: { fontSize: '14px', color: '#999', maxWidth: '300px', marginTop: '20px', lineHeight: '1.6' },
};


export default FeatureControl;

