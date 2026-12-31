// Trust Board - Worker Directory

export class TrustBoard {
  static WORKERS = [
    {
      id: "quickfix-001",
      name: "QuickFix Appliances",
      category: "Appliance repair and maintenance",
      website: "http://127.0.0.1:8082",
      registered: true,
      verified: false,
      rating: 4.8,
      completedJobs: 125
    },
    {
      id: "worker-002",
      name: "Ravi Home Services",
      category: "General home services",
      website: "http://localhost:8080",
      registered: true,
      verified: false,
      rating: 4.6,
      completedJobs: 98
    }
  ];

  static init() {
    const directory = document.querySelector(".worker-list");

    if (!directory) {
      console.error("Trust Board: .worker-list was not found.");
      return;
    }

    let searchInput = document.querySelector("#worker-search");

    if (!searchInput) {
      searchInput = document.createElement("input");
      searchInput.id = "worker-search";
      searchInput.type = "search";
      searchInput.placeholder = "Search workers...";
      searchInput.setAttribute("aria-label", "Search workers");

      directory.parentElement.insertBefore(searchInput, directory);
    }

    if (searchInput.dataset.initialized !== "true") {
      searchInput.dataset.initialized = "true";

      searchInput.addEventListener("input", () => {
        TrustBoard.search(searchInput.value, directory);
      });
    }

    TrustBoard.render(directory, TrustBoard.WORKERS);
  }

  static search(query, directory) {
    const value = query.trim().toLowerCase();

    const results = TrustBoard.WORKERS.filter(worker => {
      return (
        worker.name.toLowerCase().includes(value) ||
        worker.category.toLowerCase().includes(value) ||
        worker.website.toLowerCase().includes(value)
      );
    });

    TrustBoard.render(directory, results);
  }

  static render(directory, workers) {
    directory.replaceChildren();

    if (workers.length === 0) {
      const message = document.createElement("p");
      message.textContent = "No workers found.";
      directory.appendChild(message);
      return;
    }

    workers.forEach(worker => {
      const card = document.createElement("article");
      card.className = "worker-card";

      const name = document.createElement("h3");
      name.textContent = worker.name;

      const category = document.createElement("p");
      category.textContent = worker.category;

      const website = document.createElement("p");
      website.textContent = "Website: " + worker.website;

      const registration = document.createElement("p");
      registration.textContent = worker.registered
        ? "Registration: Listed in demo registry"
        : "Registration: Not registered";

      const verification = document.createElement("p");
      verification.textContent = worker.verified
        ? "Independent verification: Verified"
        : "Independent verification: Pending";

      const rating = document.createElement("p");
      rating.textContent =
        "Claimed rating: " + worker.rating + " / 5 (sample data)";

      const jobs = document.createElement("p");
      jobs.textContent =
        "Claimed completed jobs: " +
        worker.completedJobs +
        " (sample data)";

      card.append(
        name,
        category,
        website,
        registration,
        verification,
        rating,
        jobs
      );

      directory.appendChild(card);
    });
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      () => TrustBoard.init(),
      { once: true }
    );
  } else {
    TrustBoard.init();
  }
}