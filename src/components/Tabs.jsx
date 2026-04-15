import React from 'react';

const Tabs = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'school_info', label: 'School Information' },
    { id: 'academic_year', label: 'Academic Year' },
    { id: 'curriculum', label: 'Curriculum System' },
    { id: 'grading', label: 'Grading System' },
    { id: 'attendance', label: 'Attendance System' },
  ];

  return (
    <div style={styles.tabsContainer}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          style={{
            ...styles.tab,
            ...(activeTab === tab.id ? styles.activeTab : styles.inactiveTab)
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

const styles = {
  tabsContainer: {
    display: 'flex',
    background: '#888', // Background for the whole tab row to match screenshot
    padding: '10px 10px 0 10px',
  },
  tab: {
    padding: '10px 16px',
    fontSize: '13px',
    fontWeight: '600',
    border: 'none',
    borderTopLeftRadius: '12px',
    borderTopRightRadius: '12px',
    cursor: 'pointer',
    flex: 1,
    textAlign: 'center',
    transition: 'var(--transition)',
  },
  activeTab: {
    background: '#FFFFFF',
    color: '#333333',
    boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
  },
  inactiveTab: {
    background: '#666666',
    color: '#BDBDBD',
  }
};

export default Tabs;
