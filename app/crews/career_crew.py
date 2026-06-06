from crewai import Crew

from app.agents.resume_analyzer_agent import resume_analyzer_agent
from app.agents.job_search_agent import job_search_agent
from app.agents.job_matcher_agent import job_matcher_agent

def create_career_crew(task):
    return Crew(
        agents=[
            resume_analyzer_agent,
            job_search_agent,
            job_matcher_agent
        ],
        tasks=task,

        verbose=True
    )