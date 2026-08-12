from fastapi import APIRouter
from app.services.pdf_service import extract_text
from app.services.llm_service import generate_answer

router = APIRouter()


@router.get("/quiz")
def generate_quiz():
    text = extract_text()

    if not text:
        return {
            "quiz": "Please upload and index a PDF first."
        }

    prompt = f"""
Create a short quiz based only on the following study material.

Generate 5 multiple-choice questions.

For each question:
- Give 4 options: A, B, C, D
- Clearly provide the correct answer
- Keep the questions relevant to the document

Study material:

{text[:12000]}
"""

    answer = generate_answer(prompt)

    return {
        "quiz": answer
    }