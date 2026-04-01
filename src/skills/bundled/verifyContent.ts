// Content for the verify bundled skill.
// The leaked snapshot does not include the markdown assets, so keep a minimal
// built-in fallback to allow the CLI to boot.

export const SKILL_MD: string = '# verify\n\nVerify changes and report results.'

export const SKILL_FILES: Record<string, string> = {
  'examples/cli.md': 'CLI verify example is unavailable in this snapshot.',
  'examples/server.md': 'Server verify example is unavailable in this snapshot.',
}
