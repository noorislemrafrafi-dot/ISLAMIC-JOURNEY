import { useEffect, useMemo, useState } from "react";
import {
  BookOpen, Check, CheckCircle2, ChevronLeft, ChevronRight,
  Circle, Heart, Leaf, MoonStar, Plus, RotateCcw, Sparkles,
  Sun, Trash2, Sunrise, Sunset, Target, Flower2
} from "lucide-react";
import "./DailyDeen.css";

const STORAGE_KEY = "daily-deen-records-v1";
const HABITS_KEY = "daily-deen-custom-habits-v1";

const BASE_HABITS = [
  { id: "fajr", title: "Fajr", detail: "Begin the day with prayer", group: "prayer" },
  { id: "dhuhr", title: "Dhuhr", detail: "Pause and return to remembrance", group: "prayer" },
  { id: "asr", title: "Asr", detail: "Make space for the afternoon prayer", group: "prayer" },
  { id: "maghrib", title: "Maghrib", detail: "Give thanks as the day turns", group: "prayer" },
  { id: "isha", title: "Isha", detail: "End the day in worship", group: "prayer" },
  { id: "quran", title: "Quran time", detail: "Read, listen, or reflect on a few verses", group: "daily" },
  { id: "morning", title: "Morning adhkar", detail: "Remember Allah at the start of your day", group: "daily" },
  { id: "evening", title: "Evening adhkar", detail: "Close the day with remembrance", group: "daily" },
  { id: "kindness", title: "One act of kindness", detail: "A small good deed, done sincerely", group: "daily" },
];

const DHIKR_PRESETS = [33, 100];

function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function formatDate(date) {
  return date.toLocaleDateString(undefined, {
    weekday: "long", month: "long", day: "numeric", year: "numeric"
  });
}

function makeEmptyDay() {
  return {
    completed: [],
    dhikr: 0,
    dhikrTarget: 33,
    quranPages: "",
    goodDeed: "",
    reflection: "",
    intention: "",
  };
}

export default function DailyDeen() {
  const today = localDateKey();
  const [records, setRecords] = useState(() => readStorage(STORAGE_KEY, {}));
  const [customHabits, setCustomHabits] = useState(() => readStorage(HABITS_KEY, []));
  const [newHabit, setNewHabit] = useState("");
  const [showHabitInput, setShowHabitInput] = useState(false);
  const [activeTab, setActiveTab] = useState("today");
  const [selectedDate, setSelectedDate] = useState(today);

  const day = records[selectedDate] || makeEmptyDay();
  const habits = [...BASE_HABITS, ...customHabits.map((title, index) => ({
    id: `custom-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    title,
    detail: "Your personal daily intention",
    group: "custom",
  }))];

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }, [records]);

  useEffect(() => {
    localStorage.setItem(HABITS_KEY, JSON.stringify(customHabits));
  }, [customHabits]);

  useEffect(() => {
    setSelectedDate(today);
  }, [today]);

  const updateDay = (patch) => {
    setRecords((previous) => ({
      ...previous,
      [selectedDate]: { ...makeEmptyDay(), ...(previous[selectedDate] || {}), ...patch },
    }));
  };

  const toggleHabit = (id) => {
    const completed = day.completed.includes(id)
      ? day.completed.filter((item) => item !== id)
      : [...day.completed, id];
    updateDay({ completed });
  };

  const completedCount = habits.filter((habit) => day.completed.includes(habit.id)).length;
  const progress = habits.length ? Math.round((completedCount / habits.length) * 100) : 0;

  const week = useMemo(() => {
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - index));
      const key = localDateKey(date);
      const entry = records[key] || makeEmptyDay();
      const count = habits.filter((habit) => entry.completed.includes(habit.id)).length;
      return {
        key,
        label: date.toLocaleDateString(undefined, { weekday: "short" }),
        date: date.getDate(),
        count,
        total: habits.length,
        isToday: key === today,
        isFuture: key > today,
      };
    });
  }, [records, habits.length, today]);

  const weekCompleted = week.reduce((sum, item) => sum + item.count, 0);
  const weekPossible = week.reduce((sum, item) => sum + item.total, 0);
  const weekPercent = weekPossible ? Math.round((weekCompleted / weekPossible) * 100) : 0;

  const changeDhikr = (amount) => {
    updateDay({ dhikr: Math.max(0, Math.min(99999, day.dhikr + amount)) });
  };

  const addHabit = () => {
    const clean = newHabit.trim();
    if (!clean || customHabits.some((item) => item.toLowerCase() === clean.toLowerCase())) return;
    setCustomHabits((items) => [...items, clean]);
    setNewHabit("");
    setShowHabitInput(false);
  };

  const removeHabit = (title) => {
    const index = customHabits.indexOf(title);
    if (index < 0) return;
    const id = `custom-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    setCustomHabits((items) => items.filter((item) => item !== title));
    setRecords((previous) => {
      const next = { ...previous };
      Object.keys(next).forEach((key) => {
        next[key] = { ...next[key], completed: (next[key]?.completed || []).filter((item) => item !== id) };
      });
      return next;
    });
  };

  const goDate = (offset) => {
    const date = new Date(`${selectedDate}T12:00:00`);
    date.setDate(date.getDate() + offset);
    const next = localDateKey(date);
    if (next <= today) setSelectedDate(next);
  };

  const isToday = selectedDate === today;

  return (
    <div className="daily-deen-page">
      <section className="deen-welcome">
        <div className="deen-welcome-copy">
          <span className="deen-eyebrow"><MoonStar size={15} /> YOUR DAILY COMPANION</span>
          <h1>A little every day<span>.</span></h1>
          <p>Make room for what matters. Begin with a sincere intention, and take one gentle step at a time.</p>
          <div className="deen-date-line">
            <Sunrise size={17} />
            <span>{formatDate(new Date(`${selectedDate}T12:00:00`))}</span>
          </div>
        </div>
        <div className="deen-welcome-art" aria-hidden="true">
          <div className="deen-art-ring"><MoonStar size={58} strokeWidth={1} /></div>
          <span>وَاذْكُرُوا اللَّهَ كَثِيرًا</span>
          <small>Remember Allah often</small>
        </div>
      </section>

      <div className="deen-tabs" role="tablist" aria-label="Daily Deen views">
        <button className={activeTab === "today" ? "active" : ""} onClick={() => setActiveTab("today")}>Today</button>
        <button className={activeTab === "week" ? "active" : ""} onClick={() => setActiveTab("week")}>My week</button>
        <button className={activeTab === "guide" ? "active" : ""} onClick={() => setActiveTab("guide")}>Gentle reminders</button>
      </div>

      {activeTab === "today" && (
        <>
          <section className="deen-progress-card">
            <div className="deen-progress-copy">
              <span className="deen-eyebrow">YOUR DAILY RHYTHM</span>
              <h2>{progress === 100 ? "Alhamdulillah, you showed up." : "Every sincere step matters."}</h2>
              <p>{completedCount} of {habits.length} intentions checked in. This is a personal reflection, not a measure of your faith.</p>
            </div>
            <div className="deen-progress-ring" style={{ "--progress": `${progress}%` }}>
              <div><strong>{progress}%</strong><span>today</span></div>
            </div>
          </section>

          <div className="deen-main-grid">
            <section className="deen-panel deen-habits-panel">
              <div className="deen-panel-heading">
                <div>
                  <span className="deen-eyebrow">A STEADY FOUNDATION</span>
                  <h2>Daily practices</h2>
                  <p>Check in with the practices you made time for today.</p>
                </div>
                <Flower2 size={24} />
              </div>

              <div className="deen-habit-group-label"><MoonStar size={15} /> THE FIVE DAILY PRAYERS</div>
              <div className="deen-habit-list">
                {habits.filter((habit) => habit.group === "prayer").map((habit) => (
                  <HabitRow key={habit.id} habit={habit} checked={day.completed.includes(habit.id)} onToggle={() => toggleHabit(habit.id)} />
                ))}
              </div>

              <div className="deen-habit-group-label"><Sparkles size={15} /> OTHER DAILY PRACTICES</div>
              <div className="deen-habit-list">
                {habits.filter((habit) => habit.group !== "prayer").map((habit) => (
                  <HabitRow key={habit.id} habit={habit} checked={day.completed.includes(habit.id)} onToggle={() => toggleHabit(habit.id)} onRemove={habit.group === "custom" ? () => removeHabit(customHabits.find((title) => habit.title === title)) : undefined} />
                ))}
              </div>

              <div className="deen-add-habit">
                {showHabitInput ? (
                  <div className="deen-add-habit-form">
                    <input value={newHabit} onChange={(event) => setNewHabit(event.target.value)} onKeyDown={(event) => event.key === "Enter" && addHabit()} placeholder="e.g. Read one page of a book" maxLength={48} autoFocus />
                    <button onClick={addHabit} disabled={!newHabit.trim()}>Add</button>
                    <button className="deen-cancel-add" onClick={() => { setShowHabitInput(false); setNewHabit(""); }}>Cancel</button>
                  </div>
                ) : (
                  <button className="deen-add-button" onClick={() => setShowHabitInput(true)}><Plus size={16} /> Add a personal habit</button>
                )}
              </div>
            </section>

            <div className="deen-side-column">
              <section className="deen-panel deen-dhikr-panel">
                <div className="deen-panel-heading">
                  <div><span className="deen-eyebrow">A MOMENT OF REMEMBRANCE</span><h2>Dhikr counter</h2></div>
                  <Sparkles size={22} />
                </div>
                <p className="deen-panel-intro">Take a quiet moment to remember Allah.</p>
                <div className="deen-dhikr-count">{day.dhikr}<span>remembrances</span></div>
                <div className="deen-dhikr-progress"><span style={{ width: `${Math.min(100, (day.dhikr / Math.max(1, day.dhikrTarget)) * 100)}%` }} /></div>
                <div className="deen-target-row">
                  <span>Personal target</span>
                  <select value={day.dhikrTarget} onChange={(event) => updateDay({ dhikrTarget: Number(event.target.value) })} aria-label="Dhikr target">
                    {DHIKR_PRESETS.map((value) => <option key={value} value={value}>{value}</option>)}
                  </select>
                </div>
                <button className="deen-dhikr-button" onClick={() => changeDhikr(1)} aria-label="Add one remembrance"><Plus size={22} /> Count</button>
                <div className="deen-dhikr-tools">
                  <button onClick={() => changeDhikr(-1)} disabled={day.dhikr === 0}>Undo one</button>
                  <button onClick={() => updateDay({ dhikr: 0 })}><RotateCcw size={13} /> Reset</button>
                </div>
                <small className="deen-note">Choose any dhikr you know and prefer. The counter does not prescribe a formula.</small>
              </section>

              <section className="deen-panel deen-quran-goal">
                <div className="deen-panel-heading">
                  <div><span className="deen-eyebrow">STAY CLOSE TO THE QURAN</span><h2>Reading intention</h2></div>
                  <BookOpen size={23} />
                </div>
                <label htmlFor="quran-pages">Pages read today (optional)</label>
                <div className="deen-pages-input"><input id="quran-pages" type="number" min="0" max="604" value={day.quranPages} onChange={(event) => updateDay({ quranPages: event.target.value })} placeholder="0" /><span>pages</span></div>
                <p>Even a few verses read with reflection can be meaningful.</p>
              </section>
            </div>
          </div>

          <div className="deen-bottom-grid">
            <section className="deen-panel">
              <div className="deen-panel-heading"><div><span className="deen-eyebrow">GOODNESS IN ACTION</span><h2>A good deed today</h2></div><Heart size={23} /></div>
              <p className="deen-panel-intro">What small act of kindness or service did you offer today?</p>
              <textarea value={day.goodDeed} onChange={(event) => updateDay({ goodDeed: event.target.value })} placeholder="I helped someone, called a family member, shared something useful..." rows={3} maxLength={500} />
              <span className="deen-char-count">{day.goodDeed.length}/500</span>
            </section>

            <section className="deen-panel">
              <div className="deen-panel-heading"><div><span className="deen-eyebrow">A QUIET REFLECTION</span><h2>What is in your heart?</h2></div><Leaf size={23} /></div>
              <p className="deen-panel-intro">Write a thought, a gratitude, or something you want to improve.</p>
              <textarea value={day.reflection} onChange={(event) => updateDay({ reflection: event.target.value })} placeholder="Today, I am grateful for... / Tomorrow, I hope to..." rows={3} maxLength={700} />
              <span className="deen-char-count">{day.reflection.length}/700</span>
            </section>
          </div>

          <section className="deen-intention-strip">
            <div><Sunset size={21} /><div><strong>Renew your intention</strong><span>What would you like to keep in your heart today?</span></div></div>
            <input value={day.intention} onChange={(event) => updateDay({ intention: event.target.value })} placeholder="My intention for today..." maxLength={180} />
          </section>
          <p className="deen-autosave"><CheckCircle2 size={14} /> Your check-ins and reflections are saved automatically on this device.</p>
        </>
      )}

      {activeTab === "week" && (
        <section className="deen-panel deen-week-panel">
          <div className="deen-panel-heading"><div><span className="deen-eyebrow">LOOK BACK WITH KINDNESS</span><h2>Your last seven days</h2><p>Notice your rhythm, without judging the days that looked different.</p></div><Target size={25} /></div>
          <div className="deen-week-summary"><strong>{weekPercent}%</strong><span>of your tracked intentions checked in this week</span></div>
          <div className="deen-week-grid">
            {week.map((item) => (
              <button key={item.key} className={`deen-week-day ${selectedDate === item.key ? "selected" : ""} ${item.isToday ? "today" : ""}`} onClick={() => { setSelectedDate(item.key); setActiveTab("today"); }}>
                <span>{item.label}</span><strong>{item.date}</strong><div className="deen-week-bar"><i style={{ height: `${item.total ? (item.count / item.total) * 100 : 0}%` }} /></div><small>{item.count}/{item.total}</small>
              </button>
            ))}
          </div>
          <div className="deen-week-footnote"><Circle size={9} fill="currentColor" /> A day with no check-ins is simply a day you haven't recorded here. It says nothing about your worth or faith.</div>
        </section>
      )}

      {activeTab === "guide" && (
        <section className="deen-reminders">
          <div className="deen-reminders-intro"><span className="deen-eyebrow">GENTLE REMINDERS</span><h2>Faith is built in the small moments.</h2><p>Some reminders to return to when your day feels busy, heavy, or uncertain.</p></div>
          <div className="deen-reminder-grid">
            <Reminder icon={<Sunrise />} title="Begin with intention" text="Before starting a task, pause and make a sincere intention. Ordinary moments can become meaningful through what you seek in them." />
            <Reminder icon={<BookOpen />} title="Stay close to the Quran" text="Choose a manageable amount. Read slowly, listen attentively, and make room to reflect instead of rushing through pages." />
            <Reminder icon={<Heart />} title="Make kindness part of your day" text="A gentle word, helping hand, sincere smile, or quiet act of service can bring goodness into someone else's day." />
            <Reminder icon={<MoonStar />} title="Return after a difficult day" text="If a routine slips, begin again without despair. Consistency grows through returning, not through perfection." />
          </div>
          <div className="deen-hadith-reminder"><span>ﷺ</span><p>“The most beloved deeds to Allah are those that are most consistent, even if they are small.”</p><small>— Sahih al-Bukhari 6464; Sahih Muslim 783</small></div>
          <p className="deen-note deen-source-note">Reminder: This space is for personal organization and reflection, not a source of religious rulings. For questions about worship, seek reliable scholarly guidance.</p>
        </section>
      )}

      <footer className="deen-footer">اللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ</footer>
    </div>
  );
}

function HabitRow({ habit, checked, onToggle, onRemove }) {
  return (
    <div className={`deen-habit-row ${checked ? "completed" : ""}`}>
      <button className="deen-habit-check" onClick={onToggle} aria-label={`${checked ? "Uncheck" : "Check"} ${habit.title}`} aria-pressed={checked}>
        {checked ? <CheckCircle2 size={21} /> : <Circle size={21} />}
      </button>
      <button className="deen-habit-text" onClick={onToggle} aria-pressed={checked}>
        <strong>{habit.title}</strong><span>{habit.detail}</span>
      </button>
      {checked && <span className="deen-done-label">Done</span>}
      {onRemove && <button className="deen-remove-habit" onClick={onRemove} aria-label={`Remove ${habit.title}`}><Trash2 size={15} /></button>}
    </div>
  );
}

function Reminder({ icon, title, text }) {
  return <article className="deen-reminder-card"><span className="deen-reminder-icon">{icon}</span><h3>{title}</h3><p>{text}</p></article>;
}
