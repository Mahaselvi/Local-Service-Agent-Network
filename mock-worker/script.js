export class App {
  static WORKER = {
    name: "Alex Morgan",
    business: "Northstar Appliance Care",
    area: "Marrow Point and nearby",
    hours: "Monday–Saturday, 9 AM–7 PM",
    phone: "555-0124",
    services: [
      "Air conditioner repair",
      "Refrigerator repair",
      "Washing machine repair",
      "Microwave repair"
    ]
  };

  // Private business pricing rules.
  // Never expose MINIMUM_PRICES through an agent action or response.
  static MINIMUM_PRICES = {
    AC: 700,
    Refrigerator: 600,
    "Washing Machine": 500,
    Microwave: 400
  };

  static BASE_PRICES = {
    AC: 1000,
    Refrigerator: 900,
    "Washing Machine": 800,
    Microwave: 650
  };

  static page = null;

 constructor() {
  this.quotes = new Map();
  this.bookings = [];

  this.loadQuotes();
  this.loadBookings();

  this.quoteForm = document.querySelector("#quote-form");
  this.counterForm = document.querySelector("#counter-offer-form");
  this.bookingForm = document.querySelector("#booking-form");
}
loadQuotes() {
  try {
    const savedQuotes = JSON.parse(
      localStorage.getItem("northstar-quotes") || "[]"
    );

    this.quotes = new Map(savedQuotes);
  } catch (error) {
    console.error("Could not load saved quotes:", error);
    this.quotes = new Map();
  }
}

saveQuotes() {
  localStorage.setItem(
    "northstar-quotes",
    JSON.stringify([...this.quotes.entries()])
  );
}

loadBookings() {
  try {
    this.bookings = JSON.parse(
      localStorage.getItem("northstar-bookings") || "[]"
    );
  } catch (error) {
    console.error("Could not load saved bookings:", error);
    this.bookings = [];
  }
}

 getServices() {
  return {
    name: App.WORKER.name,
    area: App.WORKER.area,
    services: App.WORKER.services,
    hours: App.WORKER.hours,
    url: window.location.origin
  };
}

  getQuote({ appliance, brand, problem, preferred_time }) {
    if (!appliance || !brand || !problem || !preferred_time) {
      return {
        success: false,
        message: "Please provide all required repair details."
      };
    }

    if (!Object.hasOwn(App.BASE_PRICES, appliance)) {
      return {
        success: false,
        message: "This appliance is not currently supported."
      };
    }

    const quoteId = `Q-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const price = App.BASE_PRICES[appliance];

    const quote = {
      quote_id: quoteId,
      appliance,
      brand,
      problem,
      preferred_time,
      price,
      slot: preferred_time,
      minimum_price: App.MINIMUM_PRICES[appliance],
      status: "pending"
    };

    this.quotes.set(quoteId, quote);
    this.saveQuotes();

    return {
      quote_id: quoteId,
      price,
      slot: preferred_time,
      message: "This is an estimated repair price. The final price may change after an on-site inspection."
    };
  }

  counterOffer({ quote_id, offered_price }) {
    const quote = this.quotes.get(quote_id);

    if (!quote) {
      return {
        accepted: false,
        final_price: null,
        message: "Quote not found or expired."
      };
    }

    if (quote.status !== "pending") {
      return {
        accepted: false,
        final_price: null,
        message: "This quote is no longer available for negotiation."
      };
    }

    const offer = Number(offered_price);

    if (!Number.isFinite(offer) || offer <= 0) {
      return {
        accepted: false,
        final_price: null,
        message: "Please provide a valid offered price."
      };
    }

    if (offer >= quote.minimum_price) {
      quote.price = offer;
      this.saveQuotes();

      return {
        accepted: true,
        final_price: offer,
        message: "Your counter-offer has been accepted."
      };
    }

    return {
      accepted: false,
      final_price: quote.price,
      message: "Sorry, the worker cannot accept this offer."
    };
  }

  checkBooking({ quote_id, name, address, time }) {
    const quote = this.quotes.get(quote_id);

    if (!quote) {
      return {
        ok: false,
        reason: "Quote not found. Please request a new quote."
      };
    }

    if (quote.status !== "pending") {
      return {
        ok: false,
        reason: "This quote has already been used or booked."
      };
    }

    if (!name || !address || !time) {
      return {
        ok: false,
        reason: "Name, address and appointment time are required."
      };
    }

    return {
      ok: true,
      quote,
      name,
      address,
      time
    };
  }

  bookSlot({ quote_id, name, address, time }) {
    const check = this.checkBooking({
      quote_id,
      name,
      address,
      time
    });

    if (!check.ok) {
      return {
        success: false,
        status: "failed",
        message: check.reason
      };
    }

    const bookingId =
      `B-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const booking = {
      booking_id: bookingId,
      quote_id,
      name,
      address,
      time,
      appliance: check.quote.appliance,
      price: check.quote.price,
      status: "confirmed"
    };

    this.bookings.push(booking);
    check.quote.status = "booked";
    this.saveQuotes();

    this.saveBookings();

    return {
      booking_id: bookingId,
      status: "confirmed",
      message: "Your demo appointment has been booked successfully."
    };
  }

  saveBookings() {
    localStorage.setItem(
      "northstar-bookings",
      JSON.stringify(this.bookings)
    );
  }

  renderResult(element, data) {
  if (!element) return;

  if (typeof data === "string") {
    element.textContent = data;
    return;
  }

  const displayData = { ...data };

  if (typeof displayData.price === "number") {
    displayData.price = `₹${displayData.price}`;
  }

  if (typeof displayData.final_price === "number") {
    displayData.final_price = `₹${displayData.final_price}`;
  }

  element.textContent = JSON.stringify(displayData, null, 2);
}

  start() {
    this.quoteForm?.addEventListener("submit", event => {
      event.preventDefault();

      const result = this.getQuote({
        appliance: document.querySelector("#appliance").value,
        brand: document.querySelector("#brand").value.trim(),
        problem: document.querySelector("#problem").value.trim(),
        preferred_time: document.querySelector("#preferred-time").value
      });

      this.renderResult(
        document.querySelector("#quote-result"),
        result
      );

      if (result.quote_id) {
        document.querySelector("#counter-quote-id").value =
          result.quote_id;

        document.querySelector("#booking-quote-id").value =
          result.quote_id;
      }
    });

    this.counterForm?.addEventListener("submit", event => {
      event.preventDefault();

      const result = this.counterOffer({
        quote_id: document.querySelector("#counter-quote-id").value,
        offered_price: document.querySelector("#offered-price").value
      });

      this.renderResult(
        document.querySelector("#counter-result"),
        result
      );
    });

    this.bookingForm?.addEventListener("submit", event => {
      event.preventDefault();

      const result = this.bookSlot({
        quote_id: document.querySelector("#booking-quote-id").value,
        name: document.querySelector("#booking-name").value.trim(),
        address: document.querySelector("#booking-address").value.trim(),
        time: document.querySelector("#booking-time").value
      });

      this.renderResult(
        document.querySelector("#booking-result"),
        result
      );
    });
  }
}

// Start the application when the worker website loads.
if (typeof document !== "undefined") {
  if (document.querySelector("#quote-form")) {
    App.page = new App();
    App.page.start();
  }
}