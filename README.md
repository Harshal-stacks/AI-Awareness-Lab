AI Awareness Lab — Case Study 177
An interactive, browser-based learning prototype for a 45-minute AI awareness workshop for first-year students and university staff. Developed as a college-assigned case study for AI Tools & Prompt Engineering at ITM Skills University, B.Tech CSE (2026–30).

The project explains how text-generation AI works at a beginner-friendly level and encourages practical habits for accuracy, privacy, academic honesty, and responsible use.
Features
- Student / staff topic selector: Reorders workshop topics by audience priority.
- Prompt lab: Compares vague and structured prompts using pre-written sample outputs.
- Token splitter: Breaks entered text into simplified teaching tokens and displays a count.
- Next-word prediction demo: Shows illustrative probability bars and a weighted sample selection.
- Spot the hallucination: Interactive activities based on the Eiffel Tower and Chandrayaan-3.
- Myth or fact quiz: Five questions with instant feedback and a target score of 4/5.
- Take-home sheet: Shows audience-specific responsible-use habits and can be copied.
- Animated neural-network banner: Canvas animation illustrates a simplified prediction process.
- Responsive and reduced-motion support: The layout adapts to smaller screens and respects reduced-motion preferences.
Technology Stack
- HTML5 for page structure
- CSS3 for layout, responsive styling, colours, and animation
- Vanilla JavaScript for interactions, demo logic, quiz scoring, and Canvas animation
- Google Fonts for typography (requires an internet connection for the external fonts)
No backend or live AI API is used. The prototype runs locally in a web browser. Prompt outputs and prediction probabilities are pre-written or illustrative so the demonstrations remain predictable and do not send user input to an AI service.
Project Structure
Use the following filenames in the repository:
ai-awareness-lab/
├── index.html
├── style.css
├── script.js
└── README.md
Rename the uploaded source files to index.html, style.css, and script.js when adding them to the repository. In index.html, use the relative stylesheet path href="style.css" and the script path src="script.js" so the files work from the project folder or a static host.
Run Locally

There are no Python packages or Node.js packages to install.
1. Place index.html, style.css, and script.js in the same folder.
2. Open a terminal in that folder.
3. Start a simple local web server:
python3 -m http.server 8000

You can also open index.html directly in a browser. Using a local server is recommended for consistent browser behaviour.
45-Minute Workshop Plan
   
Time	Activity	Purpose
00–10 min	Introduction and common AI myths	Establish basic understanding
10–35 min	Hands-on demonstrations	Explore tokens, prediction, context, prompts, and hallucinations
35–42 min	Five-question Myth or Fact quiz	Check immediate understanding (target: 4/5)
42–45 min	Take-home sheet and habit pledge	Reinforce responsible-use habits

A proposed three-question follow-up one week later checks whether participants retain the key ideas and habits.
Responsible-Use Principles
- Verify important claims using trusted sources.
- Protect personal, sensitive, and confidential information.
- Follow university rules and disclose AI use when required.
- Use AI as support, not as a replacement for independent thinking.
- Review outputs for errors, bias, and unfair assumptions.
  
Prototype Limitations
- The prompt lab displays fixed sample outputs; it does not call a live AI model.
- The token splitter is a simplified teaching illustration, not a real model tokenizer.
- Prediction percentages are illustrative values, not measurements from an AI model.
- The two hallucination activities and five quiz questions are fixed examples.
- The one-week follow-up is part of the workshop evaluation plan; it is not an automated feature in the webpage.
- 
Academic Context
Case Study: No. 177 — AI Awareness Workshop: Planning a Session for Students and Staff
Subject: AI Tools & Prompt Engineering
Programme: B.Tech CSE, 2026–30
Institution: ITM Skills University
Prepared by: Harshal Gajare
