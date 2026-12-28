/** Host plugin exposing the 副标（技术标）verification skill through ctx.skills. */

import { readFile } from 'node:fs/promises'
import { join, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const SKILL_NAME = 'bid-document-verification'
const PROVIDER = 'bid-document-verification-sub'
const ASSET_DIR = fileURLToPath(new URL('./assets/bid-document-verification/', import.meta.url))
const LOCATOR = join(ASSET_DIR, 'SKILL.md')

export const inject = ['skills']

function parseFrontmatter(raw) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/u.exec(raw)
  if (!match) throw new Error(`${PROVIDER}: SKILL.md has no YAML frontmatter`)
  const description = /^description:\s*(.+)$/mu.exec(match[1])?.[1]?.trim()
  if (!description) throw new Error(`${PROVIDER}: SKILL.md has no description`)
  return { description, content: raw.slice(match[0].length).trim() }
}

async function readSkill(signal) {
  return parseFrontmatter(await readFile(LOCATOR, { encoding: 'utf8', signal }))
}

export function apply(ctx) {
  ctx.skills.registerProvider(() => ({
    name: PROVIDER,
    async list(options) {
      let skill
      try {
        skill = await readSkill(options.signal)
      } catch (error) {
        if (options.signal?.aborted === true) throw error
        ctx.logger.warn(`${PROVIDER}: skill unavailable: ${String(error)}`)
        return { candidates: [], complete: false }
      }
      return {
        candidates: [{
          name: SKILL_NAME,
          description: skill.description,
          invocation: { modelInvocable: true, userInvocable: true },
          provider: PROVIDER,
          source: 'bundled',
          rank: 600,
          resourceBase: { kind: 'directory', path: ASSET_DIR.split(sep).join('/') },
          locator: LOCATOR,
        }],
        complete: true,
      }
    },
    async get(candidate, options) {
      if (candidate.name !== SKILL_NAME) return undefined
      const skill = await readSkill(options.signal)
      const { rank: _rank, locator: _locator, ...summary } = candidate
      return { ...summary, content: skill.content }
    },
  }))
}
