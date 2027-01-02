// Connects the worker website's functions to the AI agent runtime.

import { App } from "./script.js";

class SiteActions {

  static registerActions(actions) {
    actions.register(SiteActions.getServicesAction());
    actions.register(SiteActions.getQuoteAction());
    actions.register(SiteActions.counterOfferAction());
    actions.register(SiteActions.bookSlotAction());
  }

  // ACTION 1: Get worker information
  static getServicesAction() {
    return {
      name: "get_services",
      description:
        "Get the worker's name, service area, available repair services and working hours.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false
      },
      execute: () => App.page.getServices()
    };
  }

  // ACTION 2: Generate a repair quote
  static getQuoteAction() {
    return {
      name: "get_quote",
      description:
        "Generate an estimated repair quote. Requires appliance, brand, problem and preferred_time.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: [
          "appliance",
          "brand",
          "problem",
          "preferred_time"
        ],
        properties: {
          appliance: {
            type: "string",
            enum: [
              "AC",
              "Refrigerator",
              "Washing Machine",
              "Microwave"
            ]
          },
          brand: {
            type: "string",
            minLength: 1
          },
          problem: {
            type: "string",
            minLength: 1
          },
          preferred_time: {
            type: "string",
            minLength: 1
          }
        }
      },
      execute: args => App.page.getQuote(args)
    };
  }

  // ACTION 3: Negotiate the repair price
  static counterOfferAction() {
    return {
      name: "counter_offer",
      description:
        "Submit the customer's offered price for an existing repair quote. Returns whether the offer was accepted and the final price.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: [
          "quote_id",
          "offered_price"
        ],
        properties: {
          quote_id: {
            type: "string"
          },
          offered_price: {
            type: "number",
            minimum: 1
          }
        }
      },
      execute: args => App.page.counterOffer(args)
    };
  }

  // ACTION 4: Book the repair appointment
  static bookSlotAction() {
    return {
      name: "book_slot",
      description:
        "Book a repair appointment using an existing quote. Requires the customer's name, address and requested appointment time. The visitor must confirm before booking.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: [
          "quote_id",
          "name",
          "address",
          "time"
        ],
        properties: {
          quote_id: {
            type: "string"
          },
          name: {
            type: "string",
            minLength: 1
          },
          address: {
            type: "string",
            minLength: 1
          },
          time: {
            type: "string",
            minLength: 1
          }
        }
      },
      execute: args => App.page.bookSlot(args)
    };
  }
}

export const registerActions = SiteActions.registerActions;