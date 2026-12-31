
import { ChatFollow } from "./chat-follow.js";

export class AssistantMount {
  static GREETING =
    "Welcome to Trust Board. I can help you check a registered worker's verification status, customer rating and completed jobs.";

  static async start() {
    const status = document.querySelector("#assistant-status");
    const siteBase = new URL("./", import.meta.url).href;

    try {
      const { boot } = await import("./runtime/index.js");

      const booted = await boot("#agent-app", {
        originUrl: siteBase,
        sandboxWorkerUrl: new URL(
          "runtime/sandbox-worker.js",
          siteBase
        ).href
      });

      AssistantMount.engine = booted.engine;

      ChatFollow.start(document.querySelector("#agent-app"));

      const needsKey =
        !booted.engine.mockLLM &&
        !booted.engine.publisherFundedLLM &&
        (!booted.engine.byokKey ||
          booted.engine.byokKey === "demo");

      if (status) {
        status.textContent = needsKey
          ? "Assistant needs an AI provider key. Add it in AI model settings."
          : "Trust Board assistant connected.";
      }

      if (!needsKey) {
        AssistantMount.greet();
      }

      return booted.engine;

    } catch (error) {
      if (status) {
        status.textContent =
          "Assistant could not load. Please check the configuration.";
      }

      console.error("Trust Board assistant startup failed:", error);
      return null;
    }
  }

  static greet() {
    const first = document.querySelector("#ns-msgs .ns-msg.bot");

    if (first) {
      first.textContent = AssistantMount.GREETING;
    }
  }
}

if (typeof window !== "undefined") {
  await AssistantMount.start();
}