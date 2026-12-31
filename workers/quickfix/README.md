# QuickFix Appliances

A demo appliance repair website with its own AI assistant. Other agent sites can ask it for quotes and book a repair.

## What it does
- Lists AC, refrigerator, washing machine and microwave repair
- Gives a quote and accepts or refuses one counter-offer
- Takes demo bookings and lists them on the page

Prices, area and hours are sample values. No technician is sent and no payment is taken. Independent verification is pending.

## Run
From the `agentic-web` folder:

```powershell
node skills/agentify-website/scripts/serve_site.mjs "PATH\TO\quickfix-appliances" --host 127.0.0.1 --port 8082
```

Open http://127.0.0.1:8082/ and add your own AI key in **AI model settings**. Use a key with a low spending limit.

## Try it
1. "How much is AC repair?"
2. "Can you do it for 800?"
3. "Book it. My name is Asha, 12 Sample Street."

## Actions other sites can use

| Action | Type |
|---|---|
| get_services, get_quote, counter_offer, get_worker_status | Read |
| book_slot | Booking, confirmed by the customer in QuickFix's window |

Add the customer site's address to `BOOKERS` in `bridge/bridge-actions.js`.

## Rebuild
After editing the `.hocon` or `agent-manifest.json`, run this from the site folder:

```powershell
node "PATH\TO\agentic-web\skills\agentify-website\scripts\build_network.mjs" quickfix_appliances.hocon --manifest agent-manifest.json
```

Do not edit generated files by hand.