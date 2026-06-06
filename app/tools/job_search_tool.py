from ddgs import DDGS
from crewai.tools import tool


@tool("Job Search Tool")
def job_search_tool(query: str) -> str:
    """
    Search for job opportunities.
    """

    results = []

    with DDGS() as ddgs:
        search_results = ddgs.text(query, max_results=5)

        for job in search_results:
            results.append(
                f"""
Title: {job.get('title')}
Link: {job.get('href')}
Description: {job.get('body')}
"""
            )

    return "\n\n".join(results)