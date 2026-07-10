/**
 * profileService.js
 * Same swap pattern as the other services — static now, API later.
 */

import { apiClient, DATA_SOURCE } from "./apiClient";
import { profile as staticProfile, skills as staticSkills } from "../data/profile";

const SIMULATED_LATENCY_MS = 150;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** @returns {Promise<Object>} */
export async function getProfile() {
  if (DATA_SOURCE === "api") {
    const response = await apiClient.get("/profile");
    console.log("profileService.getProfile() response:", response.data);
    return mapProfileDTO(response.data);
  }
  await delay(SIMULATED_LATENCY_MS);
  return staticProfile;
}

/** @returns {Promise<Object>} */
export async function getSkills() {
  if (DATA_SOURCE === "api") {
    const response= await apiClient.get("/skills");
    return mapSkillsDTO(response.data);
  }
  await delay(SIMULATED_LATENCY_MS);
  return staticSkills;
}



function mapProfileDTO(dto) {
  return {
    id: dto.id,
    name: dto.name,
    role: dto.role,
    tagline: dto.tagline,
    location: dto.location,
    status: dto.status,
    email: dto.email,
    links: dto.links,
    bio: dto.bio,
    highlights: dto.highlights,

    // future-safe fields:
    image: dto.image ?? null,
    skills: dto.skills ?? [],
  };
}

function mapSkillsDTO(skills = []) {
  return skills;
}
