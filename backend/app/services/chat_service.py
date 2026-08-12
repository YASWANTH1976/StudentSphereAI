from app.services.search_service import search
from app.services.llm_service import generate_answer


def chat(question):

    chunks = search(question)

    if not chunks:

        return {
            "answer": "I could not find relevant information in the uploaded document.",
            "sources": []
        }

    context = "\n\n---\n\n".join(chunks)

    prompt = f"""
You are StudentSphere AI, an assistant that answers questions using the user's uploaded documents.

Answer the user's question using ONLY the provided document context.

If the answer is not present in the context, say that you could not find the answer in the uploaded document.

Do not invent facts.

DOCUMENT CONTEXT:
{context}

USER QUESTION:
{question}

Give a clear and concise answer.
"""

    answer = generate_answer(prompt)

    return {
        "answer": answer,
        "sources": chunks
    }