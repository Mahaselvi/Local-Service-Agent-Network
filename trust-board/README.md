# Trust Board

A demo directory of repair workers with its own AI assistant. Other agent sites can ask whether a worker is listed.

## What it does
- Shows and searches sample worker records
- Looks up a worker by website URL (`check_worker`, read-only)
- Can ask QuickFix's assistant about itself, after the visitor agrees

Ratings and job counts are sample claims. No worker is independently verified.

## Run
Start QuickFix on port 8082 first. Then, from the site folder:

```powershell
node "PATH\TO\agentic-web\skills\agentify-website\scripts\serve_site.mjs" . --host 127.0.0.1 --port 8083
```

Open http://127.0.0.1:8083/ and add your own AI key. Use one with a low spending limit.

## Try it
1. Type `quickfix` in the search box.
2. Ask "Check QuickFix Appliances" and approve the consent card.
3. Ask "Is http://example.com registered?" (it is not).

## Rebuild
After editing the `.hocon` or `agent-manifest.json`:

```powershell
node "PATH\TO\agentic-web\skills\agentify-website\scripts\build_network.mjs" trust_board.hocon --manifest agent-manifest.json
```

Do not edit generated files by hand.