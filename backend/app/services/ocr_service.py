import fitz
import io

def extract_text_from_pdf(file_bytes):
    doc = fitz.open(stream=file_bytes, filetype="pdf")
    text = ""
    for page in doc:
        text += page.get_text()
    doc.close()
    return text.strip()

def extract_text_from_image(file_bytes):
    from PIL import Image
    image = Image.open(io.BytesIO(file_bytes))
    return "Image OCR not available - please use PDF for best results"
