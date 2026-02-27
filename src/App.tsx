import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import "./App.css";
import Navbar from "./components/navbar";
import HomePage from "./pages/HomePage";
import EventsPage from "./pages/EventsPage";
import Sponsors from "./pages/Sponsors";
import TeamPage from "./pages/TeamPage";
import RegisterPage from "./pages/RegisterPage";
import AdminPage from "./pages/AdminPage";
import PaymentPage from "./pages/PaymentPage";
import Footer from "./components/footer"
import NotFoundPage from "./pages/NotFoundPage";
import Loader from "./components/Loader";
import { useState, useEffect } from "react";
import { SITE_MAINTENANCE } from "./config/config";
import MaintenancePage from "./pages/MaintenancePage";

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
          />
          <div className="relative z-10">
            <Routes>
              <Route path="/" element={<HomePage />} />

              <Route path="/events" element={<EventsPage />} />
              <Route path="/sponsors" element={<Sponsors />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/payment" element={<PaymentPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
        </div>

        {/*contact us wala section - sticky footer with z-0 sits behind main content*/}
        <Footer />
      </div>
    </>
  );
}

export default App;
