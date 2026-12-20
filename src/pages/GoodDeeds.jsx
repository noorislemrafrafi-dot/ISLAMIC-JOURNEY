import { useEffect, useMemo, useState } from "react";
import {
  Heart, HandHeart, Sprout, Users, BookOpen, Leaf, Gift, Coffee,
  MessageCircleHeart, HelpingHand, Plus, Check, CheckCircle2, Search,
  CalendarDays, Bookmark, BookmarkCheck, Trash2, X, Sparkles, Sun,
  ArrowRight, PenLine, Filter, ChevronDown
} from "lucide-react";
import "./GoodDeeds.css";

const LOG_KEY = "goodness-in-action-log-v1";
const SAVED_KEY = "goodness-in-action-saved-v1";
const CUSTOM_KEY = "goodness-in-action-custom-ideas-v1";

const categories = [
  { id: "all", label: "All ideas" },
  { id: "people", label: "People & family" },
  { id: "community", label: "Community" },
  { id: "charity", label: "Giving" },
  { id: "earth", label: "Creation & earth" },
  { id: "self", label: "Personal growth" },
];

const ideas = [
  { id: "smile", title: "Offer a sincere smile", category: "people", time: "A moment", effort: "Easy", description: "Greet someone warmly and make them feel seen.", icon: "smile" },
  { id: "family-call", title: "Check in on family", category: "people", time: "5–10 min", effort: "Easy", description: "Call or message a relative just to ask how they are.", icon: "heart" },
  { id: "listen", title: "Give someone your attention", category: "people", time: "10 min", effort: "Easy", description: "Listen patiently without rushing to give advice.", icon: "chat" },
  { id: "help-home", title: "Help at home", category: "people", time: "10–20 min", effort: "Easy", description: "Take care of a task before someone has to ask.", icon: "help" },
  { id: "share-meal", title: "Share food", category: "community", time: "Flexible", effort: "Some planning", description: "Prepare, share, or arrange a meal for someone.", icon: "gift" },
  { id: "visit", title: "Visit someone who may feel alone", category: "community", time: "20–30 min", effort: "Some planning", description: "Offer company to a neighbour, friend, or relative.", icon: "people" },
  { id: "volunteer", title: "Give time to a local cause", category: "community", time: "1 hour", effort: "Some planning", description: "Ask a trusted local organization where help is needed.", icon: "help" },
  { id: "clean-space", title: "Make a shared space better", category: "community", time: "10 min", effort: "Easy", description: "Tidy a shared area or safely remove litter.", icon: "leaf" },
  { id: "quiet-giving", title: "Give quietly", category: "charity", time: "Flexible", effort: "Flexible", description: "Offer money, food, or useful items according to your means.", icon: "gift" },
  { id: "useful-item", title: "Pass on something useful", category: "charity", time: "15 min", effort: "Easy", description: "Give a clean, working item to someone who can use it.", icon: "gift" },
  { id: "support-fund", title: "Support a trustworthy initiative", category: "charity", time: "5 min", effort: "Easy", description: "Check the organization and its work before contributing.", icon: "heart" },
  { id: "plant", title: "Care for a plant", category: "earth", time: "5 min", effort: "Easy", description: "Water a plant or help care for a green space.", icon: "leaf" },
  { id: "save-water", title: "Use water thoughtfully", category: "earth", time: "All day", effort: "Easy", description: "Notice where water can be used more carefully.", icon: "leaf" },
  { id: "animal-care", title: "Show care to an animal", category: "earth", time: "Flexible", effort: "Flexible", description: "Treat animals gently and seek safe, responsible ways to help.", icon: "heart" },
  { id: "learn-share", title: "Learn something beneficial and share it", category: "self", time: "15 min", effort: "Easy", description: "Study from a reliable source and share only what you have verified.", icon: "book" },
  { id: "apologize", title: "Make peace where possible", category: "self", time: "A moment", effort: "Courage", description: "Take responsibility for your part and offer a sincere apology when appropriate.", icon: "heart" },
];

const categoryLabels = Object.fromEntries(categories.map((item) => [item.id, item.label]));

function dateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function prettyDate(value) {
  return new Date(`${value}T12:00:00`).toLocaleDateString(undefined, {
    month: "long", day: "numeric", year: "numeric"
  });
}

function safeRead(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

const iconFor = (type) => {
  const props = { size: 19, strokeWidth: 1.7 };
  switch (type) {
    case "smile": return <Sun {...props} />;
    case "chat": return <MessageCircleHeart {...props} />;
    case "help": return <HelpingHand {...props} />;
    case "people": return <Users {...props} />;
    case "leaf": return <Leaf {...props} />;
    case "book": return <BookOpen {...props} />;
    case "gift": return <Gift {...props} />;
    default: return <Heart {...props} />;
  }
};

export default function GoodDeeds() {
  const [activeTab, setActiveTab] = useState("discover");
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [logs, setLogs] = useState(() => safeRead(LOG_KEY, []));
  const [saved, setSaved] = useState(() => safeRead(SAVED_KEY, []));
  const [customIdeas, setCustomIdeas] = useState(() => safeRead(CUSTOM_KEY, []));
  const [customTitle, setCustomTitle] = useState("");
  const [customDescription, setCustomDescription] = useState("");
  const [showCustom, setShowCustom] = useState(false);
  const [reflection, setReflection] = useState("");
  const [reflectionDate, setReflectionDate] = useState(dateKey());
  const [showGivingNote, setShowGivingNote] = useState(false);
  const [givingNote, setGivingNote] = useState("");
  const [givingKind, setGivingKind] = useState("Money");

  useEffect(() => localStorage.setItem(LOG_KEY, JSON.stringify(logs)), [logs]);
  useEffect(() => localStorage.setItem(SAVED_KEY, JSON.stringify(saved)), [saved]);
  useEffect(() => localStorage.setItem(CUSTOM_KEY, JSON.stringify(customIdeas)), [customIdeas]);

  const completedToday = logs.filter((item) => item.date === dateKey());
  const completedThisWeek = logs.filter((item) => {
    const today = new Date();
    const start = new Date(today);
    start.setDate(today.getDate() - 6);
    const d = new Date(`${item.date}T12:00:00`);
    return d >= new Date(start.getFullYear(), start.getMonth(), start.getDate()) && d <= today;
  });
  const allIdeas = [...ideas, ...customIdeas];

  const visibleIdeas = useMemo(() => {
    const term = search.trim().toLowerCase();
    return allIdeas.filter((idea) => {
      const matchesCategory = category === "all" || idea.category === category;
      const matchesSearch = !term || `${idea.title} ${idea.description}`.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [allIdeas, category, search]);

  const addIdeaToLog = (idea) => {
    if (logs.some((item) => item.ideaId === idea.id && item.date === dateKey())) return;
    setLogs((items) => [{
      id: `${idea.id}-${Date.now()}`,
      ideaId: idea.id,
      title: idea.title,
      category: idea.category,
      date: dateKey(),
      note: "",
    }, ...items]);
  };

  const removeLog = (id) => setLogs((items) => items.filter((item) => item.id !== id));
  const toggleSaved = (id) => setSaved((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]);

  const addCustomIdea = () => {
    const title = customTitle.trim();
    if (!title) return;
    const idea = {
      id: `personal-${Date.now()}`,
      title,
      description: customDescription.trim() || "A good deed you chose for yourself.",
      category: "self",
      time: "Your choice",
      effort: "Your choice",
      icon: "heart",
    };
    setCustomIdeas((items) => [...items, idea]);
    setCustomTitle("");
    setCustomDescription("");
    setShowCustom(false);
    setActiveTab("discover");
  };

  const saveReflection = () => {
    setLogs((items) => {
      const existing = items.find((item) => item.type === "reflection" && item.date === reflectionDate);
      if (existing) return items.map((item) => item.id === existing.id ? { ...item, note: reflection } : item);
      if (!reflection.trim()) return items;
      return [{ id: `reflection-${reflectionDate}`, type: "reflection", title: "My reflection", date: reflectionDate, note: reflection, category: "self" }, ...items];
    });
  };

  const reflections = logs.filter((item) => item.type === "reflection");
  const deedLogs = logs.filter((item) => item.type !== "reflection");

  return (
    <div className="good-deeds-page">
      <section className="good-deeds-hero">
        <div className="gd-hero-copy">
          <span className="gd-eyebrow"><HandHeart size={15} /> GOODNESS IN ACTION</span>
          <h1>Let kindness<br />leave a trace<span>.</span></h1>
          <p>Small acts, sincere intentions, and care that reaches beyond ourselves. Find one good thing you can do today.</p>
          <button className="gd-hero-cta" onClick={() => { setActiveTab("discover"); document.querySelector(".gd-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}>
            Find an act of kindness <ArrowRight size={16} />
          </button>
        </div>
        <div className="gd-hero-art" aria-hidden="true">
          <div className="gd-hero-orbit"><Sprout size={67} strokeWidth={1.1} /></div>
          <span>وَأَحْسِنُوا</span>
          <small>And do good</small>
          <i>۞</i>
        </div>
      </section>

      <section className="gd-impact-strip">
        <div><span className="gd-stat-icon"><Heart size={18} /></span><div><strong>{completedToday.length}</strong><small>Recorded today</small></div></div>
        <div><span className="gd-stat-icon"><CalendarDays size={18} /></span><div><strong>{completedThisWeek.length}</strong><small>Last 7 days</small></div></div>
        <div><span className="gd-stat-icon"><Bookmark size={18} /></span><div><strong>{saved.length}</strong><small>Saved ideas</small></div></div>
        <p>These are personal reminders, not a score of your faith or the value of your deeds.</p>
      </section>

      <div className="gd-tabs" role="tablist" aria-label="Goodness in Action">
        <button className={activeTab === "discover" ? "active" : ""} onClick={() => setActiveTab("discover")}><Sparkles size={15} /> Discover</button>
        <button className={activeTab === "my-deeds" ? "active" : ""} onClick={() => setActiveTab("my-deeds")}><CheckCircle2 size={15} /> My deeds <span>{deedLogs.length}</span></button>
        <button className={activeTab === "reflection" ? "active" : ""} onClick={() => setActiveTab("reflection")}><PenLine size={15} /> Reflection</button>
      </div>

      {activeTab === "discover" && (
        <>
          <div className="gd-discover-heading">
            <div><span className="gd-eyebrow">A GOOD PLACE TO BEGIN</span><h2>Choose an act of goodness</h2><p>Pick something that fits your circumstances. A small sincere deed is still worth doing.</p></div>
            <button className="gd-custom-toggle" onClick={() => setShowCustom((value) => !value)}><Plus size={16} /> Create my own</button>
          </div>

          {showCustom && (
            <section className="gd-custom-form">
              <div className="gd-custom-form-head"><div><strong>Your own good deed</strong><span>Choose an action that is meaningful and realistic for you.</span></div><button onClick={() => setShowCustom(false)} aria-label="Close"><X size={18} /></button></div>
              <input value={customTitle} onChange={(event) => setCustomTitle(event.target.value)} placeholder="What would you like to do?" maxLength={80} />
              <textarea value={customDescription} onChange={(event) => setCustomDescription(event.target.value)} placeholder="Add a little detail (optional)" rows={2} maxLength={180} />
              <button className="gd-primary-button" onClick={addCustomIdea} disabled={!customTitle.trim()}>Add to my deeds</button>
            </section>
          )}

          <div className="gd-filter-row">
            <div className="gd-category-filters">
              {categories.map((item) => <button key={item.id} className={category === item.id ? "selected" : ""} onClick={() => setCategory(item.id)}>{item.label}</button>)}
            </div>
            <label className="gd-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find an idea..." /></label>
          </div>

          <div className="gd-ideas-grid">
            {visibleIdeas.map((idea) => {
              const added = logs.some((item) => item.ideaId === idea.id && item.date === dateKey());
              const isSaved = saved.includes(idea.id);
              return (
                <article className="gd-idea-card" key={idea.id}>
                  <div className="gd-idea-top"><span className="gd-idea-icon">{iconFor(idea.icon)}</span><button className={`gd-save-button ${isSaved ? "saved" : ""}`} onClick={() => toggleSaved(idea.id)} aria-label={isSaved ? "Remove saved idea" : "Save idea"}>{isSaved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}</button></div>
                  <span className="gd-idea-category">{categoryLabels[idea.category] || "Personal idea"}</span>
                  <h3>{idea.title}</h3>
                  <p>{idea.description}</p>
                  <div className="gd-idea-meta"><span>{idea.time}</span><span>{idea.effort}</span></div>
                  <button className={`gd-add-deed ${added ? "added" : ""}`} onClick={() => addIdeaToLog(idea)} disabled={added}>{added ? <><Check size={15} /> Added today</> : <><Plus size={15} /> Add to my deeds</>}</button>
                </article>
              );
            })}
          </div>
          {visibleIdeas.length === 0 && <div className="gd-empty"><Search size={24} /><h3>No ideas found</h3><p>Try another search or category.</p></div>}
        </>
      )}

      {activeTab === "my-deeds" && (
        <section className="gd-my-deeds">
          <div className="gd-discover-heading"><div><span className="gd-eyebrow">YOUR PRIVATE JOURNAL</span><h2>Goodness you've recorded</h2><p>Keep a gentle record of the ways you tried to bring good into the world.</p></div><button className="gd-custom-toggle" onClick={() => setActiveTab("discover")}><Plus size={16} /> Add a deed</button></div>
          {deedLogs.length === 0 ? (
            <div className="gd-empty"><HandHeart size={30} /><h3>Your journal starts with one step</h3><p>Choose an idea, or create a personal good deed to add it here.</p><button className="gd-primary-button" onClick={() => setActiveTab("discover")}>Explore ideas</button></div>
          ) : (
            <div className="gd-log-list">
              {deedLogs.map((item) => <article className="gd-log-item" key={item.id}><span className="gd-log-check"><CheckCircle2 size={20} /></span><div className="gd-log-content"><strong>{item.title}</strong><span>{categoryLabels[item.category] || "Personal deed"} · {prettyDate(item.date)}</span>{item.note && <p>{item.note}</p>}</div><button onClick={() => removeLog(item.id)} aria-label={`Remove ${item.title}`}><Trash2 size={16} /></button></article>)}
            </div>
          )}
          <div className="gd-private-note"><Heart size={16} /><span>This journal is stored locally in this browser. You can keep details private and simple; you do not need to record every good deed.</span></div>
        </section>
      )}

      {activeTab === "reflection" && (
        <section className="gd-reflection-page">
          <div className="gd-discover-heading"><div><span className="gd-eyebrow">PAUSE & REFLECT</span><h2>Make space for sincerity</h2><p>What did you learn from helping? What good would you like to do next?</p></div><PenLine size={25} /></div>
          <div className="gd-reflection-card">
            <label htmlFor="gd-reflection-date">Reflection date</label>
            <input id="gd-reflection-date" type="date" value={reflectionDate} max={dateKey()} onChange={(event) => { setReflectionDate(event.target.value); const savedReflection = reflections.find((item) => item.date === event.target.value); setReflection(savedReflection?.note || ""); }} />
            <label htmlFor="gd-reflection-text">A thought to keep</label>
            <textarea id="gd-reflection-text" value={reflection} onChange={(event) => setReflection(event.target.value)} placeholder="Today I was able to... / I noticed... / Next time I hope to..." rows={6} maxLength={1000} />
            <div className="gd-reflection-actions"><span>{reflection.length}/1000</span><button className="gd-primary-button" onClick={saveReflection}>Save reflection</button></div>
          </div>
          {reflections.length > 0 && <div className="gd-reflection-history"><h3>Past reflections</h3>{reflections.sort((a,b) => b.date.localeCompare(a.date)).map((item) => <button key={item.id} onClick={() => { setReflectionDate(item.date); setReflection(item.note); }}><span>{prettyDate(item.date)}</span><p>{item.note}</p></button>)}</div>}
        </section>
      )}

      <section className="gd-verse">
        <span>وَأَحْسِنُوا ۛ إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ</span>
        <p>“And do good; indeed, Allah loves the doers of good.”</p>
        <small>Quran · Al-Baqarah 2:195</small>
      </section>
      <footer className="gd-footer">May every sincere intention find its way into a beautiful action.</footer>
    </div>
  );
}
