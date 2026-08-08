---
inclusion: manual
---

# lastXdays: Research Any Topic from a Custom Time Range

Research ANY topic across Reddit, X, and the web with a **configurable time window**. Specify how many days back to search.

## Usage

```
lastXdays 7 "AI tools"           # Last 7 days
lastXdays 14 "Claude Code"       # Last 2 weeks
lastXdays 3 "breaking news"      # Last 3 days
lastXdays "best prompts"         # Defaults to 30 days
```

## Time Range

- **Minimum:** 1 day
- **Maximum:** 365 days
- **Default:** 30 days (if no number specified)

## How It Works

1. Parse the first argument as number of days (or use default 30)
2. Research Reddit, X, and web for content from that time window
3. Synthesize findings with engagement metrics
4. Deliver expert-level prompts based on research

## Research Execution

Run the research script:
```bash
python3 ~/.claude/skills/lastXdays/scripts/lastXdays.py <days> "$TOPIC" --emit=compact 2>&1
```

Examples:
```bash
python3 ~/.claude/skills/lastXdays/scripts/lastXdays.py 7 "AI tools" --emit=compact
python3 ~/.claude/skills/lastXdays/scripts/lastXdays.py 14 "best practices" --quick
python3 ~/.claude/skills/lastXdays/scripts/lastXdays.py 3 "breaking news" --deep
```

## Options

- `--quick` — Faster, fewer sources (8-12 each)
- `--deep` — Comprehensive (50-70 Reddit, 40-60 X)
- `--emit=MODE` — Output: compact|json|md|context|path
- `--sources=MODE` — Source: auto|reddit|x|both
- `--debug` — Verbose logging

## Requirements

- **OpenAI API key** (for Reddit research)
- **xAI API key** (for X research, optional but recommended)

API keys should be stored in `~/.config/last30days/.env`:
```
OPENAI_API_KEY=sk-...
XAI_API_KEY=xai-...
```

## Output

Same format as last30days — engagement metrics, synthesis, and copy-paste prompts tailored to the user's target tool.

## Use Cases by Time Range

- **1-3 days**: Breaking news, hot takes, immediate reactions
- **7 days**: Weekly trends, recent tool updates, fresh releases
- **14-30 days**: Established patterns, mature discussions, best practices
- **60-90 days**: Seasonal trends, quarterly patterns, long-term shifts
- **180-365 days**: Annual trends, major paradigm shifts, historical context

---

*Based on last30days-skill by mvanhorn with configurable time range.*
