# dsh-bid-sub-verification

A DeepSeek Harness plugin that adds the `bid-document-verification` skill for **verbatim verification of a technical bid (副标) against a tender document**. It uses a multi-agent workflow with zero technical rejection as the primary objective.

## Install

Open **Plugins → Add plugin** in the DSH Web/Desktop UI and enter:

```
github:work-ccd/DSH
```

Or from the command line:

```sh
dsh plugin --profile desktop add github:work-ccd/DSH
```

A shared `.tgz` tarball can also be installed by passing its local path or HTTPS URL to the same command.

## Use

Provide the tender file and the technical bid file paths, then say "副标核验 / 技术标核验 / 技术响应比对 / 技术偏离表核查 / 改稿复评", or invoke the `bid-document-verification` skill directly.

## What it checks

- Dual-channel extraction of technical rejection clauses (★/☆, explicitly listed rejection items, technical compliance review rows, mandatory wording), with a 100% coverage audit and mandatory re-adjudication.
- Parallel specialized checks: technical rejection & substantive response, project/company/date consistency, staffing & team configuration, technical deviation table & commitment consistency.
- Three blind spots: headers/footers/text boxes, physical table indices, and authoritative final file confirmation by mtime + hash.
- Revision re-check with block-level diff and regression scan.

## Scope and limitations

- **Scoped to the technical bid (副标)**. Pricing, bills of quantities, bid security, business licenses/qualification originals, authorization chains, sealing/submission form, and policy declaration forms belong to the commercial bid (正标) and are only listed in a handover section, not adjudicated.
- Text-level verification only. Signatures, seals, and image-based scans are listed as 【文本无法核验】 for manual inspection of the originals.
- Does not replace the statutory review by an evaluation committee or legal advice.

## Files

`index.js` registers the bundled skill through `ctx.skills.registerProvider`; skill instructions live in `assets/bid-document-verification/` (`SKILL.md`, `agents.md`, `void-checklist.md`, `report-template.md`).
