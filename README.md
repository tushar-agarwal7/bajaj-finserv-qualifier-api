# Bajaj Finserv/Chitkara University API Assignment

This project implements a robust, production-ready REST API using Node.js, Express, and TypeScript. 
## 🚀 Features

- **Strict API Structure**: Adheres to the required JSON response format.
- **Robust Validation**: Uses Zod for strict input validation.
- **Security**: Implemented using Helmet and CORS.
- **AI Integration**: Google Gemini AI for question answering.
- **Modular Architecture**: Clean separation of concerns (Controllers, Services, Utils).
- **Testing**: Integration tests using Jest and Supertest.

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Validation**: Zod
- **AI SDK**: @google/generative-ai

## 📂 Project Structure

```
src/
├── controllers/    # Request handlers
├── services/       # Business logic & External APIs (AI)
├── utils/          # Math utility functions (Fibonacci, Prime, etc.)
├── schemas/        # Zod validation schemas
├── middleware/     # Error handling & Validation middleware
├── routes/         # API Route definitions
├── config/         # Environment configuration
├── app.ts          # App setup
└── server.ts       # Server entry point
```

## 🔧 Setup & Installation

1.  **Clone the repository**:
    ```bash
    git clone git@github.com:tushar-agarwal7/bajaj-finserv-qualifier-api.git
    cd bajaj-finserv-qualifier-api
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment**:
    - Copy `.env.example` to `.env`:
      ```bash
      cp .env.example .env
      ```
    - Update `.env` with your details:
      - `GEMINI_API_KEY`: Get this from [Google AI Studio](https://aistudio.google.com).
      - `EMAIL`: Your strict Chitkara Email.

4.  **Run Locally**:
    ```bash
    npm run dev
    ```
    The server will start on `http://localhost:3000`.

5.  **Run Tests**:
    ```bash
    npm test
    ```

## 📡 API Endpoints

### POST `/bfhl`

Accepts JSON with **exactly one** of the following keys:
- `fibonacci`: Integer (Returns first N fibonacci numbers)
- `prime`: Array of Integers (Returns only primes)
- `lcm`: Array of Integers (Returns LCM)
- `hcf`: Array of Integers (Returns HCF)
- `AI`: String (Returns single-word AI response)

**Example Request:**
```json
{
  "fibonacci": 7
}
```

**Example Response:**
```json
{
  "is_success": true,
  "official_email": "tushar1543.be23@chitkarauniversity.edu.in",
  "data": [0, 1, 1, 2, 3, 5, 8]
}
```

### GET `/health`

Returns API health status.

**Response:**
```json
{
  "is_success": true,
  "official_email": "tushar1543.be23@chitkarauniversity.edu.in"
}
```

## 🌍 Deployment

### Vercel (Recommended)

1.  Push code to GitHub.
2.  Import project in Vercel.
3.  Set **Environment Variables** (`GEMINI_API_KEY`, `EMAIL`) in Vercel dashboard.
4.  Vercel automatically detects `package.json` and deploys.
5.  If it asks for build command, use `npm run build`.
6.  If it asks for output directory, use `dist`.

### Render / Railway

1.  Connect GitHub repo.
2.  Set Build Command: `npm install && npm run build`
3.  Set Start Command: `npm start`
4.  Add Environment Variables.

---
**Good Luck!**
