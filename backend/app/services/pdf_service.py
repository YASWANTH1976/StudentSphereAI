import os

try:
    import fitz  # pyright: ignore[reportMissingImports]
except ImportError:
    fitz = None

last_uploaded_file = ""


def _get_fitz():
    if fitz is None:
        raise RuntimeError("PyMuPDF is required to process PDF files. Install the 'pymupdf' package.")
    return fitz


def save_pdf(file, data):

    global last_uploaded_file

    os.makedirs("uploads", exist_ok=True)

    path = f"uploads/{file.filename}"

    with open(path, "wb") as f:
        f.write(data)

    last_uploaded_file = path

    return path


def extract_text():

    global last_uploaded_file

    if last_uploaded_file == "":
        return ""

    doc = fitz.open(last_uploaded_file)

    text = ""

    for page in doc:
        text += page.get_text()

    doc.close()

    return text