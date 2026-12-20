const API_URL = "http://127.0.0.1:5000";

export async function checkBackend() {
  try {
    const response = await fetch(`${API_URL}/api/health`);

    if (!response.ok) {
      throw new Error("Backend unavailable");
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}

export async function getQuranChapters(language = "en") {
  const response = await fetch(
    `${API_URL}/api/quran/chapters?language=${encodeURIComponent(language)}`
  );

  if (!response.ok) {
    throw new Error("Could not load Quran chapters");
  }

  const result = await response.json();

  return result.data.chapters;
}

export async function getChapterVerses(chapterNumber, translationId = 20) {
  const response = await fetch(
    `${API_URL}/api/quran/chapters/${chapterNumber}/verses?translation_id=${translationId}`
  );

  if (!response.ok) {
    throw new Error("Could not load Quran verses");
  }

  const result = await response.json();

  return result.data;
}

export async function getAvailableTranslations() {
  const response = await fetch(`${API_URL}/api/quran/translations`);

  if (!response.ok) {
    throw new Error("Could not load Quran translations");
  }

  const result = await response.json();
  const data = result.data;

  if (Array.isArray(data)) {
    return data;
  }

  return data.translations || [];
}

// Retrieve available Quran reciters
export async function getQuranReciters() {
  const response = await fetch(`${API_URL}/api/quran/reciters`);

  if (!response.ok) {
    throw new Error("Could not load Quran reciters");
  }

  const result = await response.json();

  return result.data.reciters || [];
}

// Retrieve audio for one chapter and reciter
export async function getChapterAudio(chapterNumber, reciterId) {
  const response = await fetch(
    `${API_URL}/api/quran/chapters/${chapterNumber}/audio/${reciterId}`
  );

  if (!response.ok) {
    throw new Error("Could not load chapter audio");
  }

  const result = await response.json();

  return result.data.audio_file;
}
