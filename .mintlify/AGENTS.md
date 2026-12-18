# Autopilot documentation guardrails

## Only edit hand-authored content

On every run, including routine maintenance, never edit, regenerate, or include generated files or sections in a pull request. This includes:

- OpenAPI specs, including `api-reference/openapi.json` and `api-reference-v2/openapi.json`.
- Generated endpoint pages, including `api-reference-v2/<tag>/<operation>.mdx`.
- Generated API v2 navigation groups in `docs.json`.

Frontdoor's release sync owns the generated REST v2 reference. The root-level MDX pages in `api-reference-v2/`, such as `overview.mdx`, `migrate-from-v1.mdx`, and `rate-limits.mdx`, are hand-authored and can be updated. If you're unsure whether a file or section is generated, leave it unchanged.

## REST v2 change-driven updates

Use the merged `api-reference-v2/openapi.json` in this repository as the primary source for released REST v2 changes. Ignore formatting-only changes and generated-page churn.

Open a pull request when a spec change makes hand-authored documentation inaccurate or incomplete. For example, if a released field change makes a guide's example wrong, fix the example. If the generated reference already covers the change and no hand-authored page needs an update, do not open a pull request.

This trigger restriction does not apply to unrelated documentation maintenance. The generated-content exclusions still apply.
