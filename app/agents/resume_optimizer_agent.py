from crewai import Agent
from app.config.llm import llm

resume_optimizer_agent = Agent(
    role="Resume Optimization Specialist",

    goal="""
    Optimize resumes for specific jobs and improve ATS scores.
    """,

    backstory="""
    You are an expert resume consultant and ATS specialist.
    You help candidates improve resumes, identify missing skills,
    and maximize interview opportunities.
    """,

    llm=llm,

    verbose=True
)