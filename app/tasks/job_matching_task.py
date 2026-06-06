from crewai import Task
from app.agents.job_matcher_agent import job_matcher_agent

def create_job_matching_task(
        resume_analysis,
        job_results
):
    return Task(
        description=f"""
        Resume Analysis:

        {resume_analysis}

        Job Opportunities:
        {job_results}

        Compare the resume with every job.

        For each job provide:
        1. Match Score (%)
        2. Matching Skills
        3. Missing Skills
        4. Recommendation
        5. Best Job Ranking
        """,

        expected_output="""
        A ranked list of jobs with detailed
        match scores and recommendations.
        """,

        agent=job_matcher_agent
    )