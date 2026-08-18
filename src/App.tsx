import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { CompareProvider } from './context/CompareContext';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { PokemonDetailPage } from './pages/PokemonDetailPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { ComparePage } from './pages/ComparePage';

// Helper to scroll to top automatically on route transitions
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <ToastProvider>
        <FavoritesProvider>
          <CompareProvider>
            <BrowserRouter>
              <ScrollToTop />
              <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 transition-colors duration-300 antialiased selection:bg-rose-500 selection:text-white">
                <Navbar />

                <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/pokemon/:name" element={<PokemonDetailPage />} />
                    <Route path="/favorites" element={<FavoritesPage />} />
                    <Route path="/compare" element={<ComparePage />} />
                    <Route path="*" element={<HomePage />} />
                  </Routes>
                </div>

                {/* Footer */}
                <footer className="w-full border-t border-slate-200/80 dark:border-slate-800/80 py-8 px-4 sm:px-6 lg:px-8 mt-auto bg-white/40 dark:bg-slate-950/40 backdrop-blur-md">
                  <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                    <p className="flex items-center gap-1.5">
                      <span>PokéExplorer © {new Date().getFullYear()}</span>
                      <span>·</span>
                      <span>Powered by PokéAPI</span>
                    </p>
                    <p className="font-mono">
                      Crafted with React, TypeScript, Tailwind CSS & Framer Motion
                    </p>
                  </div>
                </footer>
              </div>
            </BrowserRouter>
          </CompareProvider>
        </FavoritesProvider>
      </ToastProvider>
    </ThemeProvider>
  );
};

export default App;
