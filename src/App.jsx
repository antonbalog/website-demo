import { useEffect, useRef, useState } from 'react'
import Logo from './components/Logo/Logo.jsx'
import Services from './components/Services/Services.jsx'
import ServiceDetail from './components/ServiceDetail/ServiceDetail.jsx'
import Intro from './components/Intro/Intro.jsx'
import ContactButton from './components/ContactButton/ContactButton.jsx';
import ThemeSwitcher from './components/ThemeSwitcher/ThemeSwitcher.jsx';
import { Routes, Route, useLocation } from 'react-router';
import Contact from './pages/Contact/Contact.jsx';

const App = () => {
  const { pathname } = useLocation()
  const [activeService, setActiveService] = useState(null)
  const [revealKey, setRevealKey] = useState(0);
  const servicesRef = useRef(null)
  const detailRef = useRef(null)

  const selectService = (id) => {
    setActiveService(id);
    setRevealKey((previous) => previous + 1);
  };

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (
        event.target instanceof Element &&
        event.target.closest('.theme-switcher')
      ) {
        return;
      }

      const isInside = [servicesRef, detailRef].some((ref) =>
        ref.current?.contains(event.target)
      )
      if (!isInside) {
        setActiveService(null)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveService(null)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <div className="app">
      <Logo />
      <ContactButton />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Services
                ref={servicesRef}
                activeId={activeService}
                onSelect={selectService}
              />

              <ServiceDetail
                key={revealKey}
                ref={detailRef}
                serviceId={activeService}
                onSelect={selectService}
              />

              <Intro />
            </>
          }
        />

        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* On the contact page the switcher is desktop-only; on mobile it would sit alone above the content */}
      <ThemeSwitcher hideOnMobile={pathname === '/contact'} />
    </div>
  );
}

export default App
