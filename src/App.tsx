import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { About } from './pages/About';
import { Evolution } from './pages/Evolution';
import { Explore } from './pages/Explore';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { Shankara } from './pages/Shankara';
import { TattvaPage } from './pages/TattvaPage';
import { Tattvas } from './pages/Tattvas';
import { TextPage } from './pages/TextPage';

// three.js is heavy, so the 3D Cosmos loads only when it is opened.
const Cosmos = lazy(() => import('./pages/Cosmos').then((m) => ({ default: m.Cosmos })));

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="evolution" element={<Evolution />} />
        <Route
          path="cosmos"
          element={
            <Suspense fallback={<p className="loading">Gathering the smoke…</p>}>
              <Cosmos />
            </Suspense>
          }
        />
        <Route path="explore" element={<Explore />} />
        <Route path="explore/:slug" element={<TextPage />} />
        <Route path="tattva" element={<Tattvas />} />
        <Route path="tattva/:slug" element={<TattvaPage />} />
        <Route path="shankara" element={<Shankara />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
