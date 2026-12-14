StudentSphereAI

A RAG-based study assistant I built to upload lecture PDFs or notes and ask questions directly against them instead of manually digging through long documents.

What It Does

The app takes a PDF, indexes it locally, and uses the retrieved context to answer questions:

PDF Extraction: Extracts raw text from uploaded PDFs using PyMuPDF.

Chunking & Embeddings: Splits the text into 500-character chunks, converts them into vector embeddings with Sentence Transformers (all-MiniLM-L6-v2), and saves them in a persistent ChromaDB store.

Retrieval & Q&A: When you ask a question, it pulls the top 5 matching chunks from ChromaDB and passes them as context to the Gemini API to generate an answer.

Web UI: A React + TypeScript frontend (Vite) to upload files and chat with the document.

Tech Stack

Backend: Python, FastAPI, Uvicorn

RAG Pipeline: PyMuPDF, Sentence Transformers (all-MiniLM-L6-v2), ChromaDB, Google Gemini API

Frontend: React, TypeScript, Vite

Project Layout

StudentSphereAI/
├── backend/
│   └── app/
│       ├── api/        # FastAPI routes
│       ├── services/   # PDF parsing, chunking, embeddings, ChromaDB, Gemini calls
│       └── main.py     # App entry point
├── frontend/
│   └── src/            # React + TypeScript UI
└── README.md


How to Run Locally

Make sure you have Python 3.10+, Node.js 18+, and a Gemini API key.

1. Clone the repo

git clone https://github.com/YASWANTH1976/StudentSphereAI.git
cd StudentSphereAI


2. Run the backend

Create a virtual environment and install the required packages:

python -m venv venv

# Windows
venv\Scripts\activate
# macOS / Linux
source venv/bin/activate

pip install fastapi uvicorn pymupdf sentence-transformers chromadb google-genai python-dotenv python-multipart


Add a .env file inside the backend/ directory:

GEMINI_API_KEY=your_api_key_here


Start the FastAPI server from inside backend/:

cd backend
uvicorn app.main:app --reload


The API runs at http://127.0.0.1:8000 (Swagger UI is at http://127.0.0.1:8000/docs).

3. Run the frontend

In a separate terminal:

cd frontend
npm install
npm run dev
