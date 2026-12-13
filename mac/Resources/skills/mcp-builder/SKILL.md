---
name: mcp-builder
description: Guide for designing and building high-quality Model Context Protocol (MCP) servers in TypeScript or Python.
---

# MCP Builder

Build clean, ergonomic, secure MCP servers that AI agents can use reliably.

## Design Principles
1. **Tool Granularity**: Expose focused, goal-oriented tools with clear names (`verb_noun`) and narrow responsibilities.
2. **Strict Schemas**: Define clear input schemas (Zod in TypeScript, Pydantic in Python) with concise parameter descriptions, types, defaults, and constraints.
3. **Actionable Errors**: Return structured, human-readable error messages telling the caller what went wrong and how to fix or retry.
4. **Context Efficiency**: Keep responses concise; paginate or truncate large lists and support filtering.
5. **Security**:
   - Validate paths and URLs against allowlists.
   - Require explicit confirmation or read-only modes for destructive operations.
   - Never expose secrets or raw credentials in tool outputs.
6. **Testing**: Exercise each tool with valid inputs, missing/invalid parameters, and error paths over the chosen transport (`stdio` or Streamable HTTP).
