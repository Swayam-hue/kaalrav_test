import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import ScrollToTop from "./components/ScrollToTop";
import "./App.css";
import Navbar from "./components/navbar";
import Footer from "./components/footer"
import Loader from "./components/Loader";
import { useState, useEffect } from "react";
import { SITE_MAINTENANCE } from "./config/config";
import MaintenancePage from "./pages/MaintenancePage";

// Lazy-loaded pages — each becomes its own chunk for faster initial load
const HomePage = lazy(() => import("./pages/HomePage"));
const EventsPage = lazy(() => import("./pages/EventsPage"));
const Sponsors = lazy(() => import("./pages/Sponsors"));
const TeamPage = lazy(() => import("./pages/TeamPage"));
const RegisterPage = lazy(() => import("./pages/RegisterPage"));
const AdminPage = lazy(() => import("./pages/AdminPage"));
const PaymentPage = lazy(() => import("./pages/PaymentPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function App() {
  // Site-wide maintenance mode — short-circuit everything
  if (SITE_MAINTENANCE) return <MaintenancePage />;

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
        <Loader />
      </div>
    );
  }

  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen">
        {/* navbar hai*/}
        <Navbar />

        {/*all the main pages section - relative + z-10 so it slides over the sticky footer*/}
        <div className="relative z-10 min-h-screen bg-background">
          <img
            src="https://ik.imagekit.io/aursh/assets/images/bgPattern.webp"
            className="opacity-2 fixed top-0 left-0 z-0 pointer-events-none"
            loading="lazy"
          />
          <div className="relative z-10">
            <Suspense fallback={null}>
              <Routes>
                <Route path="/" element={<HomePage />} />

                <Route path="/events" element={<EventsPage />} />
                <Route path="/sponsors" element={<Sponsors />} />
                <Route path="/team" element={<TeamPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/payment" element={<PaymentPage />} />
                <Route path="/yojna" element={<AdminPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </div>
        </div>

        {/*contact us wala section - sticky footer with z-0 sits behind main content*/}
        <Footer />
      </div>
    </>
  );
}

export default App;
