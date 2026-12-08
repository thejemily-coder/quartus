// S4E04 sunday_call — "Laundered" — TIER-1 (Group A, the desk). Call #63 (calls.count +1, the only increment this episode).
// Sun Mar 28, 6:12 PM (4N-12; Hannah by text, m11), then 10:41 – 10:58 PM, the Briscoe north stair, the fourth-floor landing, the THIRD
// step of the flight toward five (his usual; NOT Wednesday's first step); the penny, the two pens, the caged bulb, the radiator. Caroline
// by phone from Read. USER (9): their nightly call after the letter, short and quiet; her first line is not desk register: "Did you
// deliver it?" (she means "something she can hold in her hand"). c13 told / yes / said; only TOLD gives Caroline Monday. No standing-lunch
// talk (the desk books nothing; Monday is Kelsey's). "Goodnight, Kincaid." (no "Wes" from her; no "Caroline" from him). She hangs up
// first. 10:58 her text, verbatim: *Sweatshirt laundered. Returning tomorrow.* m12 received / no rush / keep it; no answer on any road.
// She does not return it (E5 notes it by absence; no prolepsis here). Last image: he winds the Hamilton, twenty turns, NOT counted aloud;
// the legal pad's next sheet holds the dents of the letter's last line, and "lose" is legible tilted to the desk lamp (every c11 road
// ends on "lose"). End card: END OF EPISODE FOUR. Next: "Easter." Kelsey's 4:48 text is quoted verbatim from the_letter.
// Flags: s4e4Hannah, s4e4Call, s4e4Sweatshirt, kelseyHearing (set in the_letter by B; not re-set here).
PART('sunday_call', {
  title: "Laundered",
  location: "Briscoe Quad · 4N-12; then the north stairs",
  time: 'Sun Mar 28, 2010 · 6:12 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Teo’s legal pad was on the desk, where he had put it down when he came in; he had carried it home from the house under his arm without deciding to. Its top sheets were gone. The sheet under it was blank. He had not looked at it since." },
    { t: 'p', text: "The phone was on the desk beside it. The last thing on the thread that said *KELSEY (SCOREBOARD)* was still the last thing, *tomorrow. after my 1:00. i’ll hear you out.*, and he had read it more times than he would have told anybody." },
    { t: 'p', text: "At twelve minutes past six it buzzed, and his heart did something stupid, and it was not her." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "heard. are you ok", time: 'Sun 6:12 PM' }
    ] },
    { t: 'p', text: "He did not know how she had heard. Forest was a long way from Third Street. It did not matter; things went where they went now, all of them, at once. He looked at the two words and the missing question mark, which was not laziness, it was Hannah; she did not put a question mark on a thing she already knew the answer to." },
    { t: 'choice', id: 's4e4m11_hannah', style: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', time: 'Sun 6:14 PM', prompt: "*heard. are you ok*", options: [
      { tag: 'Monday', text: "“Monday.”", sms: "Monday.",
        fx: { flag: { s4e4Hannah: 'monday' }, log: "Sun Mar 28. Hannah heard. I told her Monday." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "monday.", time: 'Sun 6:15 PM' }
          ] },
          { t: 'p', text: "Her sign-off. It meant she would ask tomorrow, and that he would owe her a number, and that she would know if he lied about it." }
        ] },
      { tag: 'Tell her', text: "“She broke up with me. I’m trying.”", sms: "She broke up with me. I'm trying.",
        fx: { flag: { s4e4Hannah: 'tell' }, log: "Sun Mar 28. Hannah heard. I told her Kelsey broke up with me, and that I'm trying." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "ok. monday anyway.", time: 'Sun 6:16 PM' }
          ] },
          { t: 'p', text: "*Anyway.* That was Hannah too. You told her the thing and she wrote it down and kept the appointment." }
        ] }
    ] },
    { t: 'p', text: "The evening went the way the whole day had gone, which was not at all and then all at once. Isaiah came in at seven with two sandwiches from the dining hall in a plastic clamshell and put one on Wes’s desk without saying anything, and sat on the bottom bunk with the other one and talked about Indianapolis, the Final Four, Butler in its own town, the tickets nobody would ever be able to get, and did not once say Kelsey’s name, and Wes ate half of the sandwich and was grateful for every word. At nine Isaiah went down to the lounge. At ten Wes was alone with the blank sheet." },
    { t: 'card', kind: 'location', text: "Briscoe · the north stairs · 10:41 PM" },
    { t: 'p', text: "He was on the stairs when it rang." },
    { t: 'p', text: "On the third step this time, where he always sat; not the first. His back to the cinderblock, his heels on the step below, the penny heads up against the riser two steps down, where it had been since September. *Sully was here.* *Prove it.* *he can’t.* The bulb in its cage, going out, patient. The radiator ticking, heating nothing." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Sun 10:41 PM' }
    ] },
    { t: 'p', text: "“Hey.”" },
    { t: 'p', text: "There was a short silence on the line. Not the silence of somebody deciding what to say; the silence of somebody who has decided, and is letting a second go by first, out of respect for something." },
    { t: 'p', text: "“Did you deliver it?”" },
    { t: 'p', text: "Quiet. Plain. No desk on it, not a word of the desk. She did not say *the item* or *the correspondent* or *the matter of.* She asked it the way you ask a person whether they have eaten." },
    { t: 'p', text: "Something she could hold in her hand. She had told him that, on the porch, flat and fast, looking at the street." },
    { t: 'choice', id: 's4e4c13_call', style: 'dialogue', prompt: "*“Did you deliver it?”*", options: [
      { tag: 'Told her', text: "“Yes. She texted. Tomorrow, after her one o’clock.”",
        fx: { flag: { s4e4Call: 'told' }, log: "Sun Mar 28, 10:41 PM. The desk asked if I delivered it. I told her yes, and that Kelsey will hear me out tomorrow." },
        blocks: [
          { t: 'p', text: "“Yes,” he said. “She texted. Tomorrow, after her one o’clock.”" },
          { t: 'p', text: "A pause. He heard her hear it. He heard, he thought, the exact length of the pause, and he did not know what to do with that, so he did nothing with it." },
          { t: 'p', text: "“Good,” she said. And then, carefully, with the desk coming back in at the edges of it: “That is good, Kincaid.”" }
        ] },
      { tag: 'Yes', text: "“Yes.”",
        fx: { flag: { s4e4Call: 'yes' }, log: "Sun Mar 28, 10:41 PM. The desk asked if I delivered it. I said yes." },
        blocks: [
          { t: 'p', text: "“Yes.”" },
          { t: 'p', text: "“Good.”" },
          { t: 'p', text: "She did not ask anything else about it. She did not ask whether there had been an answer. He noticed that she did not, and noticed that she had decided not to, and did not tell her." }
        ] },
      { tag: 'Did what you said', text: "“I did what you said.”",
        fx: { flag: { s4e4Call: 'said' }, log: "Sun Mar 28, 10:41 PM. The desk asked if I delivered it. I said I did what she said." },
        blocks: [
          { t: 'p', text: "“I did what you said.”" },
          { t: 'p', text: "A pause." },
          { t: 'p', text: "“Then you did it correctly,” she said. She did not ask what had come of it. It was the desk’s advice; the desk would not ask after the results of its own advice. That would be fishing." }
        ] }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "It stayed short. He had known it would. Neither of them wanted to make it into anything, and they were both very good at not making things into anything, and they did it now together, carefully, like two people carrying a pane of glass up a stair." },
    { t: 'p', text: "She told him that Bernadette had been to Mass at St. Paul’s for Palm Sunday and had brought back two palms, and had given one to Ruth Ann, who had never been handed a palm in her life, because in the church Ruth Ann grew up in nobody waved anything, and who had folded it into a cross with great care and stood it against her lamp. “She says it is like being handed a piece of a parade,” Caroline said. “The desk has nothing to add to that.”" },
    { t: 'p', text: "He told her Isaiah had brought him a sandwich." },
    { t: 'p', text: "“What kind.”" },
    { t: 'p', text: "“Turkey.”" },
    { t: 'p', text: "“Did you eat it.”" },
    { t: 'p', text: "“Half.”" },
    { t: 'p', text: "“Half is a number,” she said. “The desk will accept half.”" },
    { t: 'if', cond: "f.s4e4Call === 'told'", then: [
      { t: 'p', text: "She did not say anything about Tuesday. She did not say *under the clock*, or *twelve-fifteen*, or the word *lunch.* He noticed the shape of the place where it would have gone. She did not book anything. Tomorrow was not the desk’s, and she knew it, and she left it alone the way you leave a room you have been told is somebody else’s." }
    ], else: [
      { t: 'p', text: "She did not say anything about Tuesday. She did not say *under the clock*, or *twelve-fifteen*, or the word *lunch.* She did not book anything. He noticed the shape of the place where it would have gone, and did not fill it." }
    ] },
    { t: 'p', text: "At 10:49 she said, “The desk is going to bed. Goodnight, Kincaid.”" },
    { t: 'p', text: "“Night, Whitlock.”" },
    { t: 'p', text: "She hung up first. She always did. The screen said *8:12* and went dark in his hand." },
    { t: 'p', text: "He stayed where he was. The radiator ticked. Somewhere below him a door let go and sighed shut. He sat on the third step and did not work anything out, and did not try to; there was nothing on the stair tonight that needed to balance. Or there was, and he was not going to start on it at eleven o’clock on a Sunday with Kelsey tomorrow after her one o’clock. He held the phone on his knee and waited, for no reason, and at 10:58 it lit." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Sweatshirt laundered. Returning tomorrow.", time: 'Sun 10:58 PM' }
    ] },
    { t: 'p', text: "Four words. No *the desk*, no *item*, no *correction.* A notice, posted. He read it twice, the way he read everything, and he could see it as plainly as if he were standing in the room at Read: the gray sweatshirt, folded in thirds, on top of a drawer that had been shut on it for two days, smelling of somebody else’s detergent now. Returning tomorrow." },
    { t: 'choice', id: 's4e4m12_sweatshirt', style: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', time: 'Sun 10:59 PM', prompt: "*Sweatshirt laundered. Returning tomorrow.*", options: [
      { tag: 'Received', text: "“Received.”", sms: "Received.",
        fx: { flag: { s4e4Sweatshirt: 'received' }, log: "Sun Mar 28, 10:59 PM. The desk said the sweatshirt was laundered. I said received." },
        blocks: [
          { t: 'p', text: "Her word, given back to her. Nothing came after it. Nothing was supposed to." }
        ] },
      { tag: 'No rush', text: "“No rush.”", sms: "No rush.",
        fx: { flag: { s4e4Sweatshirt: 'norush' }, log: "Sun Mar 28, 10:59 PM. The desk said the sweatshirt was laundered. I said no rush." },
        blocks: [
          { t: 'p', text: "He sent it and watched the screen. Nothing came back. He had not really thought anything would." }
        ] },
      { tag: 'Keep it', text: "“Keep it.”", sms: "Keep it.",
        fx: { flag: { s4e4Sweatshirt: 'keep' }, log: "Sun Mar 28, 10:59 PM. The desk said the sweatshirt was laundered. I told her to keep it." },
        blocks: [
          { t: 'p', text: "He sent it before he could think about it, and then thought about it. Nothing came back. The thread sat there with her four words and his two under them, and the screen went dark." }
        ] }
    ] },
    { t: 'card', kind: 'location', text: "Briscoe 4N-12 · 11:06 PM" },
    { t: 'p', text: "Isaiah was not back yet. Wes turned on the desk lamp and sat down in front of the legal pad and did not mean to look at it, and looked at it." },
    { t: 'p', text: "The blank sheet was not blank. He saw it only because the lamp was low and to one side: the page under the one he had torn off still had the letter in it, pressed into the paper by the ball of the pen, every line he had written, in reverse relief, gray on yellow, the way snow keeps a footprint. Most of it was too faint to read. He tilted the pad toward the lamp, a little, and then a little more, and the last line came up out of the page, faint, and one word of it stood clear of the rest." },
    { t: 'p', text: "*lose*" },
    { t: 'p', text: "He set the pad down flat, and it went blank again." },
    { t: 'p', text: "Then he unbuckled the Hamilton at the worn hole and took the crown between his finger and thumb and wound it, sitting at the desk under the lamp, the way he wound it every night, except the one this week he had forgotten. Twenty turns. He did not count them aloud. He did not need to. He had known the number for years; his hand knew it; it stopped at twenty without being told, the way it always had, and he held the watch to his ear for a second and heard it going, and buckled it back on." },
    { t: 'p', text: "Tomorrow after her one o’clock." },
    { t: 'p', text: "He turned off the lamp." },
    { t: 'card', kind: 'act', text: "END OF EPISODE FOUR. Next: “Easter.”" },
    { t: 'end', summary: "Saturday forty phones, a call to Kappa Rho, and “It’s fine.” A darty on Third Street, a question on the steps, and an answer that was not the one she asked for. Third Street twice, and a text within the hour. Butler to Indianapolis, twice. Eleven o’clock, a glider, the best advice anybody could have given, and a quarter inch. Sunday two coffees on a dock, a hand on a shoulder across Jordan, a scoreboard in an envelope, and a text in lowercase. Then a short call, and a sweatshirt, laundered." }
  ]
});
