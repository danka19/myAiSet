# Codex Model Selection

Dana's standing defaults for Codex recommendations, separate chats and authorized subagents. Use the lightest available model and effort that can meet the acceptance criteria within the applicable route. Standard speed is the default for cost-sensitive work.

| Workload | Starting model and effort |
| --- | --- |
| Manual, mechanical operations with a specified procedure, including screenshots, forms and routine graphical work | Terra · Medium for visual or computer-use work. Luna · Medium for simple, tightly specified text or data operations. |
| Ordinary work such as implementation, debugging, writing or bounded investigation | Sol · Medium |
| Orchestrating delivery against a prepared plan, including sequencing, delegation, integration and acceptance checks | Sol · High |
| Independent analysis or architecture work when the task calls for it | Astra · Medium for bounded analytical or design decisions. Astra · High for consequential architecture, cross-system uncertainty or interacting failure modes. |

Inspect the current launcher's supported families, effort settings and role profiles before selecting an exact model ID. Choose an available generation within the applicable family unless reproduction requires a particular supported revision. If the default is unavailable, use the closest supported option that meets the acceptance criteria and disclose the fallback. An effort label can correspond to different depth across generations. [Codex models](https://learn.chatgpt.com/docs/models)

## Dispatch and escalation

- For authorized delegation, choose the role from the applicable workflow before choosing a model. Honor the user's explicit model and effort where the host and role support them. A fixed role profile owns its settings. If a required choice conflicts with a fixed profile or launcher defaults, use a supported route that preserves the chosen settings and the role's responsibilities. Surface any conflict that cannot be resolved before dispatch. When launch settings are inherited, confirm what the child actually received. A model available in the interactive picker or API may be unavailable as a subagent override.
- For a configurable Codex subagent, pass both `model` and `reasoning_effort` when the spawn tool supports them, using `fork_turns: "none"` where that field is available. A model-only override can resolve to a different effort. For fixed profiles, use the role's settings. Verify the launched agent's model and effort in runtime metadata or its first recorded turn when available. Give the executor the objective, pertinent files or evidence, binding constraints, and acceptance checks. Increase effort for a bounded task that needs deeper reasoning. Move from Sol to Astra when the work exposes cross-system ambiguity or a consequential decision. Evaluate total time, usage, and rework through acceptance.
- Choose Ultra only when supported and authorized and when useful independent parts justify parallel agents. Max deepens single-agent reasoning. Fast and Ultrafast are speed modes with higher usage rates. [Prompting GPT-6.2 in Codex](https://learn.chatgpt.com/guides/prompting-gpt-6-2-astra) · [Speed modes](https://learn.chatgpt.com/docs/agent-configuration/speed)

Apply the [global child-session permissions](../../../AGENTS.md#child-codex-sessions) to every subagent and separate chat, including replacement and nested work.

### Separate Codex chats

- Choose from the workload table before calling the launch tool.
- In Codex Desktop, check the current `create_thread` schema. When it requires the user to request a specific model, pass `model` only if that requirement is met. With an allowed explicit model, pass the appropriate `thinking` as well. Otherwise, leave both fields unset to use the app's defaults, unless the user explicitly requested an effort. The local CLI config and parent chat settings do not establish the effective Desktop default.
- If the destination is already known to default to an unsuitable model or effort, surface the mismatch before launching and recommend the specific pair for the task. Use `fork_thread` only when preserving history is needed. Its current schema has no model or effort fields.
- Verify the configured pair with `read_thread` once the new chat has a real ID. Report any mismatch with the recommended or requested settings. For a correction, reuse the existing chat through an authorized follow-up with supported overrides. Never create a duplicate merely to correct the model.

## Cost and token use

Standard rates as of 2026-11-18 per million tokens. Each column lists uncached input / cached input reads / output. The API column uses ordinary short-context rates.

| Model | API (USD) | Codex / Work (credits) |
| --- | ---: | ---: |
| GPT-6 Luna | 0.10 / 0.01 / 0.50 | 2.5 / 0.25 / 12.5 |
| GPT-6.1 Terra | 1 / 0.05 / 5 | 25 / 1.25 / 125 |
| GPT-6 Sol | 2 / 0.20 / 10 | 50 / 5 / 250 |
| GPT-6.1 Sol and GPT-6.2 Sol | 2 / 0.10 / 10 | 50 / 2.5 / 250 |
| GPT-6 Astra | 10 / 1 / 50 | 250 / 25 / 1,250 |
| GPT-6.2 Astra | 8 / 0.40 / 40 | 200 / 10 / 1,000 |

Use these figures to explain tradeoffs when cost matters. GPT-6.2 Sol retains 6.1 Sol's rates. GPT-6.2 Astra costs four times as much as 6.2 Sol at identical token counts by category and can use fewer tokens or require fewer iterations on hard work. In OpenAI's GDPval v2 evaluation, 6.2 Astra used 22% fewer output tokens than 6 Astra. Treat benchmark savings as specific to the evaluated workload. [GPT-6.2 benchmarks](https://openai.com/index/introducing-gpt-6-2-astra-sol/)

Input includes files, conversation history, and tool results when supplied to the model. Output includes reasoning tokens. Give each subagent only useful context and measure aggregate usage across agents and retries. For API multi-turn work, keep reusable instructions and earlier messages stable to preserve cache reuse. API cache writes and long-context requests can carry additional charges. Purchased credits and included subscription usage use different billing rules. Check current sources before quoting rates or estimating a live budget. [OpenAI API rates](https://developers.openai.com/api/docs/pricing) · [GPT-6 Sol rates](https://developers.openai.com/api/docs/models/gpt-6-sol) · [Codex and Work usage](https://learn.chatgpt.com/docs/pricing) · [Token counting](https://developers.openai.com/api/docs/guides/token-counting) · [Preserving reasoning](https://developers.openai.com/api/docs/guides/preserved-reasoning)
