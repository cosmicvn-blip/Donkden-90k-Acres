// Public URL of your Cloudflare Worker tracker (set via VITE_TRACKER_URL).
// Example: "https://donkden-90k-acres-tracker.your-subdomain.workers.dev"
export const TRACKER_ENDPOINT = (import.meta.env.VITE_TRACKER_URL || '').trim().replace(/\/+$/, '');
