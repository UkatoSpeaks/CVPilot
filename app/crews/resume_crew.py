from crewai import Crew
from app.agents.resume_analyzer_agent import resume_analyzer_agent

def create_resume_crew(task):
    return Crew(
        agents=[resume_analyzer_agent],
        tasks=[task],
        verbose=True
    )