# Wayfinder

Wayfinder uses OpenAI web search to suggest places and trip ideas. For local testing, provide `OPENAI_API_KEY` as an environment variable and run `node server.js`. The preview is available at http://127.0.0.1:8766.

Searches use OpenAI API credits. This version does not limit the number of searches. Review OpenAI usage and billing settings before making the app public.

## Hosting

GitHub Pages cannot run the server function. A serverless host such as Vercel can run the API endpoint. Configure `OPENAI_API_KEY` as a server-side environment variable on the hosting platform. Do not commit the key or put it in browser code.
