/**
 * publicationsService.js
 *
 * This is the ONLY place the rest of the app should import
 * publication data from. Today it returns the static array;
 * later, switch DATA_SOURCE to 'api' (see apiClient.js) and
 * the same function signature will hit the real backend
 * instead — no component needs to change.
 */

import { apiClient, DATA_SOURCE } from "./apiClient";
import { publications as staticPublications } from "../data/publications";

// Simulated network delay so loading states are visible/testable
// even while running on static data. Set to 0 to disable.
const SIMULATED_LATENCY_MS = 250;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Fetch all publications.
 * @returns {Promise<Array>}
 */
export async function getPublications() {
  if (DATA_SOURCE === "api") {
    const response = await  apiClient.get("/publications");
    return response.data
  }
  await delay(SIMULATED_LATENCY_MS);
  return staticPublications;
}

/**
 * Fetch a single publication by id.
 * @param {string} id
 * @returns {Promise<Object|undefined>}
 */
export async function getPublicationById(id) {
  if (DATA_SOURCE === "api") {
    const response = await apiClient.get(`/publications/${id}`);
    return response.data
  }
  await delay(SIMULATED_LATENCY_MS);
  return staticPublications.find((pub) => pub.id === id);
}
