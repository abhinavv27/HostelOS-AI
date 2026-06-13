import os
import json
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

class GeminiService:
    def __init__(self):
        genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
        self.model = genai.GenerativeModel("gemini-2.0-flash")

    def generate(self, prompt):
        try:
            response = self.model.generate_content(prompt)
            return response.text
        except Exception as e:
            return f"Gemini API error: {str(e)}"

    def generate_structured(self, prompt, schema=None):
        try:
            config = None
            if schema:
                config = genai.types.GenerationConfig(
                    response_mime_type="application/json",
                )
            response = self.model.generate_content(prompt, generation_config=config)
            if schema:
                return json.loads(response.text)
            return response.text
        except Exception as e:
            return None
