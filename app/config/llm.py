from crewai import LLM
from dotenv import load_dotenv
import os

load_dotenv()

llm = LLM(
    model="mistral/mistral-small-2506",
    api_key=os.getenv("MISTRAL_API_KEY")
)