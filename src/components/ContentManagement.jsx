import React, { useState, useEffect } from 'react';
import { 
  Users, 
  LayoutDashboard, 
  Eye, 
  Settings, 
  Plus, 
  BookOpen, 
  GraduationCap, 
  Calendar, 
  MessageSquare, 
  ClipboardList, 
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  GripVertical,
  CalendarDays,
  User,
  Wallet,
  ShoppingBag,
  FileText,
  FileEdit,
  BarChart3,
  Library,
  Database,
  Mail,
  UserCheck,
  CircleDollarSign,
  Target,
  Navigation,
  ClipboardCheck,
  RotateCcw,
  FolderOpen,
  ChevronLeft
} from 'lucide-react';

// Maps labels to relevant icons
const getIconForItem = (item, color) => {
  const props = { size: 18, color: color || '#666' };
  switch (item) {
    case 'Dashboard': return <LayoutDashboard {...props} />;
    case 'Calendar & Schedule': return <Calendar {...props} />;
    case 'Learning Outcome': return <BookOpen {...props} />;
    case 'Learning Objective': return <Target {...props} />;
    case 'Learning Path': return <Navigation {...props} />;
    case 'Lesson Plan': return <ClipboardCheck {...props} />;
    case 'Daily Reflection': return <RotateCcw {...props} />;
    case 'Learning Material': return <FolderOpen {...props} />;
    case 'Assignment & Exam': return <FileEdit {...props} />;
    case 'Grade': return <GraduationCap {...props} />;
    case 'Report': return <BarChart3 {...props} />;
    case 'General Settings': return <Settings {...props} />;
    case 'Content Management': return <Database {...props} />;
    case 'Feature Control': return <ShieldCheck {...props} />;
    case 'Master Data': return <FolderOpen {...props} />;
    case 'User Management': return <Users {...props} />;
    case 'Calendar Management': return <CalendarDays {...props} />;
    case 'Message': return <Mail {...props} />;
    case 'Attendance': return <ClipboardList {...props} />;
    case 'Library': return <Library {...props} />;
    case 'Teacher': return <User {...props} />;
    case 'Student': return <Users {...props} />;
    case 'Finance': return <Wallet {...props} />;
    case 'Store': return <ShoppingBag {...props} />;
    case 'My Account': return <Settings {...props} />;
    case 'Teacher Attendance': return <UserCheck {...props} />;
    case 'Salary': return <CircleDollarSign {...props} />;
    default: return <FileText {...props} />;
  }
};

const ContentManagement = () => {
  const [isSetup, setIsSetup] = useState(false);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [selectedRole, setSelectedRole] = useState('Teacher');
  const [subActiveTab, setSubActiveTab] = useState('Dashboard Control');

  const roleConfigs = {
    Student: { color: '#1a4d2e', items: ['Dashboard', 'Calendar & Schedule', 'Assignment & Exam', 'Grade', 'Learning Material', 'Message', 'Attendance', 'Library', 'Teacher', 'Finance', 'Store', 'My Account'] },
    Teacher: { color: '#b23a8e', items: ['Dashboard', 'Calendar & Schedule', 'Learning Outcome', 'Learning Objective', 'Learning Path', 'Lesson Plan', 'Daily Reflection', 'Learning Material', 'Assignment & Exam', 'Grade', 'Report', 'Message', 'Attendance', 'Student', 'Teacher Attendance', 'Salary', 'My Account'] },
    Parent: { color: '#003399', items: ['Dashboard', 'Calendar & Schedule', 'Assignment & Exam', 'Grade', 'Learning Material', 'Message', 'Attendance', 'Library', 'Teacher', 'Finance', 'Store', 'My Account'] },
    Admin: { color: '#333333', items: ['Dashboard', 'Calendar & Schedule', 'Learning Outcome', 'Learning Objective', 'Learning Path', 'Lesson Plan', 'Daily Reflection', 'Learning Material', 'Assignment & Exam', 'Grade', 'Report', 'Message', 'Attendance', 'Library', 'Student', 'Teacher Attendance', 'Salary', 'General Settings', 'Feature Control', 'Master Data', 'User Management', 'Calendar Management'] }
  };

  const [currentEnabledItems, setCurrentEnabledItems] = useState({});
  const [reorderedItems, setReorderedItems] = useState([]);
  
  useEffect(() => {
    const initial = {};
    const items = [...roleConfigs[selectedRole].items];
    items.forEach(item => initial[item] = true);
    setCurrentEnabledItems(initial);
    setReorderedItems(items);
  }, [selectedRole]);

  const [draggedItemIndex, setDraggedItemIndex] = useState(null);

  const handleDragStart = (e, index) => {
    setDraggedItemIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (draggedItemIndex === null || draggedItemIndex === index) return;
    const newItems = [...reorderedItems];
    const draggedItem = newItems[draggedItemIndex];
    newItems.splice(draggedItemIndex, 1);
    newItems.splice(index, 0, draggedItem);
    setDraggedItemIndex(index);
    setReorderedItems(newItems);
  };

  const toggleItem = (item) => setCurrentEnabledItems(prev => ({ ...prev, [item]: !prev[item] }));
  const activeTabs = reorderedItems.filter(item => currentEnabledItems[item]);

  const handleConfirm = () => {
    if (activeTabs.length > 0) setActiveTab(activeTabs[0]);
    setIsSetup(true);
  };

  const [widgetCategories, setWidgetCategories] = useState([
    {
      id: 'TEACHING', label: 'TEACHING CORE',
      widgets: [
        { id: 'my-classes', label: 'My Classes', desc: 'Overview of active sessions', icon: <LayoutDashboard size={18} />, enabled: true, color: '#3b82f6' },
        { id: 'assignment-review', label: 'Assignment Review', desc: 'Pending evaluations', icon: <ClipboardList size={18} />, enabled: true, color: '#10b981' },
        { id: 'attendance-summary', label: 'Attendance Summary', desc: 'Today\'s presence data', icon: <CheckCircle2 size={18} />, enabled: true, color: '#8b5cf6' },
      ]
    }
  ]);

  const toggleWidget = (catId, widgetId) => {
    setWidgetCategories(prev => prev.map(cat => cat.id === catId ? {
      ...cat, widgets: cat.widgets.map(w => w.id === widgetId ? { ...w, enabled: !w.enabled } : w)
    } : cat));
  };

  const enabledWidgets = widgetCategories.flatMap(c => c.widgets).filter(w => w.enabled);
  const roleColor = roleConfigs[selectedRole]?.color || '#333';

  if (!isSetup) {
    return (
      <div className="fade-in" style={{paddingBottom: '40px'}}>
        <div style={styles.setupHeader}>
          <h2 style={styles.mainTitle}>Navigation Configurator</h2>
          <p style={styles.subLabel}>Customize sidebar visibility and priority for each user group.</p>
        </div>
        
        <div style={styles.setupSection}>
          <label style={styles.sectionLabel}>1. Select Target Persona</label>
          <div style={styles.roleGrid}>
            {Object.keys(roleConfigs).map(role => (
              <button 
                key={role} 
                onClick={() => setSelectedRole(role)} 
                style={{
                  ...styles.roleCard, 
                  ...(selectedRole === role ? { borderColor: '#333', background: '#333', color: '#fff' } : {})
                }}
              >
                <div style={{...styles.roleIconBox, color: selectedRole === role ? '#fff' : '#999'}}>
                   {getIconForItem(role === 'Admin' ? 'Feature Control' : role, selectedRole === role ? '#fff' : '#999')}
                </div>
                <span style={{fontWeight: '700', fontSize: '14px'}}>{role}</span>
              </button>
            ))}
          </div>
        </div>

        <div style={styles.setupSection}>
          <label style={styles.sectionLabel}>2. Visibility & Sidebar Priority</label>
          <p style={{fontSize: '12px', color: '#999', marginBottom: '20px'}}>Rearrange items to update sidebar order. Toggle cards to show/hide.</p>
          <div style={styles.itemGrid}>
            {reorderedItems.map((item, index) => (
              <div 
                key={item} 
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={() => setDraggedItemIndex(null)}
                style={{
                  ...styles.itemCard, 
                  opacity: draggedItemIndex === index ? 0.4 : 1,
                  ...(currentEnabledItems[item] ? { borderColor: '#f0f0f0', background: '#fff' } : { background: '#fafafa', borderStyle: 'dotted', opacity: 0.6 })
                }}
              >
                <div style={styles.dragHandle}><GripVertical size={14} color="#ddd" /></div>
                <div 
                   style={{...styles.itemIcon, color: currentEnabledItems[item] ? '#333' : '#bbb'}}
                   onClick={() => toggleItem(item)}
                >
                   {getIconForItem(item, currentEnabledItems[item] ? '#333' : '#bbb')}
                </div>
                <span 
                   style={{fontSize: '13px', fontWeight: '600', color: currentEnabledItems[item] ? '#333' : '#bbb', cursor: 'pointer'}}
                   onClick={() => toggleItem(item)}
                >
                   {item}
                </span>
                <div 
                   style={{...styles.statusToggle, background: currentEnabledItems[item] ? '#10b981' : '#eee'}} 
                   onClick={() => toggleItem(item)}
                />
              </div>
            ))}
          </div>
        </div>

        <div style={styles.footer}>
          <button className="btn-primary" style={{padding: '12px 40px'}} onClick={handleConfirm}>
            Activate {selectedRole} Layout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-in" style={{paddingBottom: '40px'}}>
      <div style={styles.topBar}>
         <button onClick={() => setIsSetup(false)} style={styles.backBtn}><ChevronLeft size={18} /></button>
         <div>
            <h2 style={styles.subTitle}>{selectedRole} Interface Management</h2>
            <p style={styles.subLabel}>Configuring modules and dashboard widgets for {selectedRole} users.</p>
         </div>
      </div>

      <div style={styles.tabBar}>
         {activeTabs.map(tab => (
           <button 
             key={tab} 
             onClick={() => setActiveTab(tab)} 
             style={{
               ...styles.tabChip, 
               ...(activeTab === tab ? styles.tabChipActive : {})
             }}
           >
             {React.cloneElement(getIconForItem(tab, activeTab === tab ? '#fff' : '#999'), { size: 14 })}
             {tab}
           </button>
         ))}
      </div>

      <div style={styles.contentCanvas}>
        {activeTab === 'Dashboard' ? (
          <div style={styles.dashboardConfig}>
             <div style={styles.subTabs}>
                <button onClick={() => setSubActiveTab('Dashboard Control')} style={{...styles.subTab, ...(subActiveTab === 'Dashboard Control' ? styles.subTabActive : {})}}>Widget Management</button>
                <button onClick={() => setSubActiveTab('Content Library')} style={{...styles.subTab, ...(subActiveTab === 'Content Library' ? styles.subTabActive : {})}}>Layout Preview</button>
             </div>

             <div style={styles.splitLayout}>
                <div style={styles.mainConfigPane}>
                   <div style={styles.paneHeader}>
                      <span style={styles.sectionLabel}>Functional Widgets</span>
                   </div>
                   <div style={styles.widgetGrid}>
                     {widgetCategories[0].widgets.map(w => (
                       <div key={w.id} style={styles.widgetRow}>
                         <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
                           <GripVertical size={14} color="#eee" />
                           <div style={{...styles.widgetIcon, background: '#fafafa', color: '#333'}}>
                              {w.icon}
                           </div>
                           <div>
                              <div style={{fontSize: '14px', fontWeight: '700', color: '#333'}}>{w.label}</div>
                              <div style={{fontSize: '12px', color: '#999'}}>{w.desc}</div>
                           </div>
                         </div>
                         <button 
                            onClick={() => toggleWidget('TEACHING', w.id)} 
                            style={{...styles.toggleBtn, ...(w.enabled ? styles.toggleBtnActive : {})}}
                         >
                           {w.enabled ? 'ACTIVE' : 'INACTIVE'}
                         </button>
                       </div>
                     ))}
                   </div>
                </div>

                <div style={styles.previewPane}>
                   <span style={styles.sectionLabel}>Simulator Preview</span>
                   <div style={styles.previewContainer}>
                     {enabledWidgets.map((w, i) => (
                       <div key={w.id} style={{...styles.previewTile, borderLeft: `4px solid ${w.color}`}}>
                          <div style={{display: 'flex', gap: '12px', alignItems: 'center'}}>
                             <div style={{color: w.color}}>{w.icon}</div>
                             <span style={{fontSize: '13px', fontWeight: '700', color: '#333'}}>{w.label}</span>
                          </div>
                       </div>
                     ))}
                     {enabledWidgets.length === 0 && (
                        <div style={{padding: '40px', textAlign: 'center', color: '#999', fontSize: '13px'}}>No widgets selected.</div>
                     )}
                   </div>
                </div>
             </div>
          </div>
        ) : (
          <div style={styles.emptyView}>
             <div style={{color: '#f0f0f0', marginBottom: '20px'}}>{React.cloneElement(getIconForItem(activeTab), { size: 64 })}</div>
             <h3 style={{fontSize: '16px', fontWeight: '700', color: '#333'}}>{activeTab} Module Settings</h3>
             <p style={{fontSize: '14px', color: '#999', maxWidth: '300px', margin: '10px auto'}}>Detailed module permission and visibility settings are coming soon for this section.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  setupHeader: { marginBottom: '40px' },
  mainTitle: { fontSize: '20px', fontWeight: '800', color: '#333', margin: 0 },
  subTitle: { fontSize: '18px', fontWeight: '700', color: '#333', margin: 0 },
  subLabel: { fontSize: '14px', color: '#999', marginTop: '4px' },
  
  setupSection: { marginBottom: '48px' },
  sectionLabel: { fontSize: '11px', fontWeight: '700', color: '#999', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '20px' },
  
  roleGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' },
  roleCard: { padding: '24px', borderRadius: '16px', border: '1px solid #f0f0f0', background: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' },
  roleIconBox: { width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  
  itemGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '12px' },
  itemCard: { padding: '16px', borderRadius: '12px', border: '1px solid #f0f0f0', background: '#fff', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'grab', position: 'relative', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' },
  dragHandle: { position: 'absolute', right: '12px', top: '12px' },
  itemIcon: { width: '40px', height: '40px', borderRadius: '10px', background: '#fafafa', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' },
  statusToggle: { width: '10px', height: '10px', borderRadius: '50%', background: '#eee', cursor: 'pointer' },
  
  footer: { marginTop: '40px', padding: '32px 0', borderTop: '1px solid #f0f0f0', display: 'flex', justifyContent: 'flex-end' },
  
  topBar: { display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px' },
  backBtn: { width: '40px', height: '40px', borderRadius: '10px', border: '1px solid #eee', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' },
  
  tabBar: { display: 'flex', gap: '10px', marginBottom: '40px', flexWrap: 'wrap' },
  tabChip: { display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 20px', borderRadius: '25px', border: '1px solid #eee', background: '#fff', fontSize: '13px', fontWeight: '600', color: '#64748b', cursor: 'pointer', transition: 'all 0.2s' },
  tabChipActive: { background: '#333', color: '#fff', borderColor: '#333' },
  
  dashboardConfig: { display: 'flex', flexDirection: 'column' },
  subTabs: { display: 'flex', gap: '32px', borderBottom: '1px solid #f5f5f5', marginBottom: '32px' },
  subTab: { paddingBottom: '12px', fontSize: '14px', fontWeight: '700', color: '#999', border: 'none', background: 'none', cursor: 'pointer' },
  subTabActive: { color: '#333', borderBottom: '2px solid #333' },
  
  splitLayout: { display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '48px' },
  mainConfigPane: { display: 'flex', flexDirection: 'column' },
  paneHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' },
  widgetGrid: { display: 'flex', flexDirection: 'column', gap: '12px' },
  widgetRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', borderRadius: '16px', border: '1px solid #f0f0f0', background: '#fff' },
  widgetIcon: { width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  toggleBtn: { padding: '8px 16px', borderRadius: '8px', border: 'none', background: '#f5f5f5', fontSize: '11px', fontWeight: '800', color: '#999', cursor: 'pointer' },
  toggleBtnActive: { background: '#10b981', color: '#fff' },
  
  previewPane: { display: 'flex', flexDirection: 'column' },
  previewContainer: { padding: '32px', borderRadius: '20px', background: '#fafafa', border: '1px solid #f0f0f0', display: 'flex', flexDirection: 'column', gap: '16px', minHeight: '300px' },
  previewTile: { padding: '20px', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' },
  
  emptyView: { padding: '100px 40px', textAlign: 'center', background: '#fff', borderRadius: '24px', border: '1px dashed #ddd', display: 'flex', flexDirection: 'column', alignItems: 'center' },
};

export default ContentManagement;

