import '../Header.css'; 
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Header() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <h1 className="logo">Promote Services & Bewerben</h1>
        <nav>
          <ul className="nav-list">
            <li><Link to="/" className="nav-link">Home</Link></li>
            <li 
              className="nav-link-dropdown"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
              style={{ position: 'relative' }}
            >
              <span className="nav-link" style={{ cursor: 'pointer' }}>Services ▾</span>
              {dropdownOpen && (
                <ul className="dropdown-menu">
                  <li>
                    <Link to="/services/promote" className="dropdown-link" onClick={() => setDropdownOpen(false)}>
                      Promote
                    </Link>
                    <Link to="/services/bewerben" className="dropdown-link" onClick={() => setDropdownOpen(false)}>
                      Bewerben
                    </Link>
                  </li>
                  {/* Weitere Services können hier ergänzt werden */}
                </ul>
              )}
            </li>
            <li><Link to="/about" className="nav-link">About</Link></li>
            <li><Link to="/contact" className="nav-link">Contact</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
