from crewai import Task
from app.agents.resume_analyzer_agent import resume_analyzer_agent

def create_resume_analysis_task(resume_text):
    return Task(
        description=f"""
        Analyze the following resume:
        {resume_text}

        Extract:
        1. Technical Skills
        2. Education
        3. Projects
        4. Work Experience
        5. Strengths
        6. Missing Skills
        7. ATS Improvements Suggestions
        """,

        expected_output="""
        A detailed resume analysis report.
        """,

        agent=resume_analyzer_agent
    )
    