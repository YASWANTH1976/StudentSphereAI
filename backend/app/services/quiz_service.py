from app.services.search_service import search


def generate(topic):

    data = search(topic)

    if len(data) == 0:

        return []

    quiz = []

    for i in range(min(5, len(data))):

        quiz.append({

            "question": f"What is mentioned about {topic}?",

            "answer": data[i]

        })

    return quiz