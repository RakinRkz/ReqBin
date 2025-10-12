# **App Name**: RequestBin

## Core Features:

- JSON Ingestion API: Expose a POST API endpoint to receive JSON data.
- Rate Limiting: Implement rate limiting to handle a maximum of 10 requests per second.
- Data Persistence (Temporary): Temporarily store the received JSON data in memory for 10 minutes.
- Automatic Clearing: Automatically clear requests older than 10 minutes.
- Dashboard UI: Display a dashboard listing all received POST requests.
- JSON Viewer: Allow users to click on a request to view its JSON payload in a formatted and readable manner.

## Style Guidelines:

- Primary color: Deep indigo (#3F51B5) for a professional and clean feel.
- Background color: Light gray (#F5F5F5) to provide a neutral backdrop.
- Accent color: Teal (#009688) to highlight interactive elements.
- Body and headline font: 'Inter' (sans-serif) for a modern, machined look. Suitable for the UI's needs of clarity.
- Code font: 'Source Code Pro' for displaying JSON payloads.
- Use simple, outline-style icons to represent different request types or actions.
- Employ a clean, grid-based layout for the dashboard to display requests efficiently.