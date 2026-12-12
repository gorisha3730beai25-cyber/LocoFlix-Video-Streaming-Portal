import { useEffect, useState } from 'react';
import Loader from './components/Loader.jsx';
import LegacyBridge from './components/LegacyBridge.jsx';
import AuthModals from './components/AuthModals.jsx';
import HomePage from './pages/HomePage.jsx';
import StreamingPage from './pages/StreamingPage.jsx';
import { preloadMovieImages } from './services/movieService.js';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    document.body.classList.add('loader-page');

    const minimumLoaderTime = new Promise((resolve) => {
      window.setTimeout(resolve, 5000);
    });

    const posterPreload = Promise.race([
      preloadMovieImages(),
      new Promise((resolve) => window.setTimeout(resolve, 4500)),
    ]);

    Promise.all([posterPreload, minimumLoaderTime]).then(() => {
      if (active) {
        document.body.classList.remove('loader-page');
        setIsLoading(false);
      }
    });

    return () => {
      active = false;
      document.body.classList.remove('loader-page');
    };
  }, []);

  if (isLoading) return <Loader />;

  return (
    <>
      <HomePage />
      <StreamingPage />
      <AuthModals />
      <LegacyBridge />
    </>
  );
}
