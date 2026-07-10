/**
 * contactService.js
 * Handles the contact form submission. Falls back to a mailto
 * link in static mode; posts to a real endpoint once available.
 */

import { apiClient, DATA_SOURCE } from "./apiClient";

/**
 * @param {{name: string, email: string, subject: string, message: string}} formData
 * @returns {Promise<{success: boolean, message: string}>}
 */
export async function submitContactForm(formData) {
  if (DATA_SOURCE === "api") {
    var response = await apiClient.post("/messages/send", formData);
    return {
      success: response.status,
      message: response.data.message,
    };
  }

  // Static fallback: simulate success after a short delay.
  // Swap to 'api' once a backend (e.g. a serverless function
  // or form service like Formspree) is wired up.
  await new Promise((resolve) => setTimeout(resolve, 500));
  return {
    success: true,
    message: "Message captured locally (demo mode) — no backend connected yet.",
  };
}
