from flask import Flask, render_template, request, jsonify
from config import GEMINI_API_KEY
import google.generativeai as genai

# Configure Gemini API
genai.configure(api_key=GEMINI_API_KEY)

# Load Gemini Model
model = genai.GenerativeModel("gemini-2.5-flash")

# Create Flask App
app = Flask(__name__)

# Home Page
@app.route("/")
def home():
    return render_template("index.html")
@app.route("/analyze", methods=["POST"])
def analyze():

    news = request.form.get("news")

    if not news:
        return jsonify({
            "status": "error",
            "message": "Please enter some news."
        })

    prompt = f"""
You are an expert Fake News Detection AI.

Analyze the following news.

News:
{news}

Return:
1. Verdict (REAL or FAKE)
2. Confidence (0-100%)
3. Short Reason (2-3 lines)
"""

    response = model.generate_content(prompt)

    return jsonify({
        "status": "success",
        "result": response.text
    })


# Run Server
if __name__ == "__main__":
    app.run(debug=True)