import pdfplumber
from pathlib import Path


def extract_resume_text(file_path: str) -> str:
    """
    Extract text from a PDF resume.

    Args:
        file_path (str): Path to the PDF file.

    Returns:
        str: Extracted text from the PDF.
    """

    pdf_path = Path(file_path)

    if not pdf_path.exists():
        raise FileNotFoundError(f"File not found: {file_path}")

    extracted_text = []

    try:
        with pdfplumber.open(pdf_path) as pdf:
            for page in pdf.pages:
                page_text = page.extract_text()

                if page_text:
                    extracted_text.append(page_text)

        return "\n".join(extracted_text)

    except Exception as e:
        raise Exception(f"Error reading PDF: {str(e)}")