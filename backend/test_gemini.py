from app.services.llm_service import generate_answer


answer = generate_answer(
    "Explain Retrieval-Augmented Generation in exactly two sentences."
)

print(answer)