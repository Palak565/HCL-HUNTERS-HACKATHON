Main 3 Challenges-

    1. Document Verification Time 
    2. Regular customer updates(tracking)
    3. Customer chatbot


Contribution:
Aastha - Worked on frontend/UI using React

Palak - Worked on different schemas and api workflow

Aadrash - Worked on authentication and authorisation


Project Challenge - Document Verification Time 


Problem Statement – AI-enabled document verification and submission

During customer onboarding, organizations collect application information and supporting documents from prospective customers. Reviewing these submissions manually can be time-consuming, particularly when information is incomplete, documents contain inconsistent details, or customers need clarification about missing requirements.

This can lead to repeated communication between customers and employees, delays in application processing, and additional manual workload for onboarding teams.
We propose an AI-assisted customer onboarding platform that extracts relevant information from submitted documents, compares it against customer-provided application details, identifies missing fields and potential discrepancies, and provides actionable explanations to both customers and employees.

The platform also provides an employee review dashboard where authorized reviewers can inspect AI-generated findings, request corrections, and make final onboarding decisions.
The objective is to make document review more efficient, improve the clarity of customer communication, and support more consistent onboarding workflows while keeping important decisions under human control.

## Tech Stack

* **Frontend:** React
* **Backend:** Node.js, Express.js
* **Database:** MongoDB
* **AI & Processing:** Gemini AI API

## System Architecture

The application follows a client-server architecture powered by React, Node.js/Express, MongoDB, and the Gemini AI API for automated document validation and field extraction.

### Architecture Diagram

```text
[Customer] ──► [React Frontend] ◄──► [Node.js + Express Backend] ◄──► [MongoDB]
                     │                             │
                     ▼                             ├──► [Gemini AI API]
             [Onboarding Status]                   │
                     ▲                             ▼
                     └──────── [Validation & Data Extraction]




>> Workflow Diagram

[Upload Customer Document]
           │
           ▼
[Backend Receives Document]
           │
           ▼
[Extract Document Text]
           │
           ▼
[Send Content to Gemini]
           │
           ▼
[Validate Document]
           │
           ▼
[Extract Required Fields]
           │
           ▼
    [Validation Result]
      ├── Valid ───────► [Approve / Proceed] ───────┐
      ├── Invalid ─────► [Request Correction] ──────┼──► [Save Results in MongoDB]
      └── Incomplete ──► [Request Missing Info] ────┘            │
                                                               ▼
                                                   [Display Status on Dashboard]
