from app.tools.pdf_reader import extract_resume_text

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


def main():

    print("\n========== STEP 1: Reading Resume ==========\n")

    resume_text = extract_resume_text(
        "uploads/Anurag_Resume.pdf"
    )

    print("Resume Loaded Successfully\n")

    print("\n========== STEP 2: Creating Tasks ==========\n")

    # Resume Analysis
    resume_task = create_resume_analysis_task(
        resume_text
    )

    # Job Search
    job_search_task = create_job_search_task(
        resume_text
    )

    # Job Matching
    job_matching_task = create_job_matching_task(
        resume_text,
        "Find the best matching jobs based on the resume."
    )

    # Resume Optimization
    resume_optimizer_task = create_resume_optimizer_task()

    print("Tasks Created Successfully\n")

    print("\n========== STEP 3: Creating Crew ==========\n")

    crew = create_career_crew(
        [
            resume_task,
            job_search_task,
            job_matching_task,
            resume_optimizer_task
        ]
    )

    print("Crew Created Successfully\n")

    print("\n========== STEP 4: Running Crew ==========\n")

    result = crew.kickoff()

    print("\n========== FINAL RESULT ==========\n")

    print(result)


if __name__ == "__main__":
    main()