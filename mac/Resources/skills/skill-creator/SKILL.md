---
name: skill-creator
description: Create, structure, and refine custom Claude skills with clear triggers, concise instructions, and reusable assets.
---

# Skill Creator

Author skills that trigger reliably and keep context usage lean.

## Structure
```
~/.claude/skills/<skill-name>/
├── SKILL.md          # Required: YAML frontmatter + concise instructions
├── references/       # Optional: detailed docs loaded only when needed
└── scripts/          # Optional: deterministic helper scripts
```

## Writing `SKILL.md`
1. **Frontmatter**:
   - `name`: lowercase kebab-case matching the folder name.
   - `description`: clearly state *what* the skill does and *when* Claude should use it.
2. **Body**:
   - Keep it actionable, structured, and free of fluff.
   - Document concrete workflows, constraints, edge cases, and expected outputs.
   - Move bulky reference material into separate files under `references/` instead of bloating `SKILL.md`.
3. **Verify**:
   - Confirm YAML frontmatter parses cleanly and every referenced path exists.
   - Test with realistic prompts to verify triggering and output quality.
