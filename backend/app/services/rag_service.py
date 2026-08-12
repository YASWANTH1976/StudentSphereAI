import chromadb

from app.services.pdf_service import extract_text
from app.services.chunk_service import create_chunks
from app.services.embedding_service import create_embeddings


client = chromadb.PersistentClient(
    path="chroma_db"
)

collection = client.get_or_create_collection(
    name="student_documents"
)


def index_document():

    text = extract_text()

    if not text:
        return 0

    chunks = create_chunks(text)

    embeddings = create_embeddings(chunks)

    collection.upsert(
        ids=[f"chunk_{i}" for i in range(len(chunks))],
        documents=chunks,
        embeddings=embeddings
    )

    return len(chunks)


def retrieve(query, top_k=5):

    query_embedding = create_embeddings([query])[0]

    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=top_k
    )

    return results["documents"][0] if results["documents"] else []