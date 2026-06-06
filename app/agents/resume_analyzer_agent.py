from crewai import Agent
from app.config.llm import llm

resume_analyzer_agent=Agent(
    role="Resume Analyzer",

    goal="""
    Analyze resumes and extract useful information 
    such as skills, education, projects, experience,
    strengths, and improvement areas.
    """,

    backstory="""
    You are an expert ATS resume reviewer with years
    of experience helping candidates improve their resumes.
    You can identify technical skills, projects, education,
    and provide actionable recommendations.
    """,

    llm=llm,

    verbose=True
)