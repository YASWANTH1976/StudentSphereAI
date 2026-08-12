from app.services.pdf_service import extract_text
from app.services.llm_service import generate_answer


def get_mentor_advice():
    text = extract_text()

    if not text:
        return "Please upload and index your resume or study material first."

    prompt = f"""
Act as a practical software engineering placement mentor.

Analyze the following student's resume/profile.

Give:
1. Current strengths
2. Important technical gaps
3. Projects that should be highlighted
4. DSA topics to prioritize
5. A short action plan for getting a software engineering placement

Keep the advice practical and specific.

Student document:

{text[:12000]}
"""

    return generate_answer(prompt)