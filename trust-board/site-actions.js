const WORKERS = [
  {
    worker_id: "quickfix-001",
    name: "QuickFix Appliances",
    website: "http://127.0.0.1:8082",
    registered: true,
    claimed_rating: 4.8,
    claimed_jobs_done: 125,
    verified: false,
    status: "demo_pending_verification"
  },
  {
    worker_id: "worker-002",
    name: "Ravi Home Services",
    website: "http://localhost:8080",
    registered: true,
    claimed_rating: 4.6,
    claimed_jobs_done: 98,
    verified: false,
    status: "demo_pending_verification"
  }
];

class SiteActions {
  static registerActions(actions) {
    actions.register({
      name: "check_worker",
      description: "Look up a worker in the Trust Board demo registry using their website URL. Known URLs: QuickFix Appliances is http://127.0.0.1:8082 and Ravi Home Services is http://localhost:8080. Use these when the visitor gives a name. Clearly distinguish registered information from independent verification.",
      effect: "read",
      inputSchema: {
        type: "object",
        required: ["worker_url"],
        properties: {
          worker_url: {
            type: "string",
            description: "The worker website URL to look up."
          }
        },
        additionalProperties: false
      },
      execute: ({ worker_url }) => {
        const normalizedUrl = worker_url.trim().replace(/\/+$/, "");

        const worker = WORKERS.find(
          item => normalizedUrl === item.website || normalizedUrl.startsWith(item.website + "/")
        );

        if (!worker) {
          return {
            found: false,
            message: "This worker is not registered in the demo registry."
          };
        }

        return {
          found: true,
          ...worker,
          rating: worker.claimed_rating,
          jobs_done: worker.claimed_jobs_done,
          note: "Demo registry data only. Rating and job count are sample claims, not independently verified."
        };
      }
    });
  }
}

export const registerActions = SiteActions.registerActions;