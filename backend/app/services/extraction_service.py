from app.extractor.pdf_reader import extract_text_lines
from app.extractor.anchor_extractor import extract_by_anchor

def process_extraction(pdf_path, rules):
    lines = extract_text_lines(pdf_path)
    extracted_data = extract_by_anchor(lines, rules)

    return {
        "extracted": extracted_data,
        "preview_lines": lines[:20]
    }