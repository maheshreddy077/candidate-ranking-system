Run with npm install && npm run dev 

# Candidate Filtering & Ranking System

A web-based application built using **Next.js and React** that filters and ranks job candidates based on a given Job Description and recruiter-defined criteria.  
The system demonstrates end-to-end candidate evaluation with explainable scoring.

---

## 📌 About the Project

This project allows recruiters to:
- Paste a Job Description
- Apply filtering rules
- Automatically rank candidates based on skills and experience

It follows a clean separation of concerns:
- **Frontend** handles user input and result display
- **Backend API** handles parsing, filtering, scoring, and ranking logic

---

## 🚀 Key Features

### 1. Job Description Parsing
- Extracts:
  - Required skills
  - Preferred skills
  - Minimum experience

### 2. Candidate Data Handling
- Uses a mock **JSON dataset** containing:
  - Skills
  - Years of experience
  - Location
  - Salary expectation (optional)
  - Resume text

### 3. Filtering Logic
- Hard filters candidates based on:
  - Minimum experience
  - Location
  - Salary budget (if provided)

### 4. Scoring & Ranking
- Weighted scoring based on:
  - Required skill match (higher weight)
  - Preferred skill match
  - Experience match
- Final score normalized between **0 and 1**
- Candidates ranked in descending order

### 5. Explainable Results
- Displays:
  - Match score
  - Matched skills
  - Missing skills
  - Experience fit status

---

## 🛠 Tech Stack

- **Frontend:** React
- **Backend:** Next.js (API Routes)
- **Language:** TypeScript
- **Data Source:** JSON (mock candidate data)

---

## 📂 Project Structure

candidate-ranking-system/
├── app/
│ ├── page.tsx
│ └── api/
│ └── rank-candidates/
│ └── route.ts
├── data/
│ └── candidates.json
├── lib/
│ └── utils/
│ ├── jdParser.ts
│ ├── candidateFilter.ts
│ └── candidateScorer.ts
├── types/
│ └── candidate.ts
├── styles/
│ └── globals.css
├── package.json
└── README.md

yaml
Copy code

---

## ▶️ How to Run the Project Locally

### 1️⃣ Clone the repository
```bash
git clone https://github.com/maheshreddy077/candidate-ranking-system.git
cd candidate-ranking-system
2️⃣ Install dependencies
bash
Copy code
npm install
3️⃣ Start the development server
bash
Copy code
npm run dev
4️⃣ Open in browser
arduino
Copy code
http://localhost:3000

🧪 Sample Job Description (for testing)
sql
Copy code
We are hiring a Full Stack Developer with 3+ years of experience.

Required Skills:
JavaScript
React
Node.js
TypeScript

Preferred Skills:
MongoDB
AWS
Docker

