// S6E04 sunday_saab — "Spent" — TIER-1 ★ (DECISIONS S6E04-1: the fight acknowledged ONCE, here; the show stopped). Group A. sc 4, target 1,400.
// Sun Sep 19, 2010, 6:10 PM (SR 37 south) and 9:50–10:40 PM (the Saab, the alley behind Lambda Nu).
// m4 s6e04m4_tack (nail | birthday) -> s6e4Tack; tack.bond +1 (< 35). Tack is in Clarksville (Sunday call). "A nail. Keep it, Catcher." in both.
// Teddy's text via Ellen's phone: "Witness" here is DANI (the page says so; Teddy's July "Witness" was Caroline, in person).
// K15 (hers). Sets s6FightLine, s6ShowStopped. No stat on Caroline here. Hamilton: wound early in Carmel (kitchen sink); "You wound it." / "Kitchen sink. Carmel." / "Mm."
// The nail: on him (shirt pocket; s6Walt 'pocket' has its own sentence).
// NEVER: the fight re-argued; an apology; "careful"; Caroline endorsing or thanking him for stopping; any other girl's name; "Wes" from Caroline.
PART('sunday_saab', {
  title: "Spent",
  location: "State Road 37, southbound; then the alley behind Phi Lambda Nu",
  time: 'Sun Sep 19, 2010 · 6:10 PM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "Thirty-seven ran south out of Indianapolis through bean fields that had gone the color of a paper bag. He had the windows down and the sun on his right arm. On the passenger seat was a quarter of a birthday cake in foil, which his mother had handed in through the window as if she were passing a baton." },
    { t: 'if', cond: "f.s6Walt === 'pocket'", then: [
      { t: 'p', text: "The nail was in his shirt pocket, buttoned in. He had changed shirts twice since Walt’s tailgate and moved it each time, and buttoned it each time." }
    ], else: [
      { t: 'p', text: "The nail was in his shirt pocket. He had put it there that morning in Carmel for no reason that he could have defended to anybody, and it had ridden there through a birthday lunch and an hour in a garage." }
    ] },
    { t: 'p', text: "The phone went south of Waverly." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Tack', items: [
      { from: 'Tack', text: "Tack · incoming call", time: 'Sun 6:10 PM' }
    ] },
    { t: 'p', text: "“Watch check.”" },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "It was. He had wound it at five, early, at the kitchen sink in Carmel, where he had also wound it the night before." },
    { t: 'p', text: "There was a screen door in Clarksville, and a child’s voice behind it laying down terms. Tack let it finish." },
    { t: 'p', text: "“Kaylee lost a tooth Thursday. Bottom front. She’s chargin’ a quarter to look at the hole. I been in twice.” He said it the way he reported anything, as a condition of the ground. “What’d you do with your weekend.”" },
    { t: 'choice', id: 's6e04m4_tack', style: 'dialogue', prompt: "Tack, from Clarksville. He asked what you did with your weekend, and he will wait for all of it.", options: [
      { tag: 'The nail', text: "“Walt gave me a nail.”",
        fx: { flag: { s6e4Tack: 'nail' }, log: "Sun Sep 19. Tack called on the drive down. I told him Walt gave me a nail." },
        blocks: [
          { t: 'p', text: "“Walt gave me a nail,” he said." },
          { t: 'p', text: "He told it in order. A stoop in Westfield yesterday, and Walt handing him the float. Then the tailgate at ten to five, and the ashtray of the truck, and a sixteen-penny nail with a turn of blue tape on the shank. It was the one he had scratched a date into a slab with in August. Walt had put the date on the tape in carpenter’s pencil and kept it in the truck for a month." },
          { t: 'p', text: "“He say anything?”" },
          { t: 'p', text: "“He held it out.”" }
        ] },
      { tag: 'The birthday', text: "“My sister turned seventeen. She said ‘ok.’”",
        fx: { flag: { s6e4Tack: 'birthday' }, log: "Sun Sep 19. Tack called on the drive down. I told him about Nora's birthday, and then about the nail." },
        blocks: [
          { t: 'p', text: "“My sister turned seventeen today. I gave her a present. She looked at it and said ‘ok.’ I said, is that mine or yours. She said, ‘that’s *my* ok.’”" },
          { t: 'p', text: "“That’s a high mark,” Tack said. “I’ve had lower from generals.”" },
          { t: 'p', text: "Then he did not say anything. The screen door banged in Tennessee. A man who has sat out a great many silences can tell when one has something else in it, and Tack waited for the something else as he would have waited for a kettle." },
          { t: 'p', text: "“And Walt gave me a nail,” Wes said. “Yesterday. The one I wrote the date in the slab with, in August. He’d kept it in the truck. He put tape on it and wrote the date on the tape.”" },
          { t: 'p', text: "“He say anything?”" },
          { t: 'p', text: "“He held it out.”" }
        ] }
    ] },
    { t: 'p', text: "There was a pause on the line about as long as it takes a man to look at his own truck." },
    { t: 'p', text: "“A nail,” Tack said. “Keep it, Catcher.”" },
    { t: 'p', text: "He was gone. He did not explain it, and Wes did not need it explained, which was the reason Tack had not." },
    { t: 'if', cond: "(s['tack.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'tack.bond': 1 } } } ] },
    { t: 'p', text: "At the first light in Martinsville the phone moved on the seat, against the foil." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'mom', text: "Witness came up at dinner. Counsel asks about Witness. —T.", time: 'Sun 6:41 PM' }
    ] },
    { t: 'p', text: "Teddy had issued that title twice. The hostile one wore pearls, and he had cross-examined her in person in July with a yardstick. This was the other, who had a certificate from Regionals and had been coming through the Kincaid kitchen since before Teddy could read. Dani was Witness by text. She had earned it in open court." },
    { t: 'p', text: "He answered at the next light. He used capitals, because it was going into a file." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'wes', text: "Witness is preparing to be a witness. Mock trial. Tell Counsel.", time: 'Sun 6:44 PM' }
    ] },
    { t: 'card', kind: 'time', text: "9:50 PM" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Where I am: the alley behind your house. The engine is running.", time: 'Sun 9:50 PM' }
    ] },
    { t: 'p', text: "He went down the back stairs with the foil in one hand and a plastic fork from the kitchen drawer in the other. He passed nobody. The Saab was behind the dumpsters with its top up and its lights off, and a month of dust on the navy paint. He got in. She had the dome light switched off at the lamp, so that the door opened on the dark and shut on it." },
    { t: 'p', text: "She had on a white shirt with the cuffs turned back twice. She looked at the foil on his knee." },
    { t: 'p', text: "“Whose.”" },
    { t: 'p', text: "“Nora’s. Seventeen.”" },
    { t: 'p', text: "“Then I shall not refuse it.”" },
    { t: 'p', text: "He opened the foil on the armrest between them. The cake had gone a little flat on the drive, and the icing had taken the print of the foil. They ate it with the one fork, out of the wrapping, handing the fork across. She took the corner with the most icing on it and did not pretend that she had not. The engine ran. Somewhere in the house above them a toilet flushed, and a door shut, and nobody came to a window." },
    { t: 'p', text: "She had not said a word about Friday on the telephone last night. He had thought it might be a week." },
    { t: 'p', text: "She put the fork down on the foil. She looked straight ahead, at the windshield and the back of the house beyond it." },
    { t: 'p', text: "“I shouted at you on a porch,” she said. “I have not raised my voice since I was eleven. I do not propose to discuss it. I am telling you it is spent.”" },
    { t: 'p', text: "It was her ordinary voice. There was nothing held down under it. He had listened for that for ten days, as a man listens to an engine after a noise, and it was not there." },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "He looked at the back stairs he had just come down. He had come down them a good many times since August, and not often by himself." },
    { t: 'p', text: "“I’m done with doorways.”" },
    { t: 'p', text: "She turned her head. She looked at him for as long as she would have given a sentence that she meant to check. She did not say that she was glad. She did not say *good*, and she did not thank him. It was not a thing he had done for her to approve, and she did not make it one." },
    { t: 'p', text: "“That is yours to decide,” she said." },
    { t: 'set', fx: { flag: { s6FightLine: true, s6ShowStopped: true } } },
    { t: 'p', text: "Then she kissed him." },
    { t: 'p', text: "She was not careful about it. She came across the armrest and the cake, and her hand landed flat on his breastbone, with the weight of her arm behind it. He put his hand into her hair. The fork went off the foil into the footwell, and neither of them looked for it. She tasted of his mother’s icing. All last week there had been teeth in it, and a grievance. Tonight there was only her mouth, open and warm, and in no hurry to be anywhere else. Her hand closed in his shirt. Under her knuckles, through the pocket, there was a sixteen-penny nail." },
    { t: 'if', cond: "f.s6e4NailTold === true", then: [
      { t: 'p', text: "She knew what it was. She had had the whole of it on the telephone last night, the slab and the tape and the date. She let it lie." }
    ], else: [
      { t: 'p', text: "She did not ask what it was." }
    ] },
    { t: 'p', text: "It went on a long time. A car went by the mouth of the alley, and its lights crossed the roof lining and were gone, and she did not stop for it." },
    { t: 'p', text: "When it ended she did not go back to her own side. She stayed where she was, with her shoulder against his and her head a little down, and breathed. He kept his hand where it was, in her hair. It was the first time in ten days that he had touched her and had not been made to pay for it." },
    { t: 'p', text: "After a while she took hold of his left wrist and turned it to the light from the dash. The Hamilton said ten past ten. She looked at the second hand until she was sure of it." },
    { t: 'p', text: "“You wound it.”" },
    { t: 'p', text: "“Kitchen sink. Carmel.”" },
    { t: 'p', text: "“Mm.”" },
    { t: 'p', text: "She gave him his wrist back. She folded the foil over what was left of the cake, in thirds, and put it on the dash, and sat with him another half hour in the dark behind his own house. They talked about a school board, and about the Fed. Once she stopped in the middle of a sentence and looked at his mouth, and then she finished the sentence." },
    { t: 'p', text: "At twenty to eleven she put the car in gear and rolled it down to the mouth of the alley, and stopped there, forty yards short of the back door. She stated no reason, and there was no rule in it. It was only where she stopped." },
    { t: 'p', text: "He got out. He stood on the gravel until the Saab had turned up Jordan with its dust on. Then he walked back up the alley to the house, with icing on his thumb and the nail in his pocket. He did not look to see who was at the windows. Nothing he had done tonight had been done for a window." }
  ],
  next: 'monday_night'
});
