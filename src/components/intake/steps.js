/**
 * Single source of truth for how a route maps onto the ReadinessCard step
 * tracker + progress values. Edit here to retune progress for the whole flow —
 * no per-page hardcoding.
 *
 * `step` matches the ReadinessCard rows: context | market | recommendations | gameplan.
 * `subStep` (recommendations only): approaches | levers.
 * `contextDots` (context routes only): how many of the 3 Context sub-dots are filled.
 * `readiness` drives the header % pill. `yourContext` / `beroeMi` drive the
 * two-segment progress bar (Beroe MI grows from /market onward).
 *
 * NOTE: the app uses a state-based router (the `screen` string in App.jsx)
 * rather than react-router, so we key on the screen name and read it from the
 * IntakeProvider instead of `useLocation`.
 */
export const ROUTE_STEP = {
  // ── Context stage ──
  intake: { step: 'context', contextDots: 1, readiness: 5, yourContext: 5, beroeMi: 0 },
  'intake-supplier': { step: 'context', contextDots: 2, readiness: 10, yourContext: 10, beroeMi: 0 },
  'intake-intent': { step: 'context', contextDots: 3, readiness: 15, yourContext: 15, beroeMi: 0 },
  'intake-documents': { step: 'context', contextDots: 3, readiness: 20, yourContext: 20, beroeMi: 0 },
  diagnostic: { step: 'context', contextDots: 3, readiness: 25, yourContext: 25, beroeMi: 0 },

  // ── Market Overview ──
  market: { step: 'market', readiness: 45, yourContext: 25, beroeMi: 20 },

  // ── Recommendations ──
  approach: { step: 'recommendations', subStep: 'approaches', readiness: 60, yourContext: 25, beroeMi: 35 },
  levers: { step: 'recommendations', subStep: 'levers', readiness: 70, yourContext: 25, beroeMi: 45 },

  // ── Game Plan & Materials ──
  'game-plan': { step: 'gameplan', readiness: 85, yourContext: 30, beroeMi: 55 },
  essentials: { step: 'gameplan', readiness: 90, yourContext: 30, beroeMi: 60 },
}

/** Fallback for any route not in the map (e.g. login/home before the flow). */
export const DEFAULT_STEP = ROUTE_STEP.intake

/**
 * Linear order of the tracker "nodes" (recommendations is represented by its
 * two sub-steps). Used to classify each node as completed / active / upcoming.
 */
export const NODE_SEQUENCE = ['context', 'market', 'approaches', 'levers', 'gameplan']

/**
 * Where a completed step/sub-step jumps to when clicked — the entry route of
 * that stage.
 */
export const NODE_ROUTE = {
  context: 'intake',
  market: 'market',
  recommendations: 'approach',
  approaches: 'approach',
  levers: 'levers',
  gameplan: 'game-plan',
}
