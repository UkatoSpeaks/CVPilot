from pydantic import BaseModel
from typing import List

class AnalysisResponse(BaseModel):
    ats_score:int
    missing_skills:List[str]
    missing_keywords:List[str]
    job_matches:List[str]
    resume_improvements:List[str]
    learning_roadmap:List[str]