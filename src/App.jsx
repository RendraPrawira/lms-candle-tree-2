import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Tabs from './components/Tabs';
import SchoolInfo from './components/SchoolInfo';
import CurriculumSystem from './components/CurriculumSystem';
import AcademicYear from './components/AcademicYear';
import GradingSystem from './components/GradingSystem';
import AttendanceSystem from './components/AttendanceSystem';
import FeatureControl from './components/FeatureControl';
import ContentManagement from './components/ContentManagement';
import MasterData from './components/MasterData';
import UserManagement from './components/UserManagement';

const FeatureControlTabs = () => (
  <div style={{
    display: 'flex',
    background: '#888',
    padding: '10px 10px 0 10px',
  }}>
    <button style={{
      padding: '10px 24px',
      fontSize: '13px',
      fontWeight: '600',
      border: 'none',
      borderTopLeftRadius: '12px',
      borderTopRightRadius: '12px',
      cursor: 'pointer',
      textAlign: 'center',
      background: '#FFFFFF',
      color: '#333333',
      boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
      width: 'calc(100% / 6)',
    }}>
      Feature Control
    </button>
  </div>
);

const ContentManagementTabs = () => (
  <div style={{
    display: 'flex',
    background: '#888',
    padding: '10px 10px 0 10px',
  }}>
    <button style={{
      padding: '10px 24px',
      fontSize: '13px',
      fontWeight: '600',
      border: 'none',
      borderTopLeftRadius: '12px',
      borderTopRightRadius: '12px',
      cursor: 'pointer',
      textAlign: 'center',
      background: '#FFFFFF',
      color: '#333333',
      boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
      width: 'calc(100% / 6)',
    }}>
      Content Management
    </button>
  </div>
);
const MasterDataTabs = () => (
  <div style={{
    display: 'flex',
    background: '#888',
    padding: '10px 10px 0 10px',
  }}>
    <button style={{
      padding: '10px 24px',
      fontSize: '13px',
      fontWeight: '600',
      border: 'none',
      borderTopLeftRadius: '12px',
      borderTopRightRadius: '12px',
      cursor: 'pointer',
      textAlign: 'center',
      background: '#FFFFFF',
      color: '#333333',
      boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
      width: 'calc(100% / 6)',
    }}>
      Master Data
    </button>
  </div>
);
const UserManagementTabs = () => (
  <div style={{
    display: 'flex',
    background: '#888',
    padding: '10px 10px 0 10px',
  }}>
    <button style={{
      padding: '10px 24px',
      fontSize: '13px',
      fontWeight: '600',
      border: 'none',
      borderTopLeftRadius: '12px',
      borderTopRightRadius: '12px',
      cursor: 'pointer',
      textAlign: 'center',
      background: '#FFFFFF',
      color: '#333333',
      boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
      width: 'calc(100% / 6)',
    }}>
      User Management
    </button>
  </div>
);

function App() {
  const [activePersona, setActivePersona] = useState('admin');
  const [activeView, setActiveView] = useState('general_settings');
  const [activeSettingsTab, setActiveSettingsTab] = useState('school_info');
  
  // Shared state for Educational Levels
  const [levels, setLevels] = useState([
    { name: 'Primary School', type: 'Primary School' },
    { name: 'Junior High School', type: 'Junior High School' },
    { name: 'Senior High School', type: 'High School' }
  ]);

  const renderViewContent = () => {
    switch (activeView) {
      case 'general_settings':
        return (
          <div className="card" style={styles.mainCard}>
            <Tabs activeTab={activeSettingsTab} setActiveTab={setActiveSettingsTab} />
            <div style={styles.tabPane}>
              {renderSettingsTabContent()}
            </div>
          </div>
        );
      case 'feature_control':
        return (
          <div className="card" style={styles.mainCard}>
            <FeatureControlTabs />
            <div style={styles.tabPane}>
              <FeatureControl />
            </div>
          </div>
        );
      case 'content_management':
        return (
          <div className="card" style={styles.mainCard}>
            <ContentManagementTabs />
            <div style={styles.tabPane}>
              <ContentManagement levels={levels} />
            </div>
          </div>
        );
      case 'master_data':
        return (
          <div className="card" style={styles.mainCard}>
            <MasterDataTabs />
            <div style={styles.tabPane}>
              <MasterData />
            </div>
          </div>
        );
      case 'user_management':
        return (
          <div className="card" style={styles.mainCard}>
            <UserManagementTabs />
            <div style={styles.tabPane}>
              <UserManagement />
            </div>
          </div>
        );
      case 'dashboard':
        return <div style={{padding: '40px', color: '#666'}}>Dashboard Content (Coming Soon)</div>;
      default:
        return (
          <div style={{padding: '40px', color: '#666'}}>
            {activeView.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')} Content (Coming Soon)
          </div>
        );
    }
  };

  const renderSettingsTabContent = () => {
    switch (activeSettingsTab) {
      case 'school_info':
        return <SchoolInfo levels={levels} setLevels={setLevels} />;
      case 'academic_year':
        return <AcademicYear />;
      case 'curriculum':
        return <CurriculumSystem />;
      case 'grading':
        return <GradingSystem />;
      case 'attendance':
        return <AttendanceSystem />;
      default:
        return <SchoolInfo />;
    }
  };

  return (
    <div style={styles.appContainer}>
      <Sidebar 
        activeTab={activeView} 
        setActiveTab={setActiveView} 
        activePersona={activePersona}
      />
      <div style={styles.mainWrapper}>
        <Header 
          activePersona={activePersona} 
          setActivePersona={setActivePersona} 
        />
        <main style={styles.content}>
          {renderViewContent()}
        </main>
      </div>
    </div>
  );
}

const styles = {
  appContainer: {
    display: 'flex',
    minHeight: '100vh',
    width: '100%',
  },
  mainWrapper: {
    flex: 1,
    marginLeft: 'var(--sidebar-width)',
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--bg-app)',
  },
  content: {
    padding: '30px',
    flex: 1,
  },
  mainCard: {
    padding: 0, // Let internal padding handle it or specific sections
    minHeight: 'calc(100vh - 160px)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  tabPane: {
    padding: '30px 40px',
    flex: 1,
    overflowY: 'auto',
  }
};

export default App;
