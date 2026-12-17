# CREAM & CRIMSON: working rules for any session

Text-based, choice-driven prestige-TV college drama (IU, 2009-10; leads Wes Kincaid and Caroline Whitlock, very slow burn). Each episode is written by a writers'-room Workflow along the player's canon path and published to the user's Artifact https://claude.ai/artifact/HE5ayESAQzUhUTNz2sEaKg (shared database: collection `saves`, doc `canon`).

## Where things live (cream-and-crimson/)
- `room/DECISIONS.md`: the user's canon. Overrides everything; later entries supersede earlier ones. Log every user answer here and commit right away.
- `room/story/SERIES_CANON.md`: series ledger (cap ~26k words).
- `room/story/KNOWLEDGE_LEDGER.md`: per-character knowledge (bits coined, lines already used, who knows what, objects). Writers, showrunner and auditors read it; the continuity editor updates it every episode.
- `room/story/seasonN_bible.md` and `sNeNN_beats.md`: SEALED. `seasonN_shape_PUBLIC.md`: user-facing.
- `room/story/save_after_sNeNN.md`: the player's canon choices after each episode.
- `room/tools/`: `validate_ep.js`, `assemble.js`, `check_part.js`, `saveafter.py`, `mk_s4e02.py` (generator pattern), `wf/cc-*.js` (every episode's Workflow script; the next one is generated from the last). Scripts reference a scratchpad path from the original session; update paths when reusing.
- `game/index.html`, `game/episodes/*.js`, `game/episodes/manifest.js`.

## Per-episode loop
1. Snapshot the cloud save: ArtifactData get `saves/canon` (deferred tool; load via ToolSearch) to a scratch db folder; run `saveafter.py` to write `room/story/save_after_<prev>.md`; set the caps line ("S4 caps: romance 30, others 25, wes.want -20..+20").
2. Ask the user the episode's questions with AskUserQuestion, ONE AT A TIME; log each answer to DECISIONS.md and commit.
3. Generate `room/tools/wf/cc-<ep>.js` from the previous one; launch the Workflow (beats → writers → assemble → audits → fix → canon + ledger update).
4. Validate: `node room/tools/validate_ep.js ../game/episodes/<ep>.js` (from room/tools); spot-check the user's beats in the text.
5. Commit and push; publish via Artifact (url above, file_path game/index.html, root game, files episodes/manifest.js + the episode file).

## Standing rules
- Model allocation: Fable writes the beat sheet and the Wes/Caroline and current-romance groups (at most two groups); if Fable is rate-limited, use Opus without asking until the reset. Audits and the ledger run on Sonnet.
- Content: graphic, character-driven sex; all participants 18+; never sexualize minors; a romantic scene every episode. Write only for the player's canon path.
- SEALED material never reaches the user (bible, beats, leads §10, mystery solution). Sean's NAME is usable; his ROLE is sealed.
- No either-or narration to cover branches ("he did X, or didn't"; "Wes did Y, or Kelsey did"): write separate versions per choice instead.
- Character knowledge must stay accurate: no character forgets what they coined, said or learned, or repeats their own joke as new. Cross-episode inconsistencies are corrected in the text and in the ledger.
- Deliverables: .docx with page numbers (not on page 1). Text for the user to paste: plain text, in a copyable block.
- Git: branch `claude/iu-college-romance-game-bxcykn`; no PRs; no model ids in commits or files; never include the user's email anywhere.
- No silent drops: standing threads (Wells study group with Lincoln, the Fifth Paper, Caroline's IDS work, political banter) stay on the page; each beat sheet has a THREAD MAINTENANCE line and SERIES_CANON keeps a DORMANT THREADS table.
- American English throughout (curb, Band-Aid, flashlight, color, toward, "around" not "round"); every writer prompt carries this rule.
- Episode length: may exceed the bible's §10 target by up to ~15% to fit threads (ceiling ~36k words on the canon path); fold threads into existing scenes rather than adding scenes.
- Variety in Wes's other women (DECISIONS, after S6E05): no more "curious about him, wants only one night" template (class year is NOT the issue; many are freshmen, keep the bible's years); each new woman differs on at least two of why him, what she wants, how it ends; never two in a row on the same template; each beat sheet names the differences.
- Wes & Caroline: vulnerability and emotional connection keep growing (DECISIONS, during S6E06): at least one true, unguarded exchange per episode, received rather than parried; tenderness and honesty weigh as much as heat and wit; deepens most after the first night and as she spends nights in his room. Caroline stays exterior only.
