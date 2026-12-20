
import { useState, useEffect, useMemo, useRef } from "react";
import {
  Search,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Settings2,
  Play,
  Pause,
  Volume2,
  LoaderCircle,
  BookMarked,
} from "lucide-react";

import {
  getQuranChapters,
  getChapterVerses,
  getAvailableTranslations,
  getQuranReciters,
  getChapterAudio,
} from "../services/api";

import "./Quran.css";

const DEFAULT_TRANSLATION_ID = 20;
const DEFAULT_RECITER_ID = 3;
const READING_PROGRESS_KEY = "quran-last-reading";

function getSavedReading() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(READING_PROGRESS_KEY) || "null"
    );

    if (
      saved &&
      Number(saved.chapterId) >= 1 &&
      Number(saved.chapterId) <= 114 &&
      Number(saved.verseNumber) >= 1
    ) {
      return {
        chapterId: Number(saved.chapterId),
        verseNumber: Number(saved.verseNumber),
      };
    }
  } catch (error) {
    console.error("Reading progress error:", error);
  }

  return null;
}

function Quran() {
  const audioRef = useRef(null);
  const pendingResumeVerse = useRef(null);

  const [showSettings, setShowSettings] = useState(false);

  const [arabicFontSize, setArabicFontSize] = useState(
    () => Number(localStorage.getItem("quran-font-size")) || 30
  );

  const [showTranslation, setShowTranslation] = useState(
    () => localStorage.getItem("quran-show-translation") !== "false"
  );

  const [selectedTranslation, setSelectedTranslation] = useState(
    () =>
      Number(localStorage.getItem("quran-translation-id")) ||
      DEFAULT_TRANSLATION_ID
  );

  const [selectedLanguage, setSelectedLanguage] = useState(
    () => localStorage.getItem("quran-translation-language") || ""
  );

  const [lastReading, setLastReading] = useState(getSavedReading);

  const [chapters, setChapters] = useState([]);
  const [verses, setVerses] = useState([]);
  const [translations, setTranslations] = useState([]);

  const [selected, setSelected] = useState(
    () => getSavedReading()?.chapterId || 1
  );

  const [reciters, setReciters] = useState([]);

  const [selectedReciter, setSelectedReciter] = useState(
    () =>
      Number(localStorage.getItem("quran-reciter-id")) ||
      DEFAULT_RECITER_ID
  );

  const [audioUrl, setAudioUrl] = useState("");
  const [audioLoading, setAudioLoading] = useState(false);
  const [audioError, setAudioError] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const [autoPlayNext, setAutoPlayNext] = useState(false);

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [versesLoading, setVersesLoading] = useState(false);
  const [translationsLoading, setTranslationsLoading] = useState(true);
  const [recitersLoading, setRecitersLoading] = useState(true);

  const [error, setError] = useState("");
  const [versesError, setVersesError] = useState("");
  const [translationsError, setTranslationsError] = useState("");

  const [retryCount, setRetryCount] = useState(0);

  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("quran-bookmarks") || "[]"
      );
    } catch {
      return [];
    }
  });

  function getLanguage(item) {
    return (item.language_name || "other").trim().toLowerCase();
  }

  function getTranslationName(item) {
    return (
      item.name ||
      item.translated_name?.name ||
      item.author_name ||
      `Translation ${item.id ?? item.resource_id}`
    );
  }

  function getReciterName(item) {
    const name =
      item.translated_name?.name ||
      item.name ||
      `Reciter ${item.id}`;

    const style =
      item.style?.translated_name?.name ||
      item.style?.name;

    return style ? `${name} (${style})` : name;
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
  }

  function formatLanguage(language) {
    return language
      .split(/[\s,]+/)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }

  // Format verse numbers using Arabic-Indic digits
  function formatArabicNumber(number) {
    return new Intl.NumberFormat("ar-u-nu-arab", {
      useGrouping: false,
    }).format(number);
  }

  // Load chapters
  useEffect(() => {
    async function loadChapters() {
      try {
        setLoading(true);
        setError("");

        const data = await getQuranChapters("en");
        setChapters(data);
      } catch (err) {
        console.error("Quran chapters error:", err);
        setError("Unable to load Quran chapters.");
      } finally {
        setLoading(false);
      }
    }

    loadChapters();
  }, []);

  // Load translations
  useEffect(() => {
    let cancelled = false;

    async function loadTranslations() {
      try {
        setTranslationsLoading(true);
        setTranslationsError("");

        const data = await getAvailableTranslations();

        if (cancelled) return;

        const validTranslations = data.filter(
          (item) => Number(item.id ?? item.resource_id) > 0
        );

        setTranslations(validTranslations);

        const savedId = Number(
          localStorage.getItem("quran-translation-id")
        );

        const savedTranslation = validTranslations.find(
          (item) =>
            Number(item.id ?? item.resource_id) === savedId
        );

        const defaultTranslation = validTranslations.find(
          (item) =>
            Number(item.id ?? item.resource_id) === DEFAULT_TRANSLATION_ID
        );

        const initialTranslation =
          savedTranslation ||
          defaultTranslation ||
          validTranslations[0];

        if (initialTranslation) {
          const initialId = Number(
            initialTranslation.id ?? initialTranslation.resource_id
          );

          const initialLanguage = getLanguage(initialTranslation);

          setSelectedTranslation(initialId);
          setSelectedLanguage(initialLanguage);

          localStorage.setItem("quran-translation-id", String(initialId));
          localStorage.setItem(
            "quran-translation-language",
            initialLanguage
          );
        }
      } catch (err) {
        console.error("Translations error:", err);

        if (!cancelled) {
          setTranslationsError(
            "Unable to load translation options. The default translation is still available."
          );
        }
      } finally {
        if (!cancelled) setTranslationsLoading(false);
      }
    }

    loadTranslations();

    return () => {
      cancelled = true;
    };
  }, []);

  // Load reciters
  useEffect(() => {
    let cancelled = false;

    async function loadReciters() {
      try {
        setRecitersLoading(true);

        const data = await getQuranReciters();

        if (cancelled) return;

        const validReciters = data.filter(
          (item) => Number(item.id) > 0
        );

        setReciters(validReciters);

        const savedId = Number(
          localStorage.getItem("quran-reciter-id")
        );

        const initialReciter =
          validReciters.find((item) => Number(item.id) === savedId) ||
          validReciters.find(
            (item) => Number(item.id) === DEFAULT_RECITER_ID
          ) ||
          validReciters[0];

        if (initialReciter) {
          setSelectedReciter(Number(initialReciter.id));

          localStorage.setItem(
            "quran-reciter-id",
            String(initialReciter.id)
          );
        }
      } catch (err) {
        console.error("Reciters error:", err);

        if (!cancelled) {
          setAudioError("Unable to load available reciters.");
        }
      } finally {
        if (!cancelled) setRecitersLoading(false);
      }
    }

    loadReciters();

    return () => {
      cancelled = true;
    };
  }, []);

  const languages = useMemo(() => {
    const uniqueLanguages = [
      ...new Set(translations.map(getLanguage)),
    ];

    return uniqueLanguages.sort((a, b) => a.localeCompare(b));
  }, [translations]);

  const filteredTranslations = useMemo(() => {
    return translations.filter(
      (item) => getLanguage(item) === selectedLanguage
    );
  }, [translations, selectedLanguage]);

  const currentTranslation = translations.find(
    (item) =>
      Number(item.id ?? item.resource_id) === selectedTranslation
  );

  const currentReciter = reciters.find(
    (item) => Number(item.id) === selectedReciter
  );

  const chapter = chapters.find((c) => c.id === selected);

  const filtered = chapters.filter((c) =>
    c.name_simple.toLowerCase().includes(search.toLowerCase()) ||
    c.name_arabic.includes(search) ||
    c.translated_name.name.toLowerCase().includes(search.toLowerCase())
  );

  // Load verses
  useEffect(() => {
    let cancelled = false;

    async function loadVerses() {
      try {
        setVersesLoading(true);
        setVersesError("");
        setVerses([]);

        const data = await getChapterVerses(
          selected,
          selectedTranslation
        );

        if (!cancelled) {
          setVerses(data.verses || []);
        }
      } catch (err) {
        console.error("Quran verses error:", err);

        if (!cancelled) {
          setVersesError(
            "Unable to load this chapter. Please try again."
          );
        }
      } finally {
        if (!cancelled) setVersesLoading(false);
      }
    }

    loadVerses();

    return () => {
      cancelled = true;
    };
  }, [selected, selectedTranslation, retryCount]);

  // Load chapter audio
  useEffect(() => {
    let cancelled = false;

    async function loadAudio() {
      if (!selectedReciter) return;

      try {
        setAudioLoading(true);
        setAudioError("");
        setAudioUrl("");
        setIsPlaying(false);
        setCurrentTime(0);
        setDuration(0);

        if (audioRef.current) audioRef.current.pause();

        const audio = await getChapterAudio(
          selected,
          selectedReciter
        );

        if (!cancelled) {
          if (!audio?.audio_url) {
            throw new Error("Audio URL is missing.");
          }

          setAudioUrl(audio.audio_url);
        }
      } catch (err) {
        console.error("Quran audio error:", err);

        if (!cancelled) {
          setAudioError(
            "Unable to load audio for this chapter. Please try another reciter."
          );
          setAutoPlayNext(false);
        }
      } finally {
        if (!cancelled) setAudioLoading(false);
      }
    }

    loadAudio();

    return () => {
      cancelled = true;
    };
  }, [selected, selectedReciter]);

  // Auto-play next Surah
  useEffect(() => {
    if (!autoPlayNext || !audioUrl || audioLoading) return;

    const audio = audioRef.current;

    if (!audio) return;

    audio.play()
      .then(() => {
        setAutoPlayNext(false);
        setIsPlaying(true);
      })
      .catch((err) => {
        console.error("Auto-play error:", err);
        setAutoPlayNext(false);
        setAudioError(
          "Automatic playback failed. Please press Play."
        );
      });
  }, [audioUrl, audioLoading, autoPlayNext]);

  // Resume saved verse after loading
  useEffect(() => {
    if (versesLoading || !verses.length) return;

    const verseNumber = pendingResumeVerse.current;

    if (!verseNumber) return;

    const target = document.getElementById(
      `quran-verse-${verseNumber}`
    );

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      pendingResumeVerse.current = null;
    }
  }, [verses, versesLoading]);

  // Save reading position
  function saveReadingPosition(verseNumber) {
    const progress = {
      chapterId: selected,
      verseNumber: Number(verseNumber),
    };

    setLastReading(progress);

    localStorage.setItem(
      READING_PROGRESS_KEY,
      JSON.stringify(progress)
    );
  }

  // Resume saved reading position
  function resumeReading() {
    if (!lastReading) return;

    const chapterId = lastReading.chapterId;
    const verseNumber = lastReading.verseNumber;

    pendingResumeVerse.current = verseNumber;

    if (chapterId !== selected) {
      setSelected(chapterId);
      return;
    }

    if (!versesLoading && verses.length) {
      const target = document.getElementById(
        `quran-verse-${verseNumber}`
      );

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

        pendingResumeVerse.current = null;
      }
    }
  }

  // Toggle chapter bookmark
  function toggleBookmark() {
    const key = String(selected);

    const updated = bookmarks.includes(key)
      ? bookmarks.filter((b) => b !== key)
      : [...bookmarks, key];

    setBookmarks(updated);

    localStorage.setItem(
      "quran-bookmarks",
      JSON.stringify(updated)
    );
  }

  function selectChapter(id) {
    setAutoPlayNext(false);
    setSelected(id);
  }

  function updateFontSize(value) {
    const size = Number(value);

    setArabicFontSize(size);
    localStorage.setItem("quran-font-size", String(size));
  }

  function updateTranslationVisibility(checked) {
    setShowTranslation(checked);

    localStorage.setItem(
      "quran-show-translation",
      String(checked)
    );
  }

  function updateSelectedLanguage(language) {
    const available = translations.filter(
      (item) => getLanguage(item) === language
    );

    if (available.length === 0) return;

    const currentStillAvailable = available.some(
      (item) =>
        Number(item.id ?? item.resource_id) === selectedTranslation
    );

    const nextTranslation = currentStillAvailable
      ? selectedTranslation
      : Number(available[0].id ?? available[0].resource_id);

    setSelectedLanguage(language);
    setSelectedTranslation(nextTranslation);

    localStorage.setItem("quran-translation-language", language);
    localStorage.setItem(
      "quran-translation-id",
      String(nextTranslation)
    );
  }

  function updateSelectedTranslation(value) {
    const translationId = Number(value);

    setSelectedTranslation(translationId);

    localStorage.setItem(
      "quran-translation-id",
      String(translationId)
    );
  }

  function updateSelectedReciter(value) {
    const reciterId = Number(value);

    setAutoPlayNext(false);
    setSelectedReciter(reciterId);

    localStorage.setItem(
      "quran-reciter-id",
      String(reciterId)
    );
  }

  async function toggleAudio() {
    const audio = audioRef.current;

    if (!audio || !audioUrl) return;

    try {
      if (audio.paused) {
        await audio.play();
        setIsPlaying(true);
      } else {
        audio.pause();
        setIsPlaying(false);
      }
    } catch (err) {
      console.error("Audio playback error:", err);
      setAudioError(
        "Playback could not start. Please check your connection and try again."
      );
    }
  }

  function updateAudioProgress() {
    const audio = audioRef.current;
    if (!audio) return;

    setCurrentTime(audio.currentTime || 0);
  }

  function updateAudioDuration() {
    const audio = audioRef.current;
    if (!audio) return;

    setDuration(audio.duration || 0);
  }

  function seekAudio(value) {
    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = Number(value);
    setCurrentTime(Number(value));
  }

  const savedChapter = lastReading
    ? chapters.find((item) => item.id === lastReading.chapterId)
    : null;

  return (
    <div className="quran-page">

      <div className="quran-heading">
        <span className="eyebrow">THE WORDS OF ALLAH</span>
        <h1>The Holy Quran</h1>
        <p>A moment to read, reflect and reconnect.</p>
      </div>

      <div className="quran-layout">

        {/* SURAH SIDEBAR */}
        <aside className="surah-panel">

          <div className="panel-heading">
            <h2>Surahs</h2>
            <span>{chapters.length || 114} chapters</span>
          </div>

          <div className="surah-search">
            <Search size={17} />
            <input
              placeholder="Search chapters..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="surah-list">

            {loading && (
              <p className="empty-search">Loading Quran chapters...</p>
            )}

            {error && (
              <p className="empty-search">{error}</p>
            )}

            {!loading && !error && filtered.map((item) => (
              <button
                key={item.id}
                className={`surah-item ${
                  selected === item.id ? "selected" : ""
                }`}
                onClick={() => selectChapter(item.id)}
              >
                <span className="surah-number">{item.id}</span>

                <span className="surah-info">
                  <strong>{item.name_simple}</strong>
                  <small>
                    {item.revelation_place === "makkah"
                      ? "Meccan"
                      : "Medinan"}{" "}
                    · {item.verses_count} verses
                  </small>
                </span>

                <span className="surah-arabic">
                  {item.name_arabic}
                </span>
              </button>
            ))}

            {!loading && !error && filtered.length === 0 && (
              <p className="empty-search">No chapters found.</p>
            )}

          </div>

          <p className="list-note">
            Chapter information provided by the Quran content service.
          </p>

        </aside>

        {/* READING AREA */}
        <section className="reading-panel">

          <div className="reading-toolbar">
            <span>
              <BookOpen size={16} /> READING SPACE
            </span>

            <div>
              <button
                className="reader-icon"
                onClick={toggleBookmark}
                title="Bookmark chapter"
                disabled={!chapter}
              >
                <Bookmark
                  size={19}
                  fill={
                    bookmarks.includes(String(selected))
                      ? "currentColor"
                      : "none"
                  }
                />
              </button>

              <button
                className="reader-icon"
                title="Audio player"
                onClick={() =>
                  document
                    .getElementById("quran-audio-player")
                    ?.scrollIntoView({
                      behavior: "smooth",
                      block: "center",
                    })
                }
              >
                <Headphones size={19} />
              </button>

              <button
                className="reader-icon"
                title="Reading settings"
                onClick={() => setShowSettings(!showSettings)}
              >
                <Settings2 size={19} />
              </button>
            </div>
          </div>

          {/* CONTINUE READING */}
          {lastReading && (
            <div
              className="continue-reading-card"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "18px",
                flexWrap: "wrap",
                padding: "20px 22px",
                marginBottom: "24px",
                borderRadius: "14px",
                border: "1px solid rgba(174, 142, 79, 0.3)",
                background: "rgba(174, 142, 79, 0.08)",
              }}
            >
              <div className="continue-reading-content">
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "12px",
                    fontWeight: "700",
                    letterSpacing: "1.2px",
                    color: "var(--primary-green, #315b46)",
                    marginBottom: "8px",
                  }}
                >
                  <BookMarked size={16} />
                  CONTINUE READING
                </span>

                <strong style={{ display: "block", fontSize: "17px" }}>
                  {savedChapter
                    ? savedChapter.name_simple
                    : `Surah ${lastReading.chapterId}`}
                </strong>

                <span
                  style={{
                    display: "block",
                    marginTop: "5px",
                    fontSize: "13px",
                    opacity: 0.75,
                  }}
                >
                  Last saved at verse {lastReading.verseNumber}
                </span>
              </div>

              <button
                className="continue-reading-button"
                onClick={resumeReading}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  padding: "11px 17px",
                  border: "none",
                  borderRadius: "8px",
                  background: "#315b46",
                  color: "#fff",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                <BookOpen size={17} />
                Resume
              </button>
            </div>
          )}

          {/* AUDIO PLAYER */}
          <div
            className="quran-audio-player"
            id="quran-audio-player"
          >
            <div className="audio-player-heading">
              <div className="audio-icon">
                <Headphones size={20} />
              </div>

              <div className="audio-heading-text">
                <strong>Quran Recitation</strong>
                <span>
                  {chapter
                    ? `Surah ${chapter.name_simple}`
                    : "Listen to the Holy Quran"}
                </span>
              </div>
            </div>

            <div className="audio-reciter-setting">
              <label htmlFor="reciter-select">Choose reciter</label>

              <select
                id="reciter-select"
                value={selectedReciter}
                onChange={(e) =>
                  updateSelectedReciter(e.target.value)
                }
                disabled={recitersLoading || reciters.length === 0}
              >
                {reciters.map((reciter) => (
                  <option key={reciter.id} value={reciter.id}>
                    {getReciterName(reciter)}
                    {reciter.beta ? " · Beta" : ""}
                  </option>
                ))}
              </select>
            </div>

            {currentReciter && (
              <p className="audio-reciter-name">
                Reciting by {currentReciter.name}
              </p>
            )}

            {audioLoading && (
              <div className="audio-status">
                <LoaderCircle size={17} className="audio-spinner" />
                Preparing recitation...
              </div>
            )}

            {audioError && (
              <p className="audio-error">{audioError}</p>
            )}

            <div className="audio-controls">
              <button
                className="audio-play-button"
                onClick={toggleAudio}
                disabled={!audioUrl || audioLoading}
                title={isPlaying ? "Pause recitation" : "Play recitation"}
              >
                {isPlaying ? (
                  <Pause size={21} fill="currentColor" />
                ) : (
                  <Play size={21} fill="currentColor" />
                )}
              </button>

              <div className="audio-progress-area">
                <div className="audio-progress-top">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>

                <input
                  className="audio-progress"
                  type="range"
                  min="0"
                  max={duration || 0}
                  step="0.1"
                  value={Math.min(currentTime, duration || 0)}
                  onChange={(e) => seekAudio(e.target.value)}
                  disabled={!audioUrl || !duration}
                  aria-label="Audio progress"
                />
              </div>

              <Volume2 size={19} className="audio-volume-icon" />
            </div>

            <audio
              ref={audioRef}
              src={audioUrl || undefined}
              preload="metadata"
              onTimeUpdate={updateAudioProgress}
              onLoadedMetadata={updateAudioDuration}
              onDurationChange={updateAudioDuration}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => {
                setIsPlaying(false);

                if (selected < 114) {
                  setAutoPlayNext(true);
                  setSelected((current) => current + 1);
                } else {
                  setAutoPlayNext(false);
                }
              }}
              onError={() => {
                if (audioUrl) {
                  setAudioError(
                    "The audio file could not be played. Please try another reciter."
                  );
                  setIsPlaying(false);
                  setAutoPlayNext(false);
                }
              }}
            />
          </div>

          {/* READING SETTINGS */}
          {showSettings && (
            <div className="reading-settings">
              <h3>Reading preferences</h3>

              <div className="setting-item">
                <label htmlFor="arabic-size">
                  Arabic font size: {arabicFontSize}px
                </label>

                <input
                  id="arabic-size"
                  type="range"
                  min="22"
                  max="48"
                  step="2"
                  value={arabicFontSize}
                  onChange={(e) => updateFontSize(e.target.value)}
                />
              </div>

              <div className="setting-item">
                <label htmlFor="show-translation">
                  Show translation
                </label>

                <input
                  id="show-translation"
                  type="checkbox"
                  checked={showTranslation}
                  onChange={(e) =>
                    updateTranslationVisibility(e.target.checked)
                  }
                />
              </div>

              <div className="setting-item translation-setting">
                <label htmlFor="language-select">
                  Translation language
                </label>

                <select
                  id="language-select"
                  value={selectedLanguage}
                  onChange={(e) =>
                    updateSelectedLanguage(e.target.value)
                  }
                  disabled={
                    translationsLoading || languages.length === 0
                  }
                >
                  {languages.map((language) => (
                    <option key={language} value={language}>
                      {formatLanguage(language)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="setting-item translation-setting">
                <label htmlFor="translation-select">
                  Translator / Translation
                </label>

                <select
                  id="translation-select"
                  value={selectedTranslation}
                  onChange={(e) =>
                    updateSelectedTranslation(e.target.value)
                  }
                  disabled={
                    translationsLoading ||
                    filteredTranslations.length === 0
                  }
                >
                  {filteredTranslations.map((item) => {
                    const id = Number(item.id ?? item.resource_id);

                    return (
                      <option key={id} value={id}>
                        {getTranslationName(item)}
                      </option>
                    );
                  })}
                </select>
              </div>

              {currentTranslation && (
                <p className="translation-status">
                  Selected: {getTranslationName(currentTranslation)}
                </p>
              )}

              {translationsLoading && (
                <p className="translation-status">
                  Loading available translations...
                </p>
              )}

              {translationsError && (
                <p className="translation-status">
                  {translationsError}
                </p>
              )}
            </div>
          )}

          {/* READING CONTENT */}
          {loading ? (
            <div className="reader-empty">
              <BookOpen size={30} />
              <h3>Preparing your reading space...</h3>
              <p>Loading Quran chapters.</p>
            </div>
          ) : error ? (
            <div className="reader-empty">
              <h3>Something went wrong</h3>
              <p>{error}</p>
            </div>
          ) : chapter ? (
            <>
              <div className="surah-title-card">
                <span className="chapter-label">
                  CHAPTER {chapter.id}
                </span>

                <h2>{chapter.name_arabic}</h2>
                <h3>{chapter.name_simple}</h3>

                <p>
                  {chapter.revelation_place === "makkah"
                    ? "Meccan"
                    : "Medinan"}{" "}
                  · {chapter.verses_count} verses
                </p>

                <div className="ornament">۞</div>
              </div>

              {/* VERSES */}
              <div className="verses-container">
                {versesLoading && (
                  <div className="reader-empty">
                    <BookOpen size={30} />
                    <h3>Loading verses...</h3>
                    <p>Please wait while we retrieve the Quran.</p>
                  </div>
                )}

                {versesError && (
                  <div className="reader-empty">
                    <h3>Unable to load verses</h3>
                    <p>{versesError}</p>

                    <button
                      onClick={() =>
                        setRetryCount((count) => count + 1)
                      }
                    >
                      Try again
                    </button>
                  </div>
                )}

                {!versesLoading && !versesError &&
                  verses.map((verse) => (
                    <article
                      className="verse-card"
                      key={verse.id}
                      id={`quran-verse-${verse.verse_number}`}
                    >
                      <p
                        className="verse-arabic"
                        dir="rtl"
                        lang="ar"
                        style={{
                          fontSize: `${arabicFontSize}px`,
                        }}
                      >
                        {verse.text_uthmani}
                        {" "}
                        {"\u06DD"}
                        {formatArabicNumber(verse.verse_number)}
                      </p>

                      {showTranslation && (
                        <p className="verse-translation">
                          {verse.translations?.[0]?.text
                            ?.replace(/<[^>]*>/g, "") ||
                            "Translation unavailable."}
                        </p>
                      )}

                      <span className="verse-reference">
                        {verse.verse_key}
                      </span>

                      <button
                        className="save-reading-position"
                        onClick={() =>
                          saveReadingPosition(verse.verse_number)
                        }
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          marginTop: "12px",
                          padding: "7px 10px",
                          border: "1px solid rgba(49, 91, 70, 0.25)",
                          borderRadius: "7px",
                          background: "transparent",
                          color: "var(--primary-green, #315b46)",
                          fontSize: "12px",
                          cursor: "pointer",
                        }}
                      >
                        {lastReading?.chapterId === selected &&
                        lastReading?.verseNumber === verse.verse_number ? (
                          <>
                            <BookmarkCheck size={15} />
                            Saved position
                          </>
                        ) : (
                          <>
                            <Bookmark size={15} />
                            Save position
                          </>
                        )}
                      </button>
                    </article>
                  ))
                }
              </div>

              {/* CHAPTER NAVIGATION */}
              <div className="chapter-navigation">
                <button
                  disabled={selected <= 1}
                  onClick={() => selectChapter(selected - 1)}
                >
                  <ChevronLeft size={17} />
                  Previous
                </button>

                <button
                  disabled={selected >= 114}
                  onClick={() => selectChapter(selected + 1)}
                >
                  Next
                  <ChevronRight size={17} />
                </button>
              </div>

              {bookmarks.includes(String(selected)) && (
                <p className="saved-message">
                  Chapter saved to your bookmarks.
                </p>
              )}
            </>
          ) : null}

        </section>
      </div>
    </div>
  );
}

export default Quran;
