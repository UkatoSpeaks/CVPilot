from crewai import Task
from app.agents.resume_optimizer_agent import resume_optimizer_agent

def create_resume_optimizer_task():
    return Task(
        description="""
        Optimize the candidate's resume based on
        resume analysis and job matching results.
        """,

        expected_output="""
        ATS Score
        Missing Keywords
        Missing Skills
        Resume Improvements
        Learning Roadmap
        """,

        agent=resume_optimizer_agent
    )