def create_chunks(text, size=500):

    chunks = []

    start = 0

    while start < len(text):

        end = start + size

        chunks.append(text[start:end])

        start = end

    return chunks