import { Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/navbar";
import HomePage from "./pages/HomePage";
import EventsPage from "./pages/EventsPage";
import Sponsors from "./pages/Sponsors";
import TeamPage from "./pages/TeamPage";
import RegisterPage from "./pages/RegisterPage";
import Footer from "./components/footer";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <>
      <div className="min-h-screen">
        {/* navbar hai*/}
        <Navbar />

        {/*all the main pages section*/}
        <div className="min-h-screen bg-background">
          <img
            src="/images/bgPattern.png"
            className="opacity-2 fixed top-0 left-0 z-1 "
          />
          <Routes>
            <Route path="/" element={<HomePage />} />

            <Route path="/events" element={<EventsPage />} />
            <Route path="/sponsors" element={<Sponsors />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>

        {/*contact us wala section*/}
        <Footer />
      </div>
    </>
  );
}

export default App;
