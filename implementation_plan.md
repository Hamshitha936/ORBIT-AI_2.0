# Implementation Plan: Wiring up Multi-Agent Orchestrator

## 1. Field Name Fix in Agents
**Findings:**
I checked all 5 agents (`scenario_generator`, `risk_fragility`, `whatif_simulator`, `roadmap_planner`, `rerouting`). Here is how they extract data vs the `schemas.py` definitions:
- `profile.get('skills')` -> Matches `schemas.py` (`skills`)
- `profile.get('cgpa')` -> Matches `schemas.py` (`cgpa`)
- `profile.get('interests')` -> Mismatch! `schemas.py` uses `area_of_interest`.
- `profile.get('yearsToGraduation')` -> Mismatch! `schemas.py` uses `passing_out_year` (which is an absolute year, not a delta like "2").

**Proposed Changes:**
- **Update all 5 agent files** (`Backend/agents/*.py`) to read `area_of_interest` instead of `interests`.
- **Handle `passing_out_year`**: The agents currently expect `yearsToGraduation` as an integer/string (e.g., `"2"`). I will modify the agents to calculate `years_available` dynamically from `passing_out_year` (e.g., `passing_out_year - current_year`), falling back to 2 if missing.
- **Update `orbit_routes.py` Schema**: Update `StudentProfile` in `orbit_routes.py` to match `UserProfileResponse` from `schemas.py` (use `area_of_interest` and `passing_out_year`).

## 2. Wire Up `AIChatPage.jsx` / `AgentConversation.jsx`
**Findings on Streaming:** 
The backend endpoint (`/api/orbit/analyze`) **does NOT support streaming**. It runs the full orchestrator synchronously and returns one massive JSON blob containing the scenarios, risk analysis, roadmap, etc.
The "live agent conversation" you see in the UI is 100% mocked animation timing.

**Proposed Changes:**
- Keep the `AgentConversation.jsx` animation for visual feedback, but untether it from hardcoded text. 
- Trigger `orbitApi.analyzeCareer(userProfile)` when the page mounts.
- While the API call is in flight, the UI will display generic "thinking" states for each agent (e.g., "Orchestrator analyzing profile...", "Scenario Generator running...").
- When the API resolves, we will map the real `reasoning_trace` from the backend to the chat bubbles, and then transition to the Result page.
- We will pass the full backend result to `AICareerResultPage` via React Router's `navigate('/ai-result', { state: { analysisResult: data } })`.
- Add an error state banner with a "Try Again" button if the API fails.

## 3. Wire Up `AICareerResultPage.jsx`
**Findings on Data Mapping:**
The mock UI expects specific shapes that mostly align with the backend, but require some mapping.
- **`selectedScenario`**: Backend returns `result.selected_scenario`.
- **`roadmap`**: Backend returns `result.roadmap`. The mock expects `step.milestone`, `step.duration_weeks`, `step.actions`. The backend `mock_data.py` (which the LLM might fallback to) returns very similar structures. I will map them dynamically.
- **`riskAnalysis`**: Backend returns `result.risk_analysis`. The mock expects `summary` and `recommendations`. The backend provides `summary` and `mitigation_strategies`. I will map `mitigation_strategies` to `recommendations`.
- **`scenarios`**: Backend returns `result.scenarios`.
- **`mockSimulations` (What-If)**: The backend returns `result.simulations.simulation_results` which contains the outcomes for `skill_delay`, `market_shift`, and `academic_setback`. I will map these dynamically to the UI toggles.

**Proposed Changes:**
- Remove `mockAnalysisResult` and `mockSimulations`.
- Read the real data from `location.state.analysisResult`.
- If state is empty (user refreshed the page directly), show a button to "Start Analysis" that redirects back to `/ai-chat`.
- Update the JSX to render the real data structures.

## 4. Test with Different Profiles
I will write a Python test script (`test_orchestrator.py`) that simulates hitting the `/analyze` endpoint with two distinct profiles (e.g., "Machine Learning" vs "Civil Engineering") and I will output the raw differences in the response (target roles, roadmap steps, risk analysis) to prove the agent is no longer defaulting to ML Engineer.

## User Review Required
> [!IMPORTANT]
> The backend does NOT stream responses. The UI animation will just loop "thinking" states until the big JSON blob arrives. Is this acceptable, or do you want me to convert the backend to actually stream Server-Sent Events (SSE)? For this plan, I assume keeping the faux-animation while the API loads is fine to save time.
