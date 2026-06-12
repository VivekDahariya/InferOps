# InferOps

<p align="center">
  <b>Reduce AI Costs Before They Happen.</b>
</p>

<p align="center">
InferOps is an AI request filtering layer that sits between users and Large Language Models (Gemini, OpenAI, Claude, Grok, etc.) and prevents irrelevant requests from reaching expensive AI APIs.
</p>

---

## Problem

As companies integrate AI assistants into websites and applications, users frequently ask questions unrelated to the business.

Examples:

- Who won IPL?
- Tell me a joke
- What is the weather today?
- Recommend a movie

These requests still consume AI tokens and increase operational costs.

As AI adoption grows, uncontrolled token usage becomes a significant business expense.

---

## Solution

InferOps acts as an intelligent gateway that filters requests before they reach expensive LLM inference.

```text
                USER

                  │
                  ▼

           ┌─────────────┐
           │  InferOps   │
           └─────────────┘

                  │
      ┌───────────┴───────────┐

      ▼                       ▼

 IRRELEVANT               RELEVANT

      │                       │

      ▼                       ▼

Static Response      Gemini / OpenAI /
                     Claude / Grok

                             │

                             ▼

                       AI Response
```

Only relevant requests reach the AI model.

---

## Features

- AI Classifier Mode (Gemini Powered)
- InferOps Engine (Local Classification)
- Cost Protection Metrics
- Real-Time Chat Interface
- Company Context Configuration
- Relevant Example Training
- Request Filtering Before Inference
- Reduced AI API Usage
- Modern SaaS Interface

---

## Why Two Modes?

### AI Classifier

Uses Gemini to determine relevance.

#### Pros

- Higher accuracy
- Better semantic understanding
- Handles ambiguous queries

#### Cons

- Consumes AI tokens

---

### InferOps Engine

Uses local relevance detection.

Current implementation:

- TF-IDF
- Keyword Matching
- Weighted Similarity Scoring

#### Pros

- Near-zero classification cost
- Fast
- No additional AI call

#### Cons

- Lower semantic understanding compared to LLMs

---

## Architecture

```text
┌─────────────┐
│   React UI  │
└──────┬──────┘
       │
       ▼

┌─────────────┐
│  InferOps   │
│ Classifier  │
└──────┬──────┘
       │

 ┌─────┴─────┐

 ▼           ▼

Blocked   Relevant

 │           │

 ▼           ▼

Static     Gemini
Reply      2.5 Flash

             │

             ▼

        AI Response
```

---

## Tech Stack

| Layer | Technology |
|---------|---------|
| Frontend | React |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Backend | Node.js |
| API Server | Express |
| NLP | Natural |
| Keyword Processing | Compromise |
| AI Model | Gemini 2.5 Flash |
| Deployment (Frontend) | Vercel |
| Deployment (Backend) | Render |

---

## How It Works

### Step 1

Company provides:

- Company Name
- Description
- Relevant Examples

### Step 2

InferOps creates a relevance context.

### Step 3

User sends a message.

### Step 4

InferOps evaluates relevance.

### Step 5

Decision:

```text
Relevant?
     │
 ┌───┴───┐

 Yes     No

  │       │

  ▼       ▼

 Gemini   Static Response
```

### Step 6

Cost savings metrics are updated.

---

## Example

### User Query

```text
Who won IPL?
```

Result:

```text
Blocked
```

---

### User Query

```text
Track my order
```

Result:

```text
Forwarded to Gemini
```

---

## Real-World Use Cases

InferOps can be integrated into:

- Customer Support Bots
- E-commerce Assistants
- Banking Chat Systems
- Healthcare Information Portals
- SaaS Help Centers
- Enterprise Internal AI Tools
- Educational AI Platforms

---

## Screenshots

### Landing Page

![Landing](screenshots/landing.png)

---

### Setup Page

![Setup](screenshots/setup.png)

---

### Chat Interface

![Chat](screenshots/chat.png)

---

## Current Implementation

### Implemented

- Gemini Relevance Classification
- Local InferOps Engine
- TF-IDF Similarity
- Keyword Matching
- Cost Savings Metrics
- React Frontend
- Express Backend
- Modern Chat Interface

### In Progress

- Enhanced Similarity Scoring
- Better Intent Detection

---

## Future Roadmap

### V2

- Analytics Dashboard
- Multi-Company Workspaces
- Admin Controls

### V3

- Local Embedding-Based Classification
- Semantic Similarity Search
- Vector Representations

### V4

- Multi-Model Routing
- OpenAI Support
- Claude Support
- Grok Support

### V5

- Full AI Optimization Platform
- Token Analytics
- Cost Forecasting
- Enterprise Gateway

---

## How Companies Can Integrate InferOps

```text
User
 │
 ▼

Company Chat Widget
 │
 ▼

InferOps API
 │
 ▼

OpenAI / Gemini / Claude / Grok
```

InferOps can act as a middleware layer without requiring companies to change their existing LLM provider.

---

## Why I Built InferOps

As AI adoption grows, organizations are spending increasing amounts on LLM inference.

Many requests reaching AI systems are unrelated to the company's actual services.

InferOps was built to explore whether intelligent filtering can reduce unnecessary AI spending before expensive model inference occurs.

The goal is simple:

**Reduce AI Costs Before They Happen.**

---

## License

MIT License