from crewai import Agent
from app.config.llm import llm
from app.tools.job_search_tool import job_search_tool


job_search_agent = Agent(
    role="Job Search Specialist",

    goal="""
    Find the most relevant jobs based on a candidate's
    skills, experience, and projects.
    """,

    backstory="""
    You are an expert recruiter and job market analyst.
    You specialize in finding highly relevant job opportunities
    for software engineers.
    """,

    tools=[job_search_tool],

    llm=llm,

    verbose=True
)