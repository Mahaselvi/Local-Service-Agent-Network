import { registerActions as registerSiteActions } from "../site-actions.js";

// Shares the read-only registry lookup with other agent sites, such as the customer site.
export function registerActions(actions) {
  registerSiteActions({
    register(action) {
      actions.register({ ...action, availability: "bridge", callerOrigins: ["*"] });
    }
  });
}
