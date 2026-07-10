/**
 * projectsService.js
 *
 * Single source of truth for project-shaped data (production
 * deployments + open-source repos). Same swap pattern as
 * publicationsService.js — flip DATA_SOURCE in apiClient.js
 * and these functions start hitting a real backend instead.
 */

import { apiClient, DATA_SOURCE } from "./apiClient";
import { productionProjects as staticProduction } from "../data/productionProjects";
import { repositories as staticRepositories } from "../data/repositories";

const SIMULATED_LATENCY_MS = 250;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** @returns {Promise<Array>} */
export async function getProductionProjects() {
  if (DATA_SOURCE === "api") {
    var response = await  apiClient.get("/projects");
    return response.data;
  }
  await delay(SIMULATED_LATENCY_MS);
  return staticProduction;
}

/** @returns {Promise<Array>} */
export async function getRepositories() {
  if (DATA_SOURCE === "api") {
    var response = await apiClient.get("/repositories");
    return response.data;
  }
  await delay(SIMULATED_LATENCY_MS);
  return staticRepositories;
}
