import { lazy, Suspense, useEffect, Component } from "react";
import { BrowserRouter, Navigate, Routes, Route, useLocation, Link } from "react-router-dom";
import Lenis from "lenis";
import RequireAuth from "@/components/auth/RequireAuth";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { adminSections } from "@/pages/admin/sections";

const Home = lazy(() => import("@/pages/Home"));
const Courses = lazy(() => import("@/pages/Courses"));
const CourseDetail = lazy(() => import("@/pages/CourseDetail"));
const About = lazy(() => import("@/pages/About"));
const Services = lazy(() => import("@/pages/Services"));
const Blog = lazy(() => import("@/pages/Blog"));
const BlogArticle = lazy(() => import("@/pages/BlogArticle"));
// const Membership = lazy(() => import("@/pages/Membership"));
const Contact = lazy(() => import("@/pages/Contact"));
const AuthPage = lazy(() => import("@/pages/AuthPage"));
const Profile = lazy(() => import("@/pages/Profile"));
const AdminLayout = lazy(() => import("@/pages/admin/AdminLayout"));
const ResourcePage = lazy(() => import("@/pages/admin/ResourcePage"));
const NotFound = lazy(() => import("@/pages/NotFound"));

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-forest px-6 text-center">
          <p className="text-2xl font-extrabold text-white">Something went wrong.</p>
          <Link to="/" className="rounded-full bg-mint px-6 py-3 font-bold text-forest">
            Back to Home
          </Link>
        </div>
      );
    }
    return this.props.children;
  }
}

function ScrollManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");

  return (
    <>
      <ErrorBoundary>
        {!isAdmin && <SmoothScroll />}
        <ScrollManager />
        <div className="App bg-white">
          {!isAdmin && <Navbar />}
          <main>
            <Suspense
              fallback={
                <div className="flex min-h-[60vh] items-center justify-center" role="status">
                  <span className="sr-only">Loading page</span>
                  <span className="h-8 w-8 animate-spin rounded-full border-4 border-forest/20 border-t-mint" />
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/courses/:id" element={<CourseDetail />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:id" element={<BlogArticle />} />
                {/* <Route path="/membership" element={<Membership />} /> */}
                <Route path="/contact" element={<Contact />} />
                <Route path="/login" element={<AuthPage key="login" mode="login" />} />
                <Route path="/register" element={<AuthPage key="register" mode="register" />} />
                <Route
                  path="/profile"
                  element={
                    <RequireAuth>
                      <Profile />
                    </RequireAuth>
                  }
                />
                <Route
                  path="/admin"
                  element={
                    <RequireAuth roles={["admin"]}>
                      <AdminLayout />
                    </RequireAuth>
                  }
                >
                  <Route index element={<Navigate to="blogs" replace />} />
                  {adminSections.map((section) => (
                    <Route
                      key={section.key}
                      path={section.path}
                      element={<ResourcePage key={section.key} section={section} />}
                    />
                  ))}
                  <Route path="*" element={<NotFound />} />
                </Route>
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          {!isAdmin && <Footer />}
        </div>
      </ErrorBoundary>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
