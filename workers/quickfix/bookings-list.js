import { getBookings } from "./booking.js";

function show() {
  const items = getBookings().map((b) => Object.assign(document.createElement("li"), {
    textContent: `${b.booking_id}: ${b.service}, ₹${b.price}, ${b.time}, ${b.name}, ${b.address}`
  }));
  const empty = Object.assign(document.createElement("li"), { textContent: "No bookings yet." });
  document.querySelector("#bookings-list").replaceChildren(...(items.length ? items : [empty]));
}

addEventListener("storage", show);
addEventListener("bookings", show);
show();
