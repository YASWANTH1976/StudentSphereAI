import os
import fitz  # type: ignore[import-not-found]
from fastapi import FastAPI, UploadFile, File  # type: ignore[import-not-found]
from fastapi.middleware.cors import CORSMiddleware  # type: ignore
from app.services.pdf_service import save_pdf, extract_text
from app.services.chunk_service import create_chunks
from app.services.search_service import search
from app.services.chat_service import chat
from app.api.chat import router as chat_router
from app.services.rag_service import index_document

app = FastAPI()

app.include_router(chat_router)

last_uploaded_file = ""

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "StudentSphere Backend Running 🚀"
    }

@app.get("/hello")
def hello():
    return {
        "message": "Hello from FastAPI!"
    }


def mentor(skill: str):
    return f"To improve in {skill}, focus on fundamentals, practice regularly, and break the topic into small milestones."


def generate(topic: str):
    return [
        {
            "question": f"What is the main concept of {topic}?",
            "options": ["A. Definition", "B. Example", "C. Summary", "D. Practice"],
            "answer": "A. Definition",
        }
    ]


@app.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):

    data = await file.read()

    save_pdf(file, data)

    return {
        "message": "PDF uploaded successfully"
    }
@app.get("/read-pdf")
def read_pdf():

    return {
        "text": extract_text()
    }
@app.get("/chunks")
def chunks():

    text = extract_text()

    chunk_list = create_chunks(text)

    return {
        "total_chunks": len(chunk_list),
        "chunks": chunk_list
    }
@app.get("/search")
def search_pdf(query: str):

    return {

        "results": search(query)

    }
@app.get("/chat")
def ask(question: str):

    return {

        "answer": chat(question)

    }
@app.get("/quiz")
def quiz(topic:str):

    return {

        "quiz":generate(topic)

    }
@app.get("/mentor")
def mentor_api(skill:str):

    return {

        "response":mentor(skill)

    }
@app.post("/index")
def index_pdf():

    count = index_document()

    return {
        "message": "Document indexed successfully",
        "chunks": count
    }