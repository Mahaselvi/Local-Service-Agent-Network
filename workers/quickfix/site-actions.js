import { PRICES, getQuote, counterOffer, bookSlot } from "./booking.js";

const COMPANY = {
  worker_id: "quickfix-001",
  name: "QuickFix Appliances",
  description: "Appliance repair and maintenance services.",
  contact: "Contact details to be added"
};

const SERVICES = [
  {
    service_id: "washing-machine",
    name: "Washing Machine Repair",
    available: true
  },
  {
    service_id: "refrigerator",
    name: "Refrigerator Repair",
    available: true
  },
  {
    service_id: "microwave",
    name: "Microwave Repair",
    available: true
  },
  {
    service_id: "air-conditioner",
    name: "Air Conditioner Repair",
    available: true
  }
];

class SiteActions {
  static registerActions(actions) {

    // 1. Get company information
    actions.register({
      name: "get_company_profile",
      description: "Get the QuickFix Appliances company profile.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false
      },
      execute: () => COMPANY
    });

    // 2. Get all available services
    actions.register({
      name: "get_services",
      description: "Get the list of appliance repair services offered by QuickFix.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false
      },
      execute: () => ({
        name: COMPANY.name,
        area: "Sample neighbourhood",
        hours: "09:00-18:00 daily",
        services: SERVICES.map(service => ({ ...service, price: PRICES[service.service_id] }))
      })
    });

    // 3. Get details of a particular service
    actions.register({
      name: "get_service_details",
      description: "Get details about a specific appliance repair service.",
      effect: "read",
      inputSchema: {
        type: "object",
        required: ["service_id"],
        properties: {
          service_id: {
            type: "string",
            enum: SERVICES.map(service => service.service_id)
          }
        },
        additionalProperties: false
      },
      execute: ({ service_id }) => {
        const service = SERVICES.find(
          item => item.service_id === service_id
        );

        return service || {
          error: "Service not found"
        };
      }
    });

    // 4. Check service availability
    actions.register({
      name: "check_service_availability",
      description: "Check whether a particular repair service is available.",
      effect: "read",
      inputSchema: {
        type: "object",
        required: ["service_id"],
        properties: {
          service_id: {
            type: "string",
            enum: SERVICES.map(service => service.service_id)
          }
        },
        additionalProperties: false
      },
      execute: ({ service_id }) => {
        const service = SERVICES.find(
          item => item.service_id === service_id
        );

        if (!service) {
          return {
            available: false,
            reason: "Service not found"
          };
        }

        return {
          service: service.name,
          available: service.available
        };
      }
    });

    // 5. Get worker registration status
    actions.register({
      name: "get_worker_status",
      description: "Get the QuickFix worker registration and verification status.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false
      },
      execute: () => ({
        worker_id: COMPANY.worker_id,
        name: COMPANY.name,
        status: "demo_pending_verification",
        verified: false,
        note: "Demo status only. Independent verification is pending."
      })
    });

    const text = { type: "string", maxLength: 200 };
    const add = (name, description, effect, properties, required, execute) =>
      actions.register({ name, description, effect,
        inputSchema: { type: "object", properties, required, additionalProperties: false },
        execute });

    add("get_quote", "Get a quote id, price and slot for a repair.", "read",
      { appliance: text, brand: text, problem: text, preferred_time: text }, ["appliance"], getQuote);
    add("counter_offer", "Offer a lower price once. Book with the returned quote_id.", "read",
      { quote_id: text, offered_price: { type: "number" } }, ["quote_id", "offered_price"], counterOffer);
    add("book_slot", "Book a quoted repair slot (demo).", "irreversible",
      { quote_id: text, name: text, address: text, time: text }, ["quote_id", "name", "address"], bookSlot);

  }
}

export const registerActions = SiteActions.registerActions;