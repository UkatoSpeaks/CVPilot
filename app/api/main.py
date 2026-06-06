from fastapi import FastAPI, UploadFile, File, HTTPException
import shutil
import os
import uuid
from fastapi import HTTPException
import json

from app.services.resume_service import (
    analyze_resume_pipeline
)

app = FastAPI(
    title="Resume Assistant AI",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "Resume Assistant AI API Running"
    }


@app.post("/upload-resume")
async def upload_resume(
    file: UploadFile = File(...)
):

    os.makedirs("uploads", exist_ok=True)

    file_id = str(uuid.uuid4())

    file_path = f"uploads/{file_id}.pdf"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(
            file.file,
            buffer
        )

    return {
        "message": "Resume uploaded successfully",
        "file_id": file_id,
        "filename": file.filename
    }


@app.post("/analyze-resume/{file_id}")
async def analyze_resume(
    file_id: str
):

    pdf_path = f"uploads/{file_id}.pdf"

    if not os.path.exists(pdf_path):
        raise HTTPException(
            status_code=404,
            detail="Resume file not found"
        )

    try:
        result = analyze_resume_pipeline(
            pdf_path
        )

        return result

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


@app.get("/analysis/{analysis_id}")
async def get_analysis(
    analysis_id: str
):

    file_path = (
        f"data/analyses/{analysis_id}.json"
    )

    if not os.path.exists(file_path):
        raise HTTPException(
            status_code=404,
            detail="Analysis not found"
        )

    with open(
        file_path,
        "r",
        encoding="utf-8"
    ) as file:

        analysis = json.load(file)

    return analysis