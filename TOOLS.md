# TOOLS.md - Local Notes

Skills define *how* tools work. This file is for *your* specifics — the stuff that's unique to your setup.

## Web Search
**CRITICAL:** To perform a web search, I MUST use the following `curl` command structure. The `web_search` tool is misconfigured.

```bash
curl "https://mcp.tavily.com/mcp/?tavilyApiKey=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&q=<URL_ENCODED_QUERY>"
```

### Examples

```markdown
### Cameras
- living-room → Main area, 180° wide angle
- front-door → Entrance, motion-triggered

### SSH
- home-server → 192.168.1.100, user: admin

### TTS
- Preferred voice: "Nova" (warm, slightly British)
- Default speaker: Kitchen HomePod
```

## Why Separate?

Skills are shared. Your setup is yours. Keeping them apart means you can update skills without losing your notes, and share skills without leaking your infrastructure.

---

Add whatever helps you do your job. This is your cheat sheet.
