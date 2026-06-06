from fastapi import FastAPI, UploadFile, File, Form
import shutil
import os
import json

from app.services.extraction_service import process_extraction

app = FastAPI()

UPLOAD_DIR = "backend/uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.post("/extract/")
async def extract_pdf(
    file: UploadFile = File(...),
    rules: str = Form(...)
):
    filepath = os.path.join(UPLOAD_DIR, file.filename)

    with open(filepath, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    rules_dict = json.loads(rules)

    result = process_extraction(filepath, rules_dict)

    return result