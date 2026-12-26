import { Suspense, useEffect, Component } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ContactFloat from './components/ContactFloat/ContactFloat';
import ScrollToTopButton from './components/ScrollToTop/ScrollToTopButton';
import StructuredData from './components/StructuredData/StructuredData';
import PageSkeleton from './components/Skeleton/Skeleton';
import { routes } from './routes';
import { initAnalytics, trackPageView } from './utils/analytics';
import { getSeoData } from './utils/seo';

/**
 * ErrorBoundary — Catches runtime errors and displays fallback UI
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('App Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // index.html is already reloading the page to fetch a missing file
      if (window.__pageReloading) return <PageSkeleton />;
      return (
        <div className="status-page">
          <div className="container">
            <h1>Something went wrong</h1>
            <p>Please go back to the home page and try again, or call us if the problem continues.</p>
            <div className="button-row">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => { this.setState({ hasError: false, error: null }); window.location.href = '/'; }}
              >
                Go to Home
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

/**
 * ScrollToTop — Scroll to top on route change
 */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/**
 * PageTracker — Track page views on route change
 */
function PageTracker() {
  const location = useLocation();
  useEffect(() => {
    const seo = getSeoData(location.pathname);
    trackPageView(location.pathname, seo.title);
  }, [location.pathname]);
  return null;
}

/**
 * Loading fallback for lazy-loaded pages
 */
function PageLoader() {
  return <PageSkeleton />;
}

/**
 * AppLayout — Global shell with Header, Footer, ContactFloat
 */
function AppLayout() {
  return (
    <>
      <ScrollToTop />
      <PageTracker />
      <StructuredData />
      <Header />
      <main id="main-content">
        <ErrorBoundary>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {routes.map(({ path, element: Element }) => (
                <Route key={path} path={path} element={<Element />} />
              ))}
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <ContactFloat />
      <ScrollToTopButton />
    </>
  );
}

export default function App() {
  useEffect(() => {
    initAnalytics();
  }, []);

  return (
    <ErrorBoundary>
      <HelmetProvider>
        <BrowserRouter>
          <AppLayout />
        </BrowserRouter>
      </HelmetProvider>
    </ErrorBoundary>
  );
}
