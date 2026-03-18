import { NavLink } from 'react-router-dom';
import { navigationCopy, systemCopy } from '../content';
import { appRoutes } from '../lib/routes';
import { RibbonTag } from './RibbonTag';

export function MainNav() {
  return (
    <nav className="main-nav" aria-label="Primary">
      <NavLink to={appRoutes.home} className="logo-link">
        {navigationCopy.logoLabel}
      </NavLink>

      <div className="nav-links">
        {navigationCopy.items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
          >
            {item.label}
          </NavLink>
        ))}
      </div>

      <RibbonTag tone="muted">{systemCopy.statusBar.modeHint}</RibbonTag>
    </nav>
  );
}
