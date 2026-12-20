import os
import time
import requests
from requests.auth import HTTPBasicAuth

# Read configuration
CLIENT_ID = os.getenv("QF_CLIENT_ID")
CLIENT_SECRET = os.getenv("QF_CLIENT_SECRET")
ENVIRONMENT = os.getenv("QF_ENV", "prelive").lower()

# Select API environment
ENVIRONMENTS = {
    "prelive": {
        "auth": "https://prelive-oauth2.quran.foundation",
        "api": "https://apis-prelive.quran.foundation",
    },
    "production": {
        "auth": "https://oauth2.quran.foundation",
        "api": "https://apis.quran.foundation",
    },
}

if ENVIRONMENT not in ENVIRONMENTS:
    raise ValueError("QF_ENV must be prelive or production")

AUTH_URL = ENVIRONMENTS[ENVIRONMENT]["auth"]
API_URL = ENVIRONMENTS[ENVIRONMENT]["api"]

DEFAULT_TRANSLATION_ID = 20

# Token cache
_access_token = None
_token_expires_at = 0


def get_access_token():
    global _access_token, _token_expires_at

    if _access_token and time.time() < _token_expires_at - 30:
        return _access_token

    if not CLIENT_ID or not CLIENT_SECRET:
        raise RuntimeError("Quran Foundation credentials are missing.")

    response = requests.post(
        f"{AUTH_URL}/oauth2/token",
        auth=HTTPBasicAuth(CLIENT_ID, CLIENT_SECRET),
        headers={
            "Content-Type": "application/x-www-form-urlencoded",
            "User-Agent": "IslamicJourney/1.0",
        },
        data={
            "grant_type": "client_credentials",
            "scope": (
                "content.quran.read "
                "content.translations.read "
                "content.audio.read"
            ),
        },
        timeout=30,
    )

    response.raise_for_status()

    token_data = response.json()

    _access_token = token_data["access_token"]
    _token_expires_at = time.time() + token_data.get("expires_in", 3600)

    return _access_token


def get_api_headers():
    token = get_access_token()

    return {
        "x-auth-token": token,
        "x-client-id": CLIENT_ID,
    }


def get_chapters(language="en"):
    response = requests.get(
        f"{API_URL}/content/api/v4/chapters",
        headers=get_api_headers(),
        params={"language": language},
        timeout=30,
    )

    response.raise_for_status()

    return response.json()


def get_chapter_verses(
    chapter_number,
    translation_id=DEFAULT_TRANSLATION_ID
):
    """Retrieve Arabic Quran verses and the selected translation."""

    if not isinstance(chapter_number, int) or not 1 <= chapter_number <= 114:
        raise ValueError("Chapter number must be between 1 and 114.")

    if not isinstance(translation_id, int) or translation_id <= 0:
        raise ValueError("Invalid translation ID.")

    headers = get_api_headers()

    all_verses = []
    page = 1

    while True:
        response = requests.get(
            f"{API_URL}/content/api/v4/verses/by_chapter/{chapter_number}",
            headers=headers,
            params={
                "language": "en",
                "translations": str(translation_id),
                "fields": "text_uthmani",
                "page": page,
                "per_page": 50,
            },
            timeout=30,
        )

        response.raise_for_status()

        result = response.json()

        all_verses.extend(result.get("verses", []))

        pagination = result.get("pagination", {})
        next_page = pagination.get("next_page")

        if not next_page:
            break

        page = next_page

    return {
        "verses": all_verses,
        "translation_id": translation_id,
    }


def get_available_translations():
    """Retrieve available Quran translation resources."""

    response = requests.get(
        f"{API_URL}/content/api/v4/resources/translations",
        headers=get_api_headers(),
        params={"language": "en"},
        timeout=30,
    )

    response.raise_for_status()

    return response.json()


def get_chapter_reciters(language="en"):
    """Retrieve available Quran chapter reciters."""

    response = requests.get(
        f"{API_URL}/content/api/v4/resources/chapter_reciters",
        headers=get_api_headers(),
        params={"language": language},
        timeout=30,
    )

    response.raise_for_status()

    return response.json()


def get_chapter_audio(reciter_id, chapter_number):
    """Retrieve the audio file for one chapter and reciter."""

    if not isinstance(reciter_id, int) or reciter_id <= 0:
        raise ValueError("Invalid reciter ID.")

    if not isinstance(chapter_number, int) or not 1 <= chapter_number <= 114:
        raise ValueError("Chapter number must be between 1 and 114.")

    response = requests.get(
        (
            f"{API_URL}/content/api/v4/"
            f"chapter_recitations/{reciter_id}/{chapter_number}"
        ),
        headers=get_api_headers(),
        timeout=30,
    )

    response.raise_for_status()

    return response.json()
