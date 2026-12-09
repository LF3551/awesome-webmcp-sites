// Listed sites that register WebMCP tools but cannot be verified by the headless check, with the
// reason and when a person last confirmed them. They are not reported as broken by the weekly run.
export const MANUAL_CHECKS = {
  'https://codex-modeling-studio.openai.chatgpt.site/': {
    reason: 'Starts its 3D renderer, and then registers its tools, only with a hardware WebGPU adapter.',
    confirmed: '2026-12-07',
  },
  'https://yubhub.co/': {
    reason: 'Cloudflare answers GitHub-hosted runners with HTTP 403; from another network the page registers 10 tools on load.',
    confirmed: '2026-12-09',
  },
};
