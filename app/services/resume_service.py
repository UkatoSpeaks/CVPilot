from app.tools.pdf_reader import extract_resume_text
import json
import uuid
import os


from app.tasks.resume_analysis_task import (
    create_resume_analysis_task
)

from app.tasks.job_search_task import (
    create_job_search_task
)

from app.tasks.job_matching_task import (
    create_job_matching_task
)

from app.tasks.resume_optimizer_task import (
    create_resume_optimizer_task
)

from app.crews.career_crew import (
    create_career_crew
)


def analyze_resume_pipeline(pdf_path: str):

    # Extract text
    resume_text = extract_resume_text(pdf_path)

    # Create tasks
    resume_task = create_resume_analysis_task(
        resume_text
    )

    job_search_task = create_job_search_task(
        resume_text
    )

    job_matching_task = create_job_matching_task(
        resume_text,
        "Find the best matching jobs based on the resume"
    )

    resume_optimizer_task = (
        create_resume_optimizer_task()
    )

    # Create crew
    crew = create_career_crew([
        resume_task,
        job_search_task,
        job_matching_task,
        resume_optimizer_task
    ])

    # Run crew
    result = crew.kickoff()

    os.makedirs(
    "data/analyses",
    exist_ok=True
)

    analysis_id = str(uuid.uuid4())

    analysis_data = {
    "analysis_id": analysis_id,
    "result": str(result)
}

    with open(
    f"data/analyses/{analysis_id}.json",
    "w",
    encoding="utf-8"
) as file:
      json.dump(
        analysis_data,
        file,
        indent=4
    )

    return analysis_data