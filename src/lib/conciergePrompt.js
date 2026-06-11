/* Stratos Concierge — client-side copy (greeting + suggestion chips only).
   The system prompt lives in server/conciergePrompt.js and is applied
   server-side, so it never ships in the public JS bundle. */

export const GREETING =
  "Hi — I'm the Stratos concierge. I can explain how a custom AI agent could fit your workflow, walk you through what we've built, or get you booked for a free demo. What are you working on?";

export const SUGGESTIONS = [
  'How would an agent fit my workflow?',
  'Show me the content agent',
  'What does it cost?',
  'Book a demo',
];
