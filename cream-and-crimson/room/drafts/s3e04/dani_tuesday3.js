// S3E04 dani_tuesday3 — TIER-1 (Dani). Group C. S3 caps: romance 30, others 20. No stat moves; no new flag.
// Wes speaks four words to her all week, all here: "Hi, Dani." / "Thanks, Dani." (The dock's rule: she says it, he says it.)
// Hard rules: "Hi, Carmel." and "Next." verbatim; no Jan 8 line; no "sorry"; she does not ask the name and does not have it;
// Tuesdays four to eight (guardrail 14). Her interior is never entered. Nora's print: 30-17, KELSY?, "tax: one fact. — N.K."
PART('dani_tuesday3', {
  title: "That’s the Whole Job",
  location: "Briscoe Quad · the front desk",
  time: 'Tue Jan 26, 2010 · 4:20 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He came in by the front. Five days of it now, and he still felt the doors the way you feel a new filling, with his whole attention." },
    { t: 'p', text: "Dani was on the stool in the gray fleece. The binder was squared to the edge of the counter. Mr. Pike’s papers were under the stapler, face down. The little television under the counter showed the dumpster, and nothing came to it." },
    { t: 'p', text: "She did not look up." },
    { t: 'p', text: "“Hi, Carmel.”" },
    { t: 'p', text: "They were the old words. On the dock she had told him they were the job. She said them now in a voice he had not heard her use on him: level, complete, with nothing left over at the end for him to pick up. A good door shuts like that, all the way, without a sound." },
    { t: 'p', text: "“Hi, Dani.”" },
    { t: 'p', text: "A pink slip came across the counter under two of her fingers. It was already filled in, in her capitals, *KINCAID 4N-12 — 1 FLAT,* and already initialed. *D.C.* The fingers left it and went back to the binder." },
    { t: 'p', text: "He signed with the desk pen, the black one with a plastic spoon taped to it so nobody would walk off with it. She took the slip without touching his hand and went into the package room. He heard a box moved to get at a thing behind it." },
    { t: 'p', text: "She came back with a stiff envelope, the cardboard kind that says DO NOT BEND and means it. Carmel postmark. The address in capitals he would have known on a wall across a parking lot: Nora’s, in purple, pressed hard enough to come through the back. Dani set it on the counter, square to the edge, and took her hand away before his got there." },
    { t: 'p', text: "“Thanks, Dani.”" },
    { t: 'p', text: "“Next.”" },
    { t: 'p', text: "There was nobody behind him. The lobby was empty to the mailboxes. She heard it go out across the floor with no one there to take it, and she let it stand. She wrote the time in the log and squared the binder by a sixteenth of an inch it had not needed." },
    { t: 'p', text: "He wanted to ask about last Thursday, a shirt back from the cleaners and a man from the Region answering questions in a room somewhere. He wanted to ask whether the tooth had ridden home in her coat, and whether regionals was the third week or the fourth. Every one of those was right there behind his teeth, in order. He wanted to ask them very much." },
    { t: 'p', text: "Wanting to was not the same as being asked. She had asked for a minute and had not said how long a minute was, and it was not his to measure. He picked up the envelope and went to the stairs. She did not watch him go. He did not check." },
    { t: 'card', kind: 'time', text: "4:31 PM" },
    { t: 'p', text: "Upstairs, between two pieces of shirt cardboard was a photograph, eight by ten, still faintly curled from drying. A boy’s forearm, thin, with a scab on the wrist bone from sliding into something. Down the inside of it in blue ballpoint, pressed too hard: **30-17**, and under that, bigger, with the Y squeezed in where the skin ran out, **KELSY?**" },
    { t: 'p', text: "She had printed it properly, in the dark, and burned the edges down so the arm came up out of the black like an exhibit." },
    { t: 'p', text: "On the back, in purple marker, small and level: *tax: one fact. — N.K.*" },
    { t: 'p', text: "He laughed once, out loud, at nobody. His sister had sent him an invoice. It had come through Dani’s hands and been signed for at Dani’s desk, and it said what it was in four words, and it was going to be collected." },
    { t: 'p', text: "He propped it against the lamp, face out. He owed Nora one fact. He did not know yet which." },
    { t: 'set', fx: { log: "Hi, Carmel. Next." } }
  ],
  next: 'teter_exclusive'
});
