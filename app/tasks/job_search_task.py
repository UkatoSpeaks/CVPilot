from crewai import Task
from app.agents.job_search_agent import job_search_agent


def create_job_search_task(resume_analysis):
    return Task(
        description=f"""
        Based on the following resume analysis:

        {resume_analysis}

        Search for:
        - Full Stack Developer jobs
        - React Developer jobs
        - Next.js Developer jobs
        - Software Engineer jobs

        Prefer:
        - Remote jobs
        - India jobs
        - Internship opportunities
        """,

        expected_output="""
        A list of relevant job opportunities
        including title, description and links.
        """,

        agent=job_search_agent
    )