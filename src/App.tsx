import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Home } from './pages/Home';
import { Study } from './pages/Study';
import { Review } from './pages/Review';
import { Settings } from './pages/Settings';
import { BookOpenText, CardsThree, GearSix, House } from '@phosphor-icons/react';

function NavBar() {
  const location = useLocation();
  const items = [
    { path: '/', label: 'Home', icon: House },
    { path: '/study', label: 'Study', icon: BookOpenText },
    { path: '/review', label: 'Review', icon: CardsThree },
    { path: '/settings', label: 'Settings', icon: GearSix },
  ];

  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {items.map(item => (
        <Link
          key={item.path}
          to={item.path}
          aria-current={location.pathname === item.path ? 'page' : undefined}
          className={`nav-link${location.pathname === item.path ? ' is-active' : ''}`}
        >
          <item.icon className="nav-icon" size={21} weight={location.pathname === item.path ? 'fill' : 'regular'} aria-hidden="true" />
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

function AppShell() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <div className="app-frame">
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/study" element={<Study />} />
          <Route path="/review" element={<Review />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
      <NavBar />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
