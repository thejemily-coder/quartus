# AUDIT ROOM 2 — Continuity & Canon (bible, E1 beats, public shape)
SEALED, room only. Scope: season1_bible.md, s1e01_beats.md, season1_shape_PUBLIC.md vs DECISIONS, leads, cast_bible, s1_factcheck, ENGINE_SPEC.

## Clean (no action)
- Locked casting, renames (Bernie, Kasia, Celeste Carrow, Rhett Strand, Drew Lindquist, Strickland, K-Rho/Zeta Chi/Lambda Nu/O-Chi/Dex) all correct.
- Every sexual participant is 18+ (Wes 18, Dani 18, Caroline 18, Reid 20, Kit 22, Audra 21). Nora, Teddy, Maeve, Kaylee, Mia, Imani, Joy never sexualized.
- Weekday check (script) of every dated weekday in all three files: zero errors.
- Songs/events in-world on their dates (Party in the U.S.A., Bad Romance Oct 26, Empire State of Mind Oct 20, MW2 Nov 10, This Is It Oct 28, Need You Now, etc.).
- Pilot: 10 major choices, 2 true forks, full unskipped romantic scene (Saab always; Dani stairwell on one road), cutaways (Odyssey, Read, Saab, Den). Matches ENGINE_SPEC blocks/stats.

## Changes made
1. bible E10: Tiger Woods "2:25 a.m. news alert" was an anachronism (crash 2:25 a.m., story broke later Fri morning). Now a Friday-midday alert; §8.1 row updated.
2. bible E10: porch scene "Tue Nov 24, 1 a.m." contradicted "last night before break" (Tue classes still held; break starts Wed Nov 25 per factcheck). Moved to Wed Nov 25, 1 a.m. (Tuesday night); Part One range now Nov 16-25.
3. bible E7: Monday chapter listed before the Sunday porch fight it follows; dated both (Sun Oct 25 fight, Mon Oct 26 chapter).
4. bible E5: Sidekick data loss was declared Sat Oct 10; Oct 9 beat reworded so Kasia's loss is in progress, not final.
5. bible E8 stars: three forks (Cole, Saturday, Barn/Brick) broke the 1-2 per episode rule. Saturday (Denny/Hartsock/alone) demoted to inline variant in the choices list and in 6.2.
6. beats: Strickland "year before last" (Wes's incident was April 2008, so "back in '08"); stray `wes.temperFloor +0` removed from c10 option; Facebook "is" status note corrected (the "is" prefix was still house style in Aug 2009).
7. PUBLIC shape (strict spoiler pass), removed: "decision that isn't his to make" (E10 Offer hint); "the front desk at Briscoe" and "both houses" in the mystery blurb (investigation path); Dani "what does she see that Wes doesn't" and "allowed to stay" (binder / breakup hints); Isaiah "father's legend... whose story is he playing" (E8 reveal); Lambda Nu "a debt" (lot plot); "one good Saturday" (game outcome); "A drive out to a lake... A barn" (E8 set pieces); "anonymous campus blog somebody is going to recognize" (Fifth Paper); softened "can't go anywhere" to "not supposed to be anything else".

## Unresolved / for showrunner or next writers
- Bid day Mon Oct 5 conflicts with factcheck's "IFC recruitment ran to ~Oct 11". Pit Night Oct 8 depends on it. Verify before E4/E5 are written; if bids slip, move Pit Night (Thu Oct 8) and the Oct 9 Nobel morning cannot move, so the cleaner fix is a shortened IFC window.
- Thanksgiving break start (Wed Nov 25) is inferred, not verified.
- `fatherSon` (and similar flags used as stats) is not in `<char>.stat` form; works in the engine but should be declared in the stat list.
- Engine: `noUndo` flag request for E9 Tier C still pending showrunner/engine ruling (spec allows only one-step undo).
- Public title "Study Hours" (E5) is a deliberate echo of the cover story; acceptable, but cut if the showrunner wants zero resonance with the mystery.
- Cole's knowledge: bible has him knowing the fight and the rumor, not the why. Consistent with leads, but do not let any writer give him the why before S2.
