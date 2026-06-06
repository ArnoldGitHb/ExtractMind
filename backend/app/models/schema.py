from pydantic import BaseModel
from typing import Dict

class ExtractionRules(BaseModel):
    rules: Dict