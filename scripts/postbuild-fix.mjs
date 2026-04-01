import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
  statSync,
} from 'fs'
import { dirname, join, relative, resolve } from 'path'

function walk(dir, acc = []) {
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, name.name)
    if (name.isDirectory()) walk(p, acc)
    else if (name.isFile() && p.endsWith('.js')) acc.push(p)
  }
  return acc
}

const files = walk('dist')
const importRe =
  /(?:import\s+(?:type\s+)?(?:[^"'`]*?)from\s*|import\s*\()\s*["'`]([^"'`]+\.jsx)["'`]/g

function rewriteSrcSpecifier(file, spec) {
  if (!spec.startsWith('src/')) return spec
  const normalized = spec
    .replace(/^src\/+/, '')
    .replace(/\/+/g, '/')
    .replace(/^\.\//, '')
  const targetAbs = resolve('dist', normalized)
  let rel = relative(dirname(file), targetAbs).replaceAll('\\', '/')
  if (!rel.startsWith('.')) rel = `./${rel}`
  return rel
}

function rewriteSpecifiers(file, txt, regex) {
  let changed = false
  const out = txt.replace(regex, (full, spec) => {
    const next = rewriteSrcSpecifier(file, spec)
    if (next === spec) return full
    changed = true
    return full.replace(spec, next)
  })
  return changed ? out : txt
}

const macroBootstrap = `globalThis.__CC_MACRO__ ??= { VERSION: "99.0.0-dev", BUILD_TIME: "", PACKAGE_URL: "@anthropic-ai/claude-code", NATIVE_PACKAGE_URL: "", ISSUES_EXPLAINER: "report an issue", FEEDBACK_CHANNEL: "#feedback", VERSION_CHANGELOG: "" };
const MACRO = globalThis.__CC_MACRO__;
`

for (const file of files) {
  let txt = readFileSync(file, 'utf8')
  let m
  while ((m = importRe.exec(txt))) {
    const spec = m[1]
    if (!spec.startsWith('./') && !spec.startsWith('../')) continue
    const jsxPath = resolve(dirname(file), spec)
    const jsPath = jsxPath.replace(/\.jsx$/, '.js')
    if (!existsSync(jsxPath) && existsSync(jsPath)) {
      mkdirSync(dirname(jsxPath), { recursive: true })
      cpSync(jsPath, jsxPath)
    }
  }

  // Rewrite unresolved absolute source imports to in-dist relative paths.
  txt = rewriteSpecifiers(file, txt, /\bfrom\s*["'`]([^"'`]+)["'`]/g)
  txt = rewriteSpecifiers(file, txt, /\bimport\s*\(\s*["'`]([^"'`]+)["'`]\s*\)/g)
  txt = rewriteSpecifiers(file, txt, /\brequire\s*\(\s*["'`]([^"'`]+)["'`]\s*\)/g)
  txt = rewriteSpecifiers(file, txt, /\bimport\s*["'`]([^"'`]+)["'`]/g)
  txt = txt.replace(/^\s*import\s+["'`][^"'`]+\.d\.ts["'`];?\s*$/gm, '')

  if (
    /\bMACRO\b/.test(txt) &&
    !/\b(?:const|let|var)\s+MACRO\b/.test(txt) &&
    !txt.startsWith('globalThis.__CC_MACRO__ ??=')
  ) {
    txt = macroBootstrap + txt
  }

  writeFileSync(file, txt)
}

function walkSrcAssets(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    const s = statSync(p)
    if (s.isDirectory()) walkSrcAssets(p, acc)
    else if (!/\.(ts|tsx|js)$/.test(p)) acc.push(p)
  }
  return acc
}

for (const srcFile of walkSrcAssets('src')) {
  const rel = srcFile.slice('src/'.length)
  const distFile = join('dist', rel)
  if (!existsSync(distFile)) {
    mkdirSync(dirname(distFile), { recursive: true })
    cpSync(srcFile, distFile)
  }
}
