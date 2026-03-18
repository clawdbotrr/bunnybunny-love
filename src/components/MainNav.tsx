import { NavLink } from 'react-router-dom';
import { navigationCopy, siteCopy } from '../content';
import { appRoutes } from '../lib/routes';
import { useAppStore } from '../store/useAppStore';
import { RibbonTag } from './RibbonTag';

export function MainNav() {
  const themeMode = useAppStore((state) => state.themeMode);
  const modeLabel = themeMode === 'midnight' ? siteCopy.homeModeLabel.midnight : siteCopy.homeModeLabel.day;

  return (
    <nav className="main-nav" aria-label="Primary">
      <NavLink to={appRoutes.home} className="logo-link">
        <span className="logo-link__mark" aria-hidden="true" />
        <span className="logo-link__name">{navigationCopy.logoLabel}</span>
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

      <div className="main-nav__aside">
        <RibbonTag tone={themeMode === 'midnight' ? 'glow' : 'muted'}>{modeLabel}</RibbonTag>
      </div>
    </nav>
  );
}
