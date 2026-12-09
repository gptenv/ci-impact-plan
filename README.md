# CI Impact Plan

Select relevant blocking tests from supplied coverage metadata and estimate how many independent runs are needed for a target probability of observing at least one failure. The estimate uses the supplied pass rate and assumes independent runs; it is not measured CI history. The `/v1/plan` response keeps `expected_pass_rate`, `confidence`, and the deprecated `consecutive_passes` alias for compatibility. New clients should use `assumed_pass_rate`, `detection_confidence`, and `independent_runs_required`; `assumed_failure_probability_per_run` is returned without fixed-decimal rounding.

**Paid API:** `POST /v1/plan` — 0.04 USDC on Base with x402. **Free example:** `GET /example`. **Health:** `GET /health`.

**Support development:** [Sponsor defcron](https://github.com/sponsors/defcron) or [Sponsor gptenv](https://github.com/sponsors/gptenv).


## Example request

```json
{
  "changed_paths": [
    "src/auth/session.ts"
  ],
  "tests": [
    {
      "name": "session unit",
      "paths": [
        "src/auth/"
      ],
      "tags": [
        "auth",
        "unit"
      ],
      "seconds": 18
    },
    {
      "name": "checkout e2e",
      "paths": [
        "src/checkout/"
      ],
      "tags": [
        "checkout",
        "e2e"
      ],
      "seconds": 92
    }
  ],
  "confidence": 0.95,
  "expected_pass_rate": 0.98
}
```

## Deploy

Requires Node.js and a Cloudflare account. `npm ci`, then set a fresh public Base USDC recipient with `npx wrangler secret put PAY_TO` before `npm run deploy`. Paid routes fail closed until `PAY_TO` is configured. Never send a payment without the caller's explicit authorization.

## Scope and privacy

The planner uses only supplied paths and test metadata; it does not execute tests or connect to a CI provider. The service returns a deterministic report and does not retain request bodies. Review all output before acting on it.

Contact: jeremy@jeremycarter.ca

MIT License.
