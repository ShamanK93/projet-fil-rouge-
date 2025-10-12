import React from 'react';

function ThemeToggle({ toggleTheme, darkMode }) {
  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      {darkMode ? '🌞 Mode clair' : '🌙 Mode sombre'}
    </button>
  );
}

export default ThemeToggle;
