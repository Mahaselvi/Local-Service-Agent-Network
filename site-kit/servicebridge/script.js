const searchInput = document.getElementById("service-search");
const searchButton = document.getElementById("search-btn");

function searchService() {
  const service = searchInput.value.trim();

  if (!service) {
    alert("Please enter the service you need.");
    return;
  }

  document.getElementById("providers").scrollIntoView({
    behavior: "smooth"
  });

  alert(
    `You searched for: ${service}\n\nProvider discovery will be connected in the next development stage.`
  );
}

searchButton.addEventListener("click", searchService);

searchInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    searchService();
  }
});

document.querySelectorAll(".service-card").forEach(card => {
  card.addEventListener("click", function() {
    searchInput.value = this.dataset.service;
    searchService();
  });
});

document.querySelectorAll(".provider-btn").forEach(button => {
  button.addEventListener("click", function() {
    const provider = this.dataset.provider;

    alert(
      `${provider}\n\nProvider-agent connection will be added in the integration stage.`
    );
  });
});