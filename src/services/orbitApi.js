/**
 * ORBIT AI API Service
 * Handles all communication with the ORBIT AI multi-agent backend.
 */

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

/**
 * Run full career analysis with all agents.
 * @param {Object} profile - Student profile
 * @param {Object} preferences - Optional preferences (pace, risk_tolerance)
 * @returns {Promise<Object>} Complete career analysis
 */
export async function analyzeCareer(profile, preferences = {}, options = {}) {
    const response = await fetch(`${API_BASE}/api/orbit/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile, preferences }),
        ...options
    });

    if (!response.ok) {
        throw new Error(`Analysis failed: ${response.statusText}`);
    }

    return response.json();
}

/**
 * Generate career scenarios only (faster than full analysis).
 * @param {Object} profile - Student profile
 * @returns {Promise<Object>} Career scenarios
 */
export async function generateScenarios(profile, preferences = {}) {
    const response = await fetch(`${API_BASE}/api/orbit/scenarios`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile, preferences })
    });

    if (!response.ok) {
        throw new Error(`Scenario generation failed: ${response.statusText}`);
    }

    return response.json();
}

/**
 * Run a what-if simulation.
 * @param {Object} scenario - Career scenario to simulate
 * @param {Object} profile - Student profile
 * @param {string} simulationType - Type: skill_delay, market_shift, academic_setback
 * @returns {Promise<Object>} Simulation results
 */
export async function runSimulation(scenario, profile, simulationType) {
    const response = await fetch(`${API_BASE}/api/orbit/simulate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            scenario,
            profile,
            simulation_type: simulationType
        })
    });

    if (!response.ok) {
        throw new Error(`Simulation failed: ${response.statusText}`);
    }

    return response.json();
}

/**
 * Generate a roadmap for a specific scenario.
 * @param {Object} scenario - Selected career scenario
 * @param {Object} profile - Student profile
 * @param {Object} preferences - Optional preferences
 * @returns {Promise<Object>} Detailed roadmap
 */
export async function generateRoadmap(scenario, profile, preferences = {}) {
    const response = await fetch(`${API_BASE}/api/orbit/roadmap`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario, profile, preferences })
    });

    if (!response.ok) {
        throw new Error(`Roadmap generation failed: ${response.statusText}`);
    }

    return response.json();
}

/**
 * Check progress and get re-routing recommendations.
 * @param {Object} roadmap - Current roadmap
 * @param {Object} progress - Current progress
 * @param {Object} signals - Any alerts or issues
 * @param {Object} profile - Student profile
 * @returns {Promise<Object>} Progress analysis and reroute options
 */
export async function checkProgress(roadmap, progress, signals = {}, profile = {}) {
    const response = await fetch(`${API_BASE}/api/orbit/check-progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roadmap, progress, signals, profile })
    });

    if (!response.ok) {
        throw new Error(`Progress check failed: ${response.statusText}`);
    }

    return response.json();
}

/**
 * Get micro-actions for daily tasks.
 * @param {Object} roadmap - Current roadmap
 * @param {Object} progress - Current progress
 * @returns {Promise<Object>} List of micro-actions
 */
export async function getMicroActions(roadmap, progress) {
    const response = await fetch(`${API_BASE}/api/orbit/micro-actions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roadmap, progress })
    });

    if (!response.ok) {
        throw new Error(`Micro-actions fetch failed: ${response.statusText}`);
    }

    return response.json();
}

/**
 * List all available agents.
 * @returns {Promise<Object>} List of agents
 */
export async function listAgents() {
    const response = await fetch(`${API_BASE}/api/orbit/agents`);

    if (!response.ok) {
        throw new Error(`Agents list failed: ${response.statusText}`);
    }

    return response.json();
}

/**
 * Generate roadmap using legacy endpoint (backward compatibility).
 * @param {Object} profile - Student profile
 * @param {Object} destination - Career destination
 * @returns {Promise<Object>} Roadmap
 */
export async function generateLegacyRoadmap(profile, destination) {
    const response = await fetch(`${API_BASE}/api/generate-roadmap`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile, destination })
    });

    if (!response.ok) {
        throw new Error(`Legacy roadmap failed: ${response.statusText}`);
    }

    return response.json();
}

export default {
    analyzeCareer,
    generateScenarios,
    runSimulation,
    generateRoadmap,
    checkProgress,
    getMicroActions,
    listAgents,
    generateLegacyRoadmap
};
