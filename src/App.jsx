import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "./store/useAuthStore";
import { Loader } from "./components/Common/Loader";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { AdminLayout } from "./layouts/AdminLayout";
import { DashboardHome } from "./pages/admin/DashboardHome";
import { ProductsAdmin } from "./pages/admin/ProductsAdmin";
import { ProductForm } from "./pages/admin/ProductForm";
import { PlaceholderAdmin } from "./pages/admin/PlaceholderAdmin";
import { PublicLayout } from "./layouts/PublicLayout";

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return show ? (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="back-to-top"
      style={{
        position: "fixed",
        bottom: 32,
        right: 32,
        zIndex: 980,
        width: 44,
        height: 44,
        background: "var(--red)",
        border: "none",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        boxShadow: "var(--sh-r)",
        animation: "fadeIn .3s ease both",
        transition: "transform .22s,background .2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "var(--red2)";
        e.currentTarget.style.transform = "translateY(-3px) scale(1.05)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "var(--red)";
        e.currentTarget.style.transform = "none";
      }}
      aria-label="Back to top"
    >
      <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  ) : null;
}

// Protected Route Component
function ProtectedRoute({ children, requireAdmin = false }) {
  const { user, role, loading } = useAuthStore();
  
  if (loading) return <Loader done={false} />;
  if (!user) return <Navigate to="/login" replace />;
  if (requireAdmin && role !== 'admin') return <Navigate to="/" replace />;
  
  return children;
}

// ==================== 404 TEST CASE START ====================
function Error404View() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Page Not Found";
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const requestedPath =
    typeof window !== "undefined" && window.location.pathname !== "/"
      ? window.location.pathname
      : "/example";

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        background: "#ffffff",
        color: "#222222",
        zIndex: 999999,
        overflow: "auto",
        padding: "15px",
        boxSizing: "border-box",
        fontFamily: "arial, sans-serif",
      }}
    >
      <div
        style={{
          margin: "7% auto 0",
          maxWidth: "620px",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          boxSizing: "border-box",
        }}
      >
        <div style={{ maxWidth: "390px" }}>
          <div style={{ marginBottom: "11px", marginLeft: "-5px" }}>
            <img
              src="/googlelogo.png"
              onError={(e) => {
                e.currentTarget.src =
                  "https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_150x54dp.png";
              }}
              alt="Google"
              width={150}
              height={54}
              style={{ border: 0, display: "inline-block" }}
            />
          </div>

          <p
            style={{
              margin: "11px 0 22px",
              fontSize: "15px",
              lineHeight: "22px",
              color: "#222222",
            }}
          >
            <b style={{ fontWeight: "bold" }}>404.</b>{" "}
            <span style={{ color: "#777777", textDecoration: "none" }}>
              That’s an error.
            </span>
          </p>

          <p
            style={{
              margin: "11px 0 22px",
              fontSize: "15px",
              lineHeight: "22px",
              color: "#222222",
            }}
          >
            The requested URL{" "}
            <code
              style={{
                fontFamily: "arial, sans-serif",
                fontSize: "15px",
                lineHeight: "22px",
              }}
            >
              {requestedPath}
            </code>{" "}
            was not found on this server.{" "}
            <span style={{ color: "#777777", textDecoration: "none" }}>
              That’s all we know.
            </span>
          </p>
        </div>

        <div style={{ flexShrink: 0, marginTop: "1px", marginLeft: "20px" }}>
          <img
            src="/robot.png"
            onError={(e) => {
              e.currentTarget.src =
                "https://www.google.com/images/errors/robot.png";
            }}
            alt=""
            width={195}
            style={{ display: "block", border: 0 }}
          />
        </div>
      </div>
    </div>
  );
}
// ==================== 404 TEST CASE END ====================

export default function App() {
  // TEST CASE: Display 404 Error
  return <Error404View />;

  /* ORIGINAL CODE PRESERVED BELOW FOR EASY REVERSION
  const [loaded, setLoaded] = useState(false);
  const { loading: authLoading } = useAuthStore();

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1900);
    return () => clearTimeout(t);
  }, []);

  const isReady = loaded && !authLoading;

  return (
    <>
      <Loader done={isReady} />
      {isReady && (
        <>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
            </Route>
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute requireAdmin={true}>
                  <AdminLayout />
                </ProtectedRoute>
              } 
            >
              <Route index element={<Navigate to="products" replace />} />
              <Route path="products" element={<ProductsAdmin />} />
              <Route path="products/new" element={<ProductForm />} />
              <Route path="products/:id/edit" element={<ProductForm />} />
            </Route>
          </Routes>
          <BackToTop />
        </>
      )}
    </>
  );
  */
}
