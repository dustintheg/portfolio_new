'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ThemeToggle } from './ThemeToggle';

export function NavMenu() {
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <div className="nav-menu">
      <button
        className="nav-menu-toggle"
        type="button"
        aria-label={open ? 'Navigation schließen' : 'Navigation öffnen'}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span />
      </button>

      {open && (
        <div className="nav-panel">
          <Link href="#work" onClick={closeMenu}>Work</Link>
          <Link href="#about" onClick={closeMenu}>About</Link>
          <Link href="#contact" onClick={closeMenu}>Contact</Link>
          <div className="nav-panel-theme">
            <span>Theme</span>
            <ThemeToggle />
          </div>
        </div>
      )}
    </div>
  );
}
