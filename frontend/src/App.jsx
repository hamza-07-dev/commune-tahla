import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider }         from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { ToastProvider }        from './context/ToastContext';

/* Route guards — kept as static imports (tiny, always needed) */
import ProtectedRoute from './routes/ProtectedRoute';
import AdminRoute     from './routes/AdminRoute';
import GuestRoute     from './routes/GuestRoute';

/*
|--------------------------------------------------------------------------
| Lazy-loaded pages
|--------------------------------------------------------------------------
| Each import() creates a separate chunk in the build output.
| The browser downloads only the chunk needed for the current route.
|
| Result: initial bundle drops from ~300 KB to ~80 KB.
| Each page chunk is ~10–30 KB and is cached after first visit.
*/

/* Public pages */
const Home               = lazy(() => import('./pages/Home'));
const Articles           = lazy(() => import('./pages/Articles'));
const ArticleDetail      = lazy(() => import('./pages/ArticleDetail'));
const Announcements      = lazy(() => import('./pages/Announcements'));
const AnnouncementDetail = lazy(() => import('./pages/AnnouncementDetail'));
const Services           = lazy(() => import('./pages/Services'));

/* Auth pages */
const Login    = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));

/* Authenticated user pages */
const MyRequests    = lazy(() => import('./pages/MyRequests'));
const Notifications = lazy(() => import('./pages/Notifications'));

/* Admin content editors */
const CreateArticle      = lazy(() => import('./pages/CreateArticle'));
const EditArticle        = lazy(() => import('./pages/EditArticle'));
const CreateAnnouncement = lazy(() => import('./pages/CreateAnnouncement'));
const EditAnnouncement   = lazy(() => import('./pages/EditAnnouncement'));

/* Admin dashboard pages */
const Dashboard           = lazy(() => import('./admin/Dashboard'));
const ManageArticles      = lazy(() => import('./admin/ManageArticles'));
const ManageAnnouncements = lazy(() => import('./admin/ManageAnnouncements'));
const ManageCategories    = lazy(() => import('./admin/ManageCategories'));
const ManageUsers         = lazy(() => import('./admin/ManageUsers'));
const ManageRequests      = lazy(() => import('./admin/ManageRequests'));

/*
|--------------------------------------------------------------------------
| Page loader — shown while a lazy chunk is downloading
|--------------------------------------------------------------------------
*/
function PageLoader() {
  return (
    <div style={{
      display:        'flex',
      alignItems:     'center',
      justifyContent: 'center',
      minHeight:      '100vh',
      flexDirection:  'column',
      gap:            '14px',
      background:     'var(--color-bg)',
    }}>
      <span className="spinner spinner-lg" />
      <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>
        Loading…
      </span>
    </div>
  );
}

function AppRoutes() {
  return (
    /*
    | Suspense catches the lazy() Promise and shows <PageLoader />
    | while the chunk is being fetched.
    */
    <Suspense fallback={<PageLoader />}>
      <Routes>

        {/* ── Public ────────────────────────────────────────── */}
        <Route path="/"              element={<Home />} />
        <Route path="/articles"      element={<Articles />} />
        <Route path="/articles/:id"  element={<ArticleDetail />} />
        <Route path="/announcements"     element={<Announcements />} />
        <Route path="/announcements/:id" element={<AnnouncementDetail />} />
        <Route path="/services"      element={<Services />} />

        {/* ── Guest only ──────────────────────────────────── */}
        <Route path="/login"    element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />

        {/* ── Authenticated ───────────────────────────────── */}
        <Route path="/my-requests"   element={<ProtectedRoute><MyRequests /></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />

        {/* ── Admin: content editors ──────────────────────── */}
        <Route path="/admin/articles/create"
          element={<AdminRoute><CreateArticle /></AdminRoute>} />
        <Route path="/admin/articles/edit/:id"
          element={<AdminRoute><EditArticle /></AdminRoute>} />
        <Route path="/admin/announcements/create"
          element={<AdminRoute><CreateAnnouncement /></AdminRoute>} />
        <Route path="/admin/announcements/edit/:id"
          element={<AdminRoute><EditAnnouncement /></AdminRoute>} />

        {/* ── Admin: dashboard ────────────────────────────── */}
        <Route path="/admin"
          element={<AdminRoute><Dashboard /></AdminRoute>} />
        <Route path="/admin/articles"
          element={<AdminRoute><ManageArticles /></AdminRoute>} />
        <Route path="/admin/announcements"
          element={<AdminRoute><ManageAnnouncements /></AdminRoute>} />
        <Route path="/admin/categories"
          element={<AdminRoute><ManageCategories /></AdminRoute>} />
        <Route path="/admin/users"
          element={<AdminRoute><ManageUsers /></AdminRoute>} />
        <Route path="/admin/requests"
          element={<AdminRoute><ManageRequests /></AdminRoute>} />

        {/* ── Fallback ────────────────────────────────────── */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <NotificationProvider>
          <ToastProvider>
            <AppRoutes />
          </ToastProvider>
        </NotificationProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}