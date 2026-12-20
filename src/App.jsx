import { useState, useEffect } from "react";
import { checkBackend } from "./services/api";
import Quran from "./pages/Quran";
import Journey from "./pages/Journey";
import LearnIslam from "./pages/LearnIslam";
import DailyDeen from "./pages/DailyDeen";
import GoodDeeds from "./pages/GoodDeeds";

import {
  BookOpen,
  Compass,
  Heart,
  Home,
  MoonStar,
  Sun,
  BookMarked,
  Sparkles,
  ChevronRight,
  Menu,
  X,
  HandHeart,
} from "lucide-react";

import "./App.css";

const navigation = [
  { name: "Home", icon: Home },
  { name: "The Quran", icon: BookOpen },
  { name: "The Journey", icon: Compass },
  { name: "Learn Islam", icon: BookMarked },
  { name: "Daily Deen", icon: MoonStar },
  { name: "Good Deeds", icon: Heart },
];

function App() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [backendStatus, setBackendStatus] = useState("Checking...");

  useEffect(() => {
    checkBackend().then((data) => {
      setBackendStatus(data ? "Connected" : "Disconnected");
    }).catch(() => {
      setBackendStatus("Disconnected");
    });
  }, []);

  return (
    <div className="app">
      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <MoonStar size={25} />
          </div>

          <div>
            <h2>THE JOURNEY</h2>
            <span>A journey of faith</span>
          </div>

          <button
            className="close-menu"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <p className="nav-label">YOUR SPACE</p>

        <nav>
          {navigation.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`nav-item ${active === name ? "active" : ""}`}
              onClick={() => {
                setActive(name);
                setMenuOpen(false);
              }}
            >
              <Icon size={19} strokeWidth={1.7} />
              <span>{name}</span>
              {active === name && <span className="active-dot" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-quote">
            <Sparkles size={19} />
            <p>
              Small steps, sincere intentions, beautiful journeys.
            </p>
          </div>

          <span className="version">
            A SPACE FOR YOUR DEEN · V1.0
          </span>
        </div>
      </aside>

      {menuOpen && (
        <div
          className="overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main className="main">
        <header className="topbar">
          <button
            className="menu-button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation"
          >
            <Menu />
          </button>

          <span className="breadcrumb">
            YOUR SPACE / {active.toUpperCase()}
          </span>

          <div className="top-actions">
            <span
              className={`backend-indicator ${
                backendStatus === "Connected" ? "online" : "offline"
              }`}
            >
              ● {backendStatus}
            </span>

            <button className="icon-button" aria-label="Appearance">
              <Sun size={19} />
            </button>

            <div className="profile">ب</div>
          </div>
        </header>

        {active === "The Quran" ? (
          <Quran />
        ) : active === "The Journey" ? (
          <Journey />
        ) : active === "Learn Islam" ? (
          <LearnIslam />
        ) : active === "Daily Deen" ? (
          <DailyDeen />
        ) : active === "Good Deeds" ? (
          <GoodDeeds />
        ) : active === "Home" ? (
          <div className="content">
            <section className="welcome">
              <span className="eyebrow">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </span>

              <h1>
                Assalamu Alaikum<span>.</span>
              </h1>

              <p>
                Take a breath. Remember your purpose.
                Every moment is an opportunity to come closer to Allah.
              </p>
            </section>

            <section className="hero">
              <div className="hero-decoration">۞</div>

              <div className="hero-content">
                <span className="hero-tag">
                  A MOMENT OF REFLECTION
                </span>

                <h2>
                  Your journey to Allah
                  <br />
                  begins with one step.
                </h2>

                <p>
                  Discover the beauty of faith, one day at a time.
                </p>

                <button
                  className="hero-button"
                  onClick={() => setActive("The Journey")}
                >
                  Begin your journey
                  <ChevronRight size={17} />
                </button>
              </div>

              <div className="hero-arch">
                <div className="arch-inner">
                  <MoonStar size={65} strokeWidth={0.8} />
                  <span>نور</span>
                </div>
              </div>
            </section>

            <section className="verse-section">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">
                    WORDS TO LIVE BY
                  </span>
                  <h2>A verse for your heart</h2>
                </div>

                <BookOpen size={22} />
              </div>

              <div className="verse-card">
                <span
                  className="verse-arabic"
                  lang="ar"
                  dir="rtl"
                >
                  فَاذْكُرُونِي أَذْكُرْكُمْ
                </span>

                <p>
                  "So remember Me; I will remember you."
                </p>

                <span className="verse-reference">
                  AL-BAQARAH · 2:152
                </span>
              </div>
            </section>

            <section className="discover-section">
              <div className="section-heading">
                <div>
                  <span className="eyebrow">
                    EXPLORE YOUR FAITH
                  </span>
                  <h2>Where would you like to go?</h2>
                </div>
              </div>

              <div className="feature-grid">
                <Feature
                  icon={<BookOpen />}
                  number="01"
                  title="The Quran"
                  description="Read, listen and reflect upon the words of Allah."
                  onClick={() => setActive("The Quran")}
                />

                <Feature
                  icon={<Compass />}
                  number="02"
                  title="The Journey"
                  description="Discover the stories of the prophets and the history of Islam."
                  onClick={() => setActive("The Journey")}
                />

                <Feature
                  icon={<BookMarked />}
                  number="03"
                  title="Learn Islam"
                  description="Build your understanding through guided lessons."
                  onClick={() => setActive("Learn Islam")}
                />

                <Feature
                  icon={<MoonStar />}
                  number="04"
                  title="Daily Deen"
                  description="Bring remembrance and Sunnah into your day."
                  onClick={() => setActive("Daily Deen")}
                />

                <Feature
                  icon={<HandHeart />}
                  number="05"
                  title="Good Deeds"
                  description="Turn sincere intentions into beautiful actions."
                  onClick={() => setActive("Good Deeds")}
                />
              </div>
            </section>

            <footer>
              <span>
                Made with love and a sincere intention.
              </span>
              <span>اللَّهُمَّ تَقَبَّلْ مِنَّا</span>
            </footer>
          </div>
        ) : (
          <div className="placeholder-page">
            <div className="placeholder-icon">
              <MoonStar size={35} />
            </div>

            <span className="eyebrow">
              YOUR JOURNEY CONTINUES
            </span>

            <h1>{active}</h1>

            <p>
              This space is waiting to be created.
              We'll build it together, step by step.
            </p>

            <button
              className="hero-button"
              onClick={() => setActive("Home")}
            >
              Return home
              <ChevronRight size={17} />
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

function Feature({ icon, number, title, description, onClick }) {
  return (
    <button className="feature-card" onClick={onClick}>
      <div className="feature-top">
        <span className="feature-icon">{icon}</span>
        <span className="feature-number">{number}</span>
      </div>

      <h3>{title}</h3>
      <p>{description}</p>

      <span className="feature-link">
        Explore <ChevronRight size={15} />
      </span>
    </button>
  );
}

export default App;
