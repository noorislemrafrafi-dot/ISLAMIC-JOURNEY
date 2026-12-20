import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Compass,
  GraduationCap,
  Heart,
  Search,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import "./LearnIslam.css";

const categories = [
  { id: "all", label: "All lessons", icon: BookOpen },
  { id: "foundations", label: "Foundations", icon: Compass },
  { id: "aqeedah", label: "Aqeedah", icon: Star },
  { id: "quran", label: "The Quran", icon: BookMarked },
  { id: "hadith", label: "Hadith & Sunnah", icon: Heart },
  { id: "worship", label: "Fiqh & Worship", icon: Sparkles },
];

const lessons = [
  {
    id: "islam-five-pillars",
    category: "foundations",
    level: "Beginner",
    duration: "5 min",
    title: "The Five Pillars of Islam",
    subtitle: "The foundations of a Muslim's practice",
    description: "Discover the five central acts that shape a Muslim's life and worship.",
    key: "Islam is built upon five pillars: the testimony of faith, prayer, zakah, fasting Ramadan, and pilgrimage for those able.",
    sections: [
      { heading: "A foundation to build upon", body: "The Five Pillars are the core practices of Islam. They give structure to a Muslim's relationship with Allah and remind us that faith is expressed through belief, worship, and action." },
      { heading: "The five pillars", bullets: ["Shahadah — bearing witness that none has the right to be worshipped except Allah and that Muhammad is the Messenger of Allah.", "Salah — performing the five obligatory daily prayers.", "Zakah — giving the prescribed obligatory charity when its conditions are met.", "Sawm — fasting during the month of Ramadan.", "Hajj — making pilgrimage to the Sacred House once in a lifetime for those who are able."] },
      { heading: "A balanced understanding", body: "These pillars are essential foundations, but they do not represent every part of Islam. Good character, honesty, mercy, seeking knowledge, and fulfilling people's rights are also important parts of living the faith." }
    ],
    references: ["Sahih al-Bukhari 8", "Sahih Muslim 16"],
    reflection: "Which pillar would you like to understand more deeply, and what is one small step you can take to learn about it?"
  },
  {
    id: "meaning-shahadah",
    category: "foundations",
    level: "Beginner",
    duration: "6 min",
    title: "Understanding the Shahadah",
    subtitle: "The testimony at the heart of Islam",
    description: "Learn what the testimony means and why it shapes a Muslim's life.",
    key: "The Shahadah affirms worship belongs to Allah alone and that Muhammad ﷺ is His Messenger.",
    sections: [
      { heading: "What does it mean?", body: "The Shahadah is: “Ash-hadu an la ilaha illa Allah, wa ash-hadu anna Muhammadan rasul Allah.” It means: “I bear witness that there is no deity worthy of worship except Allah, and I bear witness that Muhammad is the Messenger of Allah.”" },
      { heading: "Worship belongs to Allah", body: "The first part affirms tawheed: directing worship to Allah alone. It calls a person to sincerity, reliance upon Allah, and freedom from worshipping anything besides Him." },
      { heading: "Following the Messenger", body: "The second part means believing in the message brought by Prophet Muhammad ﷺ and following his guidance in the way established by authentic teachings." }
    ],
    references: ["Quran 3:18", "Quran 48:29", "Sahih Muslim 16"],
    reflection: "How can remembering that worship is for Allah alone influence an ordinary decision in your day?"
  },
  {
    id: "tawheed",
    category: "aqeedah",
    level: "Beginner",
    duration: "7 min",
    title: "What Is Tawheed?",
    subtitle: "Knowing and worshipping Allah alone",
    description: "An introduction to the central belief in the oneness of Allah.",
    key: "Tawheed means affirming Allah's oneness and singling Him out in what belongs uniquely to Him.",
    sections: [
      { heading: "The heart of the message", body: "Tawheed is the central message shared by the prophets: worship Allah and avoid false objects of worship. It means that Allah alone is the Creator and Lord, and that worship is due to Him alone." },
      { heading: "Knowing Allah through revelation", body: "Muslims learn about Allah through the names and attributes He revealed in the Quran and through the authentic Sunnah, without likening Him to creation or claiming knowledge beyond revelation." },
      { heading: "Living with tawheed", body: "Tawheed shapes intention and daily life. A Muslim seeks Allah's help, places ultimate trust in Him, and tries to make acts of worship sincere." }
    ],
    references: ["Quran 112:1–4", "Quran 21:25", "Quran 16:36"],
    reflection: "Before an action you consider important, pause and ask yourself: what is my intention?"
  },
  {
    id: "six-pillars-faith",
    category: "aqeedah",
    level: "Beginner",
    duration: "6 min",
    title: "The Six Articles of Faith",
    subtitle: "What Muslims believe",
    description: "Explore the six matters of faith mentioned in the famous Hadith of Jibril.",
    key: "The six articles are belief in Allah, His angels, His books, His messengers, the Last Day, and divine decree.",
    sections: [
      { heading: "The six articles", bullets: ["Belief in Allah.", "Belief in the angels.", "Belief in the revealed books.", "Belief in the messengers.", "Belief in the Last Day.", "Belief in divine decree, its good and its difficult aspects."] },
      { heading: "Faith and daily life", body: "These beliefs are not simply a list to memorise. They shape how Muslims understand purpose, responsibility, hope, patience, and accountability." },
      { heading: "Learn with humility", body: "Some questions about the unseen are beyond what people can know. A sound approach is to affirm what revelation teaches and avoid speculation." }
    ],
    references: ["Sahih Muslim 8", "Quran 2:285"],
    reflection: "Which article of faith gives you the most comfort or helps you make sense of life's challenges?"
  },
  {
    id: "how-to-read-quran",
    category: "quran",
    level: "Beginner",
    duration: "5 min",
    title: "Beginning Your Relationship with the Quran",
    subtitle: "Read, understand, reflect, and act",
    description: "Build a gentle and consistent approach to engaging with the Book of Allah.",
    key: "A small, consistent relationship with the Quran can include recitation, understanding, reflection, and practice.",
    sections: [
      { heading: "Begin with sincerity", body: "Approach the Quran with respect and a sincere desire for guidance. If you are learning to read Arabic, take your time and seek help from a qualified teacher when possible." },
      { heading: "Go beyond recitation", body: "Read a reliable translation in a language you understand. Reflect on the meaning, consult trustworthy explanations when a verse needs context, and avoid drawing rulings from isolated translations." },
      { heading: "Let knowledge shape action", body: "Choose one lesson from what you read and consider how to practise it. Consistency matters more than setting an unrealistic target that becomes difficult to maintain." }
    ],
    references: ["Quran 38:29", "Quran 47:24", "Sahih al-Bukhari 5027"],
    reflection: "Choose a realistic time and amount for Quran reading that you can maintain this week."
  },
  {
    id: "surah-al-fatiha",
    category: "quran",
    level: "Beginner",
    duration: "8 min",
    title: "A First Look at Surah Al-Fatihah",
    subtitle: "The opening chapter of the Quran",
    description: "Explore the central themes of praise, mercy, worship, and guidance.",
    key: "Al-Fatihah teaches praise of Allah, devotion to Him, and the need to ask Him for guidance.",
    sections: [
      { heading: "Praise and mercy", body: "The surah begins by praising Allah, the Lord of all worlds, and mentioning His vast mercy. It reminds the reader that the relationship with Allah includes gratitude, hope, and reverence." },
      { heading: "Worship and reliance", body: "The verse “You alone we worship, and You alone we ask for help” expresses devotion to Allah and seeking His help." },
      { heading: "Asking for guidance", body: "The surah teaches believers to ask Allah to guide them to the straight path. This request is repeated in every unit of the daily prayer." }
    ],
    references: ["Quran 1:1–7", "Sahih al-Bukhari 4474"],
    reflection: "When you recite Al-Fatihah in prayer, which meaning would you like to be more present in your heart?"
  },
  {
    id: "what-is-hadith",
    category: "hadith",
    level: "Beginner",
    duration: "7 min",
    title: "What Is Hadith?",
    subtitle: "Understanding the recorded teachings of the Prophet ﷺ",
    description: "Learn the difference between the Quran, Hadith, and Sunnah.",
    key: "Hadith reports describe the Prophet's ﷺ words, actions, approvals, and characteristics; reports have different levels of authenticity.",
    sections: [
      { heading: "Hadith and Sunnah", body: "A Hadith is a report attributed to the Prophet Muhammad ﷺ. The Sunnah refers to his guidance and way. Hadith reports are among the main sources through which the Sunnah is known." },
      { heading: "How reports are assessed", body: "Scholars developed methods to examine chains of narrators and the text of reports. Hadith classifications include sahih (authentic), hasan (good), and da'if (weak), among others." },
      { heading: "Check before sharing", body: "A quotation circulating online should not automatically be attributed to the Prophet ﷺ. Check its source and grading in reliable references, and ask knowledgeable scholars when unsure." }
    ],
    references: ["Sahih Muslim, Introduction", "Sahih al-Bukhari 1"],
    reflection: "Before sharing a religious quote, what source-checking habit could you adopt?"
  },
  {
    id: "intentions",
    category: "hadith",
    level: "Beginner",
    duration: "5 min",
    title: "The Importance of Intentions",
    subtitle: "The heart behind every action",
    description: "Understand why intention matters in worship and everyday actions.",
    key: "The value of an action is connected to its intention, as taught in the famous hadith about intentions.",
    sections: [
      { heading: "A foundational teaching", body: "The Prophet ﷺ taught that actions are judged by intentions, and each person will have what they intended. This hadith is a reminder to seek sincerity." },
      { heading: "Renewing your intention", body: "Ordinary activities can become meaningful when done with a good intention and in a permissible way—for example, working honestly to support your family or resting so you can fulfil your responsibilities." },
      { heading: "Sincerity is ongoing", body: "Intentions may need renewing. Rather than becoming anxious or constantly questioning yourself, calmly return your purpose to seeking Allah's pleasure." }
    ],
    references: ["Sahih al-Bukhari 1", "Sahih Muslim 1907"],
    reflection: "Choose one ordinary task today and consciously set a good intention before doing it."
  },
  {
    id: "wudu",
    category: "worship",
    level: "Beginner",
    duration: "8 min",
    title: "An Introduction to Wudu",
    subtitle: "Preparing for prayer",
    description: "Learn the Quranic foundation of ablution and its purpose.",
    key: "Wudu is a prescribed purification before prayer, with its core obligations described in Quran 5:6.",
    sections: [
      { heading: "Why do Muslims make wudu?", body: "Wudu is a form of ritual purification required in circumstances described by Islamic law before salah. It is an act of worship and a preparation to stand in prayer." },
      { heading: "The Quranic foundation", body: "Quran 5:6 mentions washing the face and arms, wiping the head, and washing the feet. The Prophet's ﷺ practice explains how wudu is performed. Details can differ between schools of jurisprudence." },
      { heading: "Learn the practice carefully", body: "A beginner can learn by following a reliable teacher or an established guide from their school of law. Pay attention to the required actions and avoid turning recommended details into unnecessary hardship." }
    ],
    references: ["Quran 5:6", "Sahih al-Bukhari 159", "Sahih Muslim 226"],
    reflection: "Would you benefit from learning wudu step by step with a trusted teacher or guide?"
  },
  {
    id: "five-daily-prayers",
    category: "worship",
    level: "Beginner",
    duration: "7 min",
    title: "The Five Daily Prayers",
    subtitle: "A daily connection with Allah",
    description: "Meet the five obligatory prayers and understand their place in a Muslim's day.",
    key: "The five obligatory prayers are Fajr, Dhuhr, Asr, Maghrib, and Isha.",
    sections: [
      { heading: "Five prayers through the day", bullets: ["Fajr — before sunrise.", "Dhuhr — after the sun passes its zenith.", "Asr — in the afternoon.", "Maghrib — after sunset.", "Isha — at night."] },
      { heading: "A rhythm of remembrance", body: "The prayers create regular moments to pause, remember Allah, recite from the Quran, and renew one's purpose throughout the day." },
      { heading: "Start by learning correctly", body: "Prayer times change by location and date. Learn the conditions and method of salah from a reliable teacher or trusted local source, and build consistency step by step." }
    ],
    references: ["Quran 4:103", "Quran 17:78", "Sahih al-Bukhari 521"],
    reflection: "What practical change could help you prepare for prayer on time?"
  },
];


const quizzes = {
  "islam-five-pillars": { question: "Which of these is one of the Five Pillars of Islam?", options: ["Good manners", "Salah", "Reading history"], answer: 1, explanation: "Salah, the five obligatory daily prayers, is one of the Five Pillars." },
  "meaning-shahadah": { question: "What does the first part of the Shahadah affirm?", options: ["Worship belongs to Allah alone", "There are many gods", "Prayer is optional"], answer: 0, explanation: "The first testimony affirms that none has the right to be worshipped except Allah." },
  "tawheed": { question: "What is the central meaning of Tawheed?", options: ["Knowing every unseen matter", "Affirming Allah's oneness", "Avoiding all worldly activities"], answer: 1, explanation: "Tawheed is affirming Allah's oneness and singling Him out in what belongs uniquely to Him." },
  "six-pillars-faith": { question: "Which one is among the six articles of faith?", options: ["Belief in angels", "Belief in lucky objects", "Belief in horoscopes"], answer: 0, explanation: "Belief in the angels is one of the six articles mentioned in the Hadith of Jibril." },
  "how-to-read-quran": { question: "Which approach helps build a thoughtful relationship with the Quran?", options: ["Reciting without ever considering meaning", "Reading, understanding, reflecting, and acting", "Rushing through as much as possible"], answer: 1, explanation: "The lesson encourages recitation, understanding, reflection, and putting guidance into practice." },
  "surah-al-fatiha": { question: "What do Muslims ask Allah for in Surah Al-Fatihah?", options: ["Guidance to the straight path", "Wealth above all else", "Knowledge of every hidden matter"], answer: 0, explanation: "The closing verses of Al-Fatihah ask Allah to guide us to the straight path." },
  "what-is-hadith": { question: "What is a Hadith?", options: ["A report attributed to the Prophet Muhammad ﷺ", "A chapter of the Quran", "A personal opinion from any writer"], answer: 0, explanation: "Hadith reports describe the Prophet's words, actions, approvals, and characteristics." },
  "intentions": { question: "According to the famous hadith, what are actions judged by?", options: ["Their appearance", "Intentions", "How quickly they are done"], answer: 1, explanation: "The hadith begins by teaching that actions are judged by intentions." },
  "wudu": { question: "Where are the core actions of wudu mentioned in the Quran?", options: ["Quran 5:6", "Quran 112:1", "Quran 1:1"], answer: 0, explanation: "Quran 5:6 describes the prescribed purification actions before prayer." },
  "five-daily-prayers": { question: "Which list contains the five obligatory daily prayers?", options: ["Fajr, Dhuhr, Asr, Maghrib, Isha", "Fajr, Duha, Taraweeh, Witr, Eid", "Dhuhr, Asr, Jumu'ah, Eid, Tahajjud"], answer: 0, explanation: "The five obligatory prayers are Fajr, Dhuhr, Asr, Maghrib, and Isha." },
};

function LearnIslam() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem("learn-islam-saved") || "[]"); }
    catch { return []; }
  });
  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("learn-islam-completed") || "[]");
    } catch {
      return [];
    }
  });

  const visibleLessons = useMemo(() => {
    const term = search.trim().toLowerCase();
    return lessons.filter((lesson) => {
      const matchesCategory = activeCategory === "all" || (activeCategory === "saved" ? saved.includes(lesson.id) : lesson.category === activeCategory);
      const matchesSearch = !term || `${lesson.title} ${lesson.subtitle} ${lesson.description}`.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search, saved]);

  const completedCount = completed.length;
  const progress = Math.round((completedCount / lessons.length) * 100);

  function markComplete(id) {
    setCompleted((previous) => {
      const next = previous.includes(id) ? previous : [...previous, id];
      localStorage.setItem("learn-islam-completed", JSON.stringify(next));
      return next;
    });
  }

  function openLesson(lesson) {
    setSelectedLesson(lesson);
    setQuizAnswer(null);
    setQuizSubmitted(false);
  }

  function toggleSaved(id) {
    setSaved((previous) => {
      const next = previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id];
      localStorage.setItem("learn-islam-saved", JSON.stringify(next));
      return next;
    });
  }

  function openNextLesson(current) {
    const index = lessons.findIndex((lesson) => lesson.id === current.id);
    const next = lessons[index + 1];
    if (next) openLesson(next);
    else setSelectedLesson(null);
  }

  function openPreviousLesson(current) {
    const index = lessons.findIndex((lesson) => lesson.id === current.id);
    const previous = lessons[index - 1];
    if (previous) openLesson(previous);
    else setSelectedLesson(null);
  }

  if (selectedLesson) {
    const isCompleted = completed.includes(selectedLesson.id);
    return (
      <div className="learn-page">
        <button className="learn-back" onClick={() => setSelectedLesson(null)}>
          <ArrowLeft size={17} /> Back to lessons
        </button>

        <article className="lesson-reader">
          <div className="lesson-reader-top">
            <span className="learn-eyebrow">YOUR LEARNING JOURNEY</span>
            <div className="lesson-reader-tools">
              <span className="lesson-meta">{selectedLesson.level} · {selectedLesson.duration}</span>
              <button className="lesson-save-button" onClick={() => toggleSaved(selectedLesson.id)} aria-label={saved.includes(selectedLesson.id) ? "Remove saved lesson" : "Save lesson"}>
                {saved.includes(selectedLesson.id) ? <BookmarkCheck size={17} /> : <Bookmark size={17} />}
                {saved.includes(selectedLesson.id) ? "Saved" : "Save lesson"}
              </button>
            </div>
          </div>
          <h1>{selectedLesson.title}</h1>
          <p className="lesson-reader-subtitle">{selectedLesson.subtitle}</p>
          <div className="lesson-key">
            <Sparkles size={20} />
            <div><strong>Key idea</strong><p>{selectedLesson.key}</p></div>
          </div>

          {selectedLesson.sections.map((section, index) => (
            <section className="lesson-section" key={section.heading}>
              <span className="lesson-section-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h2>{section.heading}</h2>
                {section.body && <p>{section.body}</p>}
                {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
              </div>
            </section>
          ))}

          <div className="lesson-reflection">
            <CircleHelp size={21} />
            <div><strong>Pause and reflect</strong><p>{selectedLesson.reflection}</p></div>
          </div>

          <div className="lesson-sources">
            <h3>References to explore</h3>
            <p>Use these references to read the source texts and consult reliable explanations.</p>
            <div className="reference-list">{selectedLesson.references.map((ref) => <span key={ref}>{ref}</span>)}</div>
          </div>

          <section className="lesson-quiz">
            <div className="lesson-quiz-heading"><span className="learn-eyebrow">CHECK YOUR UNDERSTANDING</span><h2>Quick knowledge check</h2><p>Take a moment to answer this question based on the lesson.</p></div>
            <h3>{quizzes[selectedLesson.id]?.question}</h3>
            <div className="lesson-quiz-options">
              {quizzes[selectedLesson.id]?.options.map((option, index) => {
                const isCorrect = index === quizzes[selectedLesson.id].answer;
                const stateClass = quizSubmitted ? (isCorrect ? "correct" : (quizAnswer === index ? "incorrect" : "")) : (quizAnswer === index ? "chosen" : "");
                return <button key={option} className={`lesson-quiz-option ${stateClass}`} onClick={() => { if (!quizSubmitted) setQuizAnswer(index); }} disabled={quizSubmitted}>
                  <span className="quiz-option-letter">{String.fromCharCode(65 + index)}</span>{option}
                  {quizSubmitted && isCorrect && <CheckCircle2 size={17} />}
                </button>;
              })}
            </div>
            {!quizSubmitted ? <button className="quiz-submit" disabled={quizAnswer === null} onClick={() => setQuizSubmitted(true)}>Check answer <ArrowRight size={16} /></button> : <div className={`quiz-feedback ${quizAnswer === quizzes[selectedLesson.id].answer ? "right" : "try-again"}`}><strong>{quizAnswer === quizzes[selectedLesson.id].answer ? "Correct — well done!" : "Not quite. Keep learning!"}</strong><p>{quizzes[selectedLesson.id].explanation}</p><button onClick={() => { setQuizAnswer(null); setQuizSubmitted(false); }}>Try again</button></div>}
          </section>

          <div className="lesson-reader-actions">
            <button className="learn-previous-button" onClick={() => openPreviousLesson(selectedLesson)}><ArrowLeft size={16} /> Previous lesson</button>
            <button className={`learn-complete-button ${isCompleted ? "is-complete" : ""}`} onClick={() => markComplete(selectedLesson.id)}>
              {isCompleted ? <CheckCircle2 size={18} /> : <Check size={18} />}
              {isCompleted ? "Lesson completed" : "Mark as completed"}
            </button>
            <button className="learn-next-button" onClick={() => openNextLesson(selectedLesson)}>
              Next lesson <ArrowRight size={17} />
            </button>
          </div>
          <p className="learning-note">Learning note: This lesson is an introductory overview, not a personal fatwa. For detailed rulings or differences of opinion, consult a qualified scholar.</p>
        </article>
      </div>
    );
  }

  return (
    <div className="learn-page">
      <section className="learn-hero">
        <div className="learn-hero-pattern">۞</div>
        <div className="learn-hero-copy">
          <span className="learn-eyebrow">KNOWLEDGE · REFLECTION · PRACTICE</span>
          <h1>Learn Islam,<br /><em>one step at a time.</em></h1>
          <p>A welcoming space to build your understanding of faith through clear lessons, reliable references, and meaningful reflection.</p>
          <div className="learn-hero-tags"><span><BookOpen size={15} /> Guided lessons</span><span><Heart size={15} /> Learn with purpose</span></div>
        </div>
        <div className="learn-hero-art" aria-hidden="true">
          <div className="learn-arch"><div className="learn-arch-window"><BookOpen size={58} strokeWidth={1} /><span>اقرأ</span></div></div>
          <span className="learn-star learn-star-one">✦</span><span className="learn-star learn-star-two">✧</span>
        </div>
      </section>

      <section className="learn-progress">
        <div className="learn-progress-icon"><GraduationCap size={23} /></div>
        <div className="learn-progress-copy"><strong>Your learning progress</strong><span>{completedCount} of {lessons.length} lessons completed</span></div>
        <div className="learn-progress-track"><div style={{ width: `${progress}%` }} /></div>
        <strong className="learn-progress-percent">{progress}%</strong>
      </section>

      <section className="learn-paths-section">
        <div className="learn-section-heading"><div><span className="learn-eyebrow">CHOOSE YOUR PATH</span><h2>Explore the foundations</h2></div><span className="learn-section-caption">Start anywhere. Learn at your pace.</span></div>
        <div className="learn-path-grid">
          {categories.slice(1).map((category, index) => {
            const Icon = category.icon;
            const categoryLessons = lessons.filter((lesson) => lesson.category === category.id);
            const count = categoryLessons.length;
            const categoryDone = categoryLessons.filter((lesson) => completed.includes(lesson.id)).length;
            return <button className={`learn-path-card path-${category.id}`} key={category.id} onClick={() => setActiveCategory(category.id)}>
              <span className="learn-path-icon"><Icon size={21} /></span><span className="learn-path-number">0{index + 1}</span>
              <h3>{category.label}</h3><p>{count} guided lessons · {categoryDone} completed</p><span className="learn-path-link">Explore path <ChevronRight size={15} /></span>
            </button>;
          })}
        </div>
      </section>

      <section className="learn-lessons-section">
        <div className="learn-section-heading"><div><span className="learn-eyebrow">BUILD YOUR KNOWLEDGE</span><h2>Explore lessons</h2></div></div>
        <div className="learn-tools">
          <div className="learn-search"><Search size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search lessons..." aria-label="Search lessons" /></div>
          <div className="learn-filters">{categories.map((category) => <button key={category.id} className={activeCategory === category.id ? "selected" : ""} onClick={() => setActiveCategory(category.id)}>{category.label}</button>)}<button className={activeCategory === "saved" ? "selected" : ""} onClick={() => setActiveCategory("saved")}>Saved lessons ({saved.length})</button></div>
        </div>

        {visibleLessons.length ? <div className="learn-lesson-grid">
          {visibleLessons.map((lesson, index) => {
            const done = completed.includes(lesson.id);
            const categoryName = categories.find((category) => category.id === lesson.category)?.label;
            return <button className="learn-lesson-card" key={lesson.id} onClick={() => openLesson(lesson)}>
              <div className="learn-lesson-card-top"><span className="learn-lesson-category">{categoryName}</span><span className="learn-card-status">{saved.includes(lesson.id) && <BookmarkCheck size={14} />}{done && <span className="learn-done"><CheckCircle2 size={14} /> Completed</span>}</span></div>
              <span className="learn-lesson-index">{String(index + 1).padStart(2, "0")}</span>
              <h3>{lesson.title}</h3><h4>{lesson.subtitle}</h4><p>{lesson.description}</p>
              <div className="learn-lesson-footer"><span>{lesson.level} · {lesson.duration}</span><span className="learn-open-link">Read lesson <ArrowRight size={15} /></span></div>
            </button>;
          })}
        </div> : <div className="learn-empty"><Search size={25} /><strong>No lessons found</strong><span>Try another search or choose a different topic.</span></div>}
      </section>

      <div className="learn-disclaimer">Knowledge is a trust. Lessons are introductory and include references for further reading. For personal religious rulings, consult a qualified and trusted scholar.</div>
    </div>
  );
}

export default LearnIslam;
