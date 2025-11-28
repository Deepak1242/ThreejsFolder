import React from 'react';

function Navbar () {
  const navStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0)',
    color: 'white',
    zIndex: 10000,
    padding: '1rem 2rem',
    backdropFilter: 'blur(5px)'
  };

  const containerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '5rem',
    padding: '0 2rem',
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const listStyle = {
    display: 'flex',
    gap: '2rem',
    listStyle: 'none'
  };

  const listItemStyle = {
    cursor: 'pointer',
    transition: 'color 0.2s'
  };

  const listItemHoverStyle = {
    color: '#9ca3af',
    transition: 'color 0.2s'
  };

  return (
    <nav style={navStyle}>
      <div style={containerStyle}>
        <div style={{ fontSize: '1.125rem', fontWeight: 'bold' }}>
          Logo
        </div>
        <ul style={listStyle}>
          <li 
            style={listItemStyle}
            onMouseOver={(e) => e.currentTarget.style.color = '#9ca3af'}
            onMouseOut={(e) => e.currentTarget.style.color = 'white'}
          >
            Home
          </li>
          <li 
            style={listItemStyle}
            onMouseOver={(e) => e.currentTarget.style.color = '#9ca3af'}
            onMouseOut={(e) => e.currentTarget.style.color = 'white'}
          >
            Services
          </li>
          <li 
            style={listItemStyle}
            onMouseOver={(e) => e.currentTarget.style.color = '#9ca3af'}
            onMouseOut={(e) => e.currentTarget.style.color = 'white'}
          >
            About
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
