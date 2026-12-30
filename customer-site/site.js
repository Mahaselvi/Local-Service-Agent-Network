// Starts the assistant. B2 can redesign the page around #agent-app.
const status = document.querySelector("#assistant-status");
const base = new URL("./", import.meta.url).href;
try {
  const { boot } = await import("./runtime/index.js");
  await boot("#agent-app", {
    originUrl: base,
    sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", base).href,
  });
  status.textContent = "Add your AI key in AI model settings, then describe the problem.";
} catch (error) {
  status.textContent = "The assistant could not load.";
  console.error(error);
}
