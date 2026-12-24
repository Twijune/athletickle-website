import type { RouteObject } from 'react-router-dom'
import Design10 from './designs/Design10'
import Edition from './pages/Edition'
import About from './pages/About'
import BlogIndex from './pages/BlogIndex'
import BlogPost from './pages/BlogPost'
import Contact from './pages/Contact'
import Exercise from './pages/Exercise'
import NotFound from './pages/NotFound'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'

// Every route here needs prerendered pages in getStaticRoutes()
// (src/entry-server.tsx); tests/routes.test.ts fails otherwise.
// English blog lives at unprefixed /blog; fr/de/es are path-prefixed.
export const routes: RouteObject[] = [
  { path: '/', element: <Design10 /> },
  { path: '/parkour', element: <Edition edition="parkour" /> },
  { path: '/strength', element: <Edition edition="strength" /> },
  { path: '/about', element: <About /> },
  { path: '/terms', element: <Terms /> },
  { path: '/privacy', element: <Privacy /> },
  { path: '/fi/terms', element: <Terms lang="fi" /> },
  { path: '/fi/privacy', element: <Privacy lang="fi" /> },
  { path: '/contact', element: <Contact /> },
  { path: '/exercises/:slug', element: <Exercise /> },
  { path: '/blog', element: <BlogIndex /> },
  { path: '/blog/:slug', element: <BlogPost /> },
  { path: '/:lang/blog', element: <BlogIndex /> },
  { path: '/:lang/blog/:slug', element: <BlogPost /> },
  { path: '*', element: <NotFound /> },
]
