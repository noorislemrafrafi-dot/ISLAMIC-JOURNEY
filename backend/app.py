
import os

from dotenv import load_dotenv

# Load environment variables BEFORE importing Quran services.
load_dotenv()

from quran_service import (
    get_chapters,
    get_chapter_verses,
    get_available_translations,
    get_chapter_reciters,
    get_chapter_audio,
    DEFAULT_TRANSLATION_ID,
)

import requests
from flask import Flask, jsonify, request
from flask_cors import CORS


app = Flask(__name__)

# Allow local development and the deployed Vercel frontend.
allowed_origins = ["http://localhost:5173"]

frontend_url = os.getenv("FRONTEND_URL", "").strip().rstrip("/")

if frontend_url:
    allowed_origins.append(frontend_url)

CORS(
    app,
    resources={
        r"/api/*": {
            "origins": allowed_origins
        }
    }
)


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "application": "Islamic Journey",
        "version": "1.0",
        "message": "Welcome to our backend."
    })


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "success",
        "message": "Islamic Journey backend is running!",
        "service": "Flask API"
    })


@app.route("/api/quran/chapters", methods=["GET"])
def quran_chapters():
    language = request.args.get("language", "en")

    try:
        chapters = get_chapters(language)

        return jsonify({
            "status": "success",
            "data": chapters
        })

    except requests.RequestException as error:
        print("Quran API request failed:", error)

        return jsonify({
            "status": "error",
            "message": "Could not retrieve Quran chapters."
        }), 502

    except (RuntimeError, ValueError, KeyError) as error:
        print("Quran configuration error:", error)

        return jsonify({
            "status": "error",
            "message": "Quran API configuration problem."
        }), 500


@app.route(
    "/api/quran/chapters/<int:chapter_number>/verses",
    methods=["GET"]
)
def quran_verses(chapter_number):
    translation_id = request.args.get(
        "translation_id",
        default=DEFAULT_TRANSLATION_ID,
        type=int
    )

    if translation_id is None or translation_id <= 0:
        return jsonify({
            "status": "error",
            "message": "Invalid translation ID."
        }), 400

    try:
        verses = get_chapter_verses(
            chapter_number,
            translation_id
        )

        return jsonify({
            "status": "success",
            "data": verses
        })

    except ValueError as error:
        return jsonify({
            "status": "error",
            "message": str(error)
        }), 400

    except requests.RequestException as error:
        print("Quran verses API request failed:", error)

        return jsonify({
            "status": "error",
            "message": "Could not retrieve Quran verses."
        }), 502

    except (RuntimeError, KeyError) as error:
        print("Quran verses configuration error:", error)

        return jsonify({
            "status": "error",
            "message": "Quran verses configuration problem."
        }), 500


@app.route("/api/quran/translations", methods=["GET"])
def quran_translations():
    try:
        translations = get_available_translations()

        return jsonify({
            "status": "success",
            "data": translations
        })

    except requests.RequestException as error:
        print("Translations API request failed:", error)

        return jsonify({
            "status": "error",
            "message": "Could not retrieve translations."
        }), 502

    except RuntimeError as error:
        print("Translations configuration error:", error)

        return jsonify({
            "status": "error",
            "message": "Translation configuration problem."
        }), 500


@app.route("/api/quran/reciters", methods=["GET"])
def quran_reciters():
    language = request.args.get("language", "en")

    try:
        reciters = get_chapter_reciters(language)

        return jsonify({
            "status": "success",
            "data": reciters
        })

    except requests.RequestException as error:
        print("Reciters API request failed:", error)

        return jsonify({
            "status": "error",
            "message": "Could not retrieve Quran reciters."
        }), 502

    except RuntimeError as error:
        print("Reciters configuration error:", error)

        return jsonify({
            "status": "error",
            "message": "Reciters configuration problem."
        }), 500


@app.route(
    "/api/quran/chapters/<int:chapter_number>/audio/<int:reciter_id>",
    methods=["GET"]
)
def quran_chapter_audio(chapter_number, reciter_id):
    try:
        audio = get_chapter_audio(
            reciter_id,
            chapter_number
        )

        return jsonify({
            "status": "success",
            "data": audio
        })

    except ValueError as error:
        return jsonify({
            "status": "error",
            "message": str(error)
        }), 400

    except requests.RequestException as error:
        print("Quran audio API request failed:", error)

        return jsonify({
            "status": "error",
            "message": "Could not retrieve chapter audio."
        }), 502

    except (RuntimeError, KeyError) as error:
        print("Quran audio configuration error:", error)

        return jsonify({
            "status": "error",
            "message": "Quran audio configuration problem."
        }), 500


if __name__ == "__main__":
    debug_mode = os.getenv("FLASK_DEBUG", "False").lower() == "true"

    app.run(
        host="0.0.0.0",
        port=int(os.getenv("PORT", 5000)),
        debug=debug_mode
    )
