import React from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  UserCog, 
  FileText, 
  Settings, 
  Mail, 
  ClipboardList, 
  Users, 
  UserCheck, 
  CircleDollarSign, 
  UserCircle,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  BookOpen,
  Target,
  Navigation,
  ClipboardCheck,
  RotateCcw,
  FolderOpen,
  FileEdit,
  GraduationCap,
  BarChart3,
  ShieldCheck,
  Database,
  CalendarDays,
  Menu
} from 'lucide-react';
import { roleAllowedItems } from '../config/permissions';

const personaAccents = {
  admin: '#333333',
  teacher: '#b23a8e',
  student: '#1a4d2e',
  parent: '#003399'
};

const Sidebar = ({ activeTab, setActiveTab, activePersona }) => {
  const accentColor = personaAccents[activePersona] || '#757575';
  const [expandedMenus, setExpandedMenus] = React.useState({
    teaching: false,
    assessment: false,
    admin: activePersona === 'admin'
  });

  const toggleExpand = (id) => {
    setExpandedMenus(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'calendar', label: 'Calendar & Schedule', icon: Calendar },
    { 
      id: 'teaching', 
      label: 'Teaching Admin', 
      icon: UserCog, 
      hasDropdown: true,
      subItems: [
        { id: 'learning_outcome', label: 'Learning Outcome', icon: BookOpen },
        { id: 'learning_objective', label: 'Learning Objective', icon: Target },
        { id: 'learning_path', label: 'Learning Path', icon: Navigation },
        { id: 'lesson_plan', label: 'Lesson Plan', icon: ClipboardCheck },
        { id: 'daily_reflection', label: 'Daily Reflection', icon: RotateCcw },
        { id: 'learning_material', label: 'Learning Material', icon: FolderOpen },
      ]
    },
    { 
      id: 'assessment', 
      label: 'Assessment', 
      icon: FileText, 
      hasDropdown: true,
      subItems: [
        { id: 'assignment_exam', label: 'Assignment & Exam', icon: FileEdit },
        { id: 'grade', label: 'Grade', icon: GraduationCap },
        { id: 'report', label: 'Report', icon: BarChart3 },
      ]
    },
    { id: 'message', label: 'Message', icon: Mail },
    { id: 'attendance', label: 'Attendance', icon: ClipboardList },
    { id: 'student', label: 'Student', icon: Users },
    { id: 'teacher_attendance', label: 'Teacher Attendance', icon: UserCheck },
    { id: 'salary', label: 'Salary', icon: CircleDollarSign },
    { 
      id: 'admin', 
      label: 'Admin Panel', 
      icon: LayoutDashboard,
      hasDropdown: true,
      subItems: [
        { id: 'general_settings', label: 'General Settings', icon: Settings },
        { id: 'content_management', label: 'Content Management', icon: Database },
        { id: 'feature_control', label: 'Feature Control', icon: ShieldCheck },
        { id: 'master_data', label: 'Master Data', icon: FolderOpen },
        { id: 'user_management', label: 'User Management', icon: Users },
        { id: 'calendar_management', label: 'Calendar Management', icon: CalendarDays },
      ]
    },
  ];

  const allowedLabels = roleAllowedItems[activePersona] || [];
  
  const filteredMenuItems = menuItems.filter(item => {
    // If it has subItems, check if any subItem is allowed
    if (item.subItems) {
      item.subItems = item.subItems.filter(sub => allowedLabels.includes(sub.label));
      return item.subItems.length > 0;
    }
    return allowedLabels.includes(item.label);
  });

  return (
    <aside style={{...styles.sidebar, background: accentColor}}>
      <div style={styles.profileSection}>
        <div style={styles.avatarPlaceholder}>
          <img 
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${activePersona}`} 
            alt="User" 
            style={styles.avatar} 
          />
        </div>
      </div>

      <nav style={styles.nav}>
        {filteredMenuItems.map((item) => (
          <div key={item.id}>
            <div 
              onClick={() => item.hasDropdown ? toggleExpand(item.id) : setActiveTab(item.id)}
              style={{
                ...styles.navItem,
                ...(activeTab === item.id ? styles.activeNavItem : {})
              }}
            >
              <div style={styles.navItemContent}>
                <item.icon size={20} style={styles.icon} />
                <span style={styles.label}>{item.label}</span>
              </div>
              {item.hasDropdown && (
                expandedMenus[item.id] ? <ChevronUp size={16} style={styles.chevron} /> : <ChevronDown size={16} style={styles.chevron} />
              )}
            </div>
            
            {item.hasDropdown && expandedMenus[item.id] && (
              <div style={styles.subMenu}>
                {item.subItems.map((sub) => (
                  <div 
                    key={sub.id} 
                    onClick={() => setActiveTab(sub.id)}
                    style={{
                      ...styles.subNavItem,
                      ...(activeTab === sub.id ? styles.activeSubNavItem : {})
                    }}
                  >
                    <sub.icon size={18} style={styles.icon} />
                    <span style={styles.subLabel}>{sub.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      <div style={styles.collapseBtn}>
        <ChevronLeft size={20} color="white" />
      </div>
    </aside>
  );
};

const styles = {
  sidebar: {
    width: 'var(--sidebar-width)',
    height: '100vh',
    background: 'var(--bg-sidebar)',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    position: 'fixed',
    left: 0,
    top: 0,
    zIndex: 100,
    boxShadow: '2px 0 10px rgba(0,0,0,0.1)',
  },
  profileSection: {
    padding: '40px 20px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarPlaceholder: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.2)',
    overflow: 'hidden',
    border: '4px solid rgba(255,255,255,0.1)',
  },
  avatar: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    padding: '0 10px',
    flex: 1,
    overflowY: 'auto',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '12px 16px',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'var(--transition)',
    color: 'rgba(255,255,255,0.8)',
  },
  activeNavItem: {
    background: 'rgba(0,0,0,0.2)',
    color: 'white',
  },
  navItemContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  icon: {
    opacity: 0.9,
  },
  label: {
    fontSize: '14px',
    fontWeight: '500',
  },
  subLabel: {
    fontSize: '13px',
    fontWeight: '400',
  },
  chevron: {
    opacity: 0.6,
  },
  subMenu: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    marginTop: '4px',
    marginBottom: '8px',
  },
  subNavItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '10px 16px 10px 48px',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'var(--transition)',
    color: 'rgba(255,255,255,0.7)',
  },
  activeSubNavItem: {
    background: 'rgba(255,255,255,0.1)',
    color: 'white',
  },
  collapseBtn: {
    padding: '20px',
    display: 'flex',
    justifyContent: 'flex-end',
    cursor: 'pointer',
  }
};

export default Sidebar;
