import { App } from "../script.js";
if (!App.page) {
  App.page = new App();
}

class BridgeActions {

  static CALLERS = [
    "http://[::1]:8085"
  ];

  static registerActions(actions) {
  actions.register(BridgeActions.getServicesAction());
  actions.register(BridgeActions.getQuoteAction());
  actions.register(BridgeActions.counterOfferAction());
  actions.register(BridgeActions.bookSlotAction());
}

  static getServicesAction() {
    return {
      name: "get_services",
      description: "Get Northstar Appliance Care's available services, service area and working hours.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false
      },
      execute: () => App.page.getServices()
    };
  }

  static getQuoteAction() {
    return {
      name: "get_quote",
      description: "Request a repair estimate from Northstar. Requires appliance, brand, problem and preferred_time.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        required: ["appliance", "brand", "problem", "preferred_time"],
        properties: {
          appliance: {
            type: "string",
            enum: ["AC", "Refrigerator", "Washing Machine", "Microwave"]
          },
          brand: { type: "string" },
          problem: { type: "string" },
          preferred_time: { type: "string" }
        },
        additionalProperties: false
      },
      execute: args => App.page.getQuote(args)
    };
  }

  static counterOfferAction() {
    return {
      name: "counter_offer",
      description: "Submit a customer's price offer for an existing Northstar repair quote.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        required: ["quote_id", "offered_price"],
        properties: {
          quote_id: { type: "string" },
          offered_price: { type: "number", minimum: 1 }
        },
        additionalProperties: false
      },
      execute: args => App.page.counterOffer(args)
    };
  }
  static bookSlotAction() {
  return {
    name: "book_slot",
    description: "Book an appointment using an existing Northstar Appliance Care quote. Requires quote_id, customer name, complete service address and appointment time.",
    effect: "irreversible",
    availability: "bridge",
    callerOrigins: BridgeActions.CALLERS,
    inputSchema: {
      type: "object",
      required: ["quote_id", "name", "address", "time"],
      properties: {
        quote_id: { type: "string" },
        name: { type: "string" },
        address: { type: "string" },
        time: { type: "string" }
      },
      additionalProperties: false
    },
    execute: args => App.page.bookSlot(args)
  };
}
}

export const registerActions = BridgeActions.registerActions;