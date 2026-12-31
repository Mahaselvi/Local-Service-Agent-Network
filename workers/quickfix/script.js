/*
 * QuickFix Appliances website.
 * Displays appliance services and lets visitors view their details.
 * Demo bookings are handled by booking.js.
 */

export class App {
  static SERVICES = [
    {
      service_id: "washing-machine",
      name: "Washing Machine Repair",
      icon: "🧺",
      description:
        "Information about washing machine repair and maintenance.",
      details: [
        "General washing machine troubleshooting",
        "Drum and spin-cycle issues",
        "Water filling and drainage problems",
        "General maintenance information"
      ],
      available: true
    },
    {
      service_id: "refrigerator",
      name: "Refrigerator Repair",
      icon: "❄️",
      description:
        "Information about refrigerator repair and maintenance.",
      details: [
        "Cooling-related issues",
        "Temperature control problems",
        "Door and seal-related issues",
        "General refrigerator maintenance"
      ],
      available: true
    },
    {
      service_id: "microwave",
      name: "Microwave Repair",
      icon: "📡",
      description:
        "Information about microwave repair and maintenance.",
      details: [
        "Heating-related issues",
        "Door and control-panel problems",
        "General microwave troubleshooting",
        "Basic maintenance information"
      ],
      available: true
    },
    {
      service_id: "air-conditioner",
      name: "Air Conditioner Repair",
      icon: "🌬️",
      description:
        "Information about air conditioner repair and maintenance.",
      details: [
        "Cooling performance issues",
        "Airflow-related problems",
        "Temperature control issues",
        "General AC maintenance information"
      ],
      available: true
    }
  ];

  constructor() {
    this.servicesList = document.querySelector("#services-list");
    this.detailsSection = document.querySelector("#service-details");
    this.detailsContent = document.querySelector(
      "#service-details-content"
    );
    this.contactElement = document.querySelector("#company-contact");

    this.selectedService = null;
  }

  static element(tag, text, className) {
    const element = document.createElement(tag);

    if (text !== undefined) {
      element.textContent = text;
    }

    if (className) {
      element.className = className;
    }

    return element;
  }

  static button(text, label, handler) {
    const button = App.element("button", text, "service-button");

    button.type = "button";
    button.setAttribute("aria-label", label);
    button.addEventListener("click", handler);

    return button;
  }

  start() {
    this.renderServices();
    this.renderDefaultDetails();
    this.loadCompanyContact();
  }

  renderServices() {
    if (!this.servicesList) return;

    this.servicesList.replaceChildren();

    for (const service of App.SERVICES) {
      const card = App.element("article", undefined, "service-card");

      const icon = App.element(
        "div",
        service.icon,
        "service-icon"
      );

      icon.setAttribute("aria-hidden", "true");

      const heading = App.element("h3", service.name);

      const description = App.element(
        "p",
        service.description
      );

      const button = App.button(
        "View details",
        `View details for ${service.name}`,
        () => this.selectService(service.service_id)
      );

      card.append(icon, heading, description, button);

      this.servicesList.append(card);
    }
  }

  renderDefaultDetails() {
    if (!this.detailsContent || !this.detailsSection) return;

    this.detailsSection.hidden = true;
  }

  selectService(serviceId) {
    const service = App.SERVICES.find(
      item => item.service_id === serviceId
    );

    if (!service) return;

    this.selectedService = service;

    this.renderDetails(service);

    this.detailsSection.hidden = false;

    this.detailsSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  renderDetails(service) {
    this.detailsContent.replaceChildren();

    const heading = App.element("h3", service.name);

    const description = App.element(
      "p",
      service.description
    );

    const subheading = App.element(
      "h4",
      "Service information"
    );

    const list = document.createElement("ul");

    for (const detail of service.details) {
      list.append(App.element("li", detail));
    }

    const availability = App.element(
      "p",
      service.available
        ? "Listed as available in the demonstration data."
        : "Currently listed as unavailable in the demonstration data.",
      "availability-note"
    );

    const notice = App.element(
      "p",
      "This is general service information only. To try a demo booking, ask the assistant for a quote.",
      "demo-note"
    );

    this.detailsContent.append(
      heading,
      description,
      subheading,
      list,
      availability,
      notice
    );
  }

  loadCompanyContact() {
    if (!this.contactElement) return;

    this.contactElement.textContent =
      "Contact details to be added.";
  }

  getServices() {
    return App.SERVICES.map(service => ({
      service_id: service.service_id,
      name: service.name,
      description: service.description,
      available: service.available
    }));
  }

  getSelectedService() {
    if (!this.selectedService) return null;

    return {
      service_id: this.selectedService.service_id,
      name: this.selectedService.name,
      description: this.selectedService.description,
      details: [...this.selectedService.details],
      available: this.selectedService.available
    };
  }
}

if (
  typeof document !== "undefined" &&
  document.querySelector("#services-list")
) {
  App.page = new App();
  App.page.start();
}