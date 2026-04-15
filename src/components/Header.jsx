import React from 'react';
import { Search, Bell, User } from 'lucide-react';

const Header = ({ activePersona, setActivePersona }) => {
  const personas = [
    { id: 'admin', label: 'Administrator', color: '#333333' },
    { id: 'teacher', label: 'Teacher', color: '#b23a8e' },
    { id: 'student', label: 'Student', color: '#1a4d2e' },
    { id: 'parent', label: 'Parent', color: '#003399' },
  ];

  const currentPersona = personas.find(p => p.id === activePersona) || personas[0];

  return (
    <header style={styles.header}>
      <div style={styles.logoSection}>
        <div style={styles.logoContainer}>
          <div style={{...styles.logoBox, background: currentPersona.color}}>
            <span style={styles.logoTextMain}>SEKOLAH</span>
            <span style={styles.logoTextSub}>ABC</span>
          </div>
        </div>
        
        <div style={styles.personaContainer}>
          <span style={{...styles.roleText, color: currentPersona.color}}>{currentPersona.label}</span>
          <select 
            value={activePersona} 
            onChange={(e) => setActivePersona(e.target.value)}
            style={styles.personaSelect}
          >
            {personas.map(p => (
              <option key={p.id} value={p.id}>{p.label}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div style={styles.actionsSection}>
        <div style={styles.searchContainer}>
          <Search size={18} style={styles.searchIcon} />
          <input 
            type="text" 
            placeholder="Search..." 
            style={styles.searchInput} 
          />
        </div>
        
        <div style={styles.iconGroup}>
          <div style={styles.iconCircle}>
            <Bell size={20} color="var(--text-main)" />
          </div>
          <div style={styles.iconCircle}>
            <User size={20} color="var(--text-main)" />
          </div>
        </div>
      </div>
    </header>
  );
};

const styles = {
  header: {
    height: 'var(--header-height)',
    width: '100%',
    padding: '0 30px',
    background: 'var(--bg-header)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'sticky',
    top: 0,
    zIndex: 90,
  },
  logoSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  personaContainer: {
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    marginLeft: '20px',
  },
  personaSelect: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    opacity: 0,
    cursor: 'pointer',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
  },
  logoBox: {
    background: '#4CAF50',
    padding: '4px 8px',
    borderRadius: '4px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0px',
  },
  logoTextMain: {
    color: 'white',
    fontSize: '10px',
    fontWeight: '800',
    letterSpacing: '0.5px',
  },
  logoTextSub: {
    color: '#FFEB3B',
    fontSize: '14px',
    fontWeight: '900',
  },
  roleText: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#333',
  },
  actionsSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    flex: 1,
    justifyContent: 'flex-end',
  },
  searchContainer: {
    display: 'flex',
    alignItems: 'center',
    background: '#F0F0F0',
    borderRadius: '8px',
    padding: '8px 16px',
    width: '100%',
    maxWidth: '400px',
  },
  searchIcon: {
    color: '#999',
    marginRight: '10px',
  },
  searchInput: {
    border: 'none',
    background: 'transparent',
    outline: 'none',
    width: '100%',
    color: '#333',
  },
  iconGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  iconCircle: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid #E0E0E0',
    cursor: 'pointer',
    transition: 'var(--transition)',
  }
};

export default Header;
