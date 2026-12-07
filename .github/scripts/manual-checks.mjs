// Listed sites that register WebMCP tools but cannot be verified by the headless check, with the
// reason and when a person last confirmed them. They are not reported as broken by the weekly run.
export const MANUAL_CHECKS = {
  'https://codex-modeling-studio.openai.chatgpt.site/': {
    reason: 'Starts its 3D renderer, and then registers its tools, only with a hardware WebGPU adapter.',
    confirmed: '2026-12-07',
  },
};
