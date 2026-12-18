// S6E10 a_horse — "A Horse" (sc 18; Group C; target ~1,300).
// SUN Oct 31, 2010, 5:30 - 11:02 PM. Lambda Nu, the back porch; his room (the desk); the TV room. Family only; Kaylee (5), Teddy (12), Nora (17): never near
//   last night in the prose (no cut from the library to a child; no echo). Piper is asleep (she is not at the house).
// Kaylee as a bee: a picture message from Brandi's phone (Clarksville, TENNESSEE per the ledger; the sheet's "Kentucky" is corrected: m11 *plain* reads
//   "best bee in tennessee."), one sibling's-eye sentence; then Tack's flip phone, ALL CAPS: HAPPY HALLOWEEN. KAYLEE IS A BEE. m11 s6e10m11_bee
//   (sting | plain) -> s6e10Bee. Tack by phone (plain; "Watch check." / "On."; the story: "What's the true one?" / "Worse. Nobody's telling it." / "Huh.");
//   "teach" unsaid; Tack not told "teach". Teddy (Ellen's phone; capitals; —T.): Jim Harbaugh; 236. m14 s6e10m14_teddy (gets | asks) -> s6e10Teddy.
// Nora (enV2): "u ready for nov 5." m12 s6e10m12_nora (ready | rules) -> s6e10Nora; nora.trust +1 (<35). REV-2: the place on his desk where the plate was;
//   the Hamilton wound at ten (stated). The Walking Dead premiere, AMC, 10 PM (only: a deputy, a hospital, a horse, a city); the house screams at the horse;
//   m13 s6e10m13_horse (him | sully) -> s6e10Horse; Juice: "You were ON a horse." Sully 261. 11:02 his jacket off the arm of the couch nobody sat on all day.
PART('a_horse', {
  title: "A Horse",
  location: "Lambda Nu · the back porch; the TV room",
  time: 'Sun Oct 31, 2010 · 5:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "By half past five the porch light was on and the bowl on the front steps was down to the candy nobody wanted, and Wes was on the back steps with his phone on his knee, because Sunday was the day the phone rang." },
    { t: 'p', text: "The first thing was a picture message from a number he had saved in February as ***Brandi (Kaylee)***. It took the phone a while." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Brandi (Kaylee)', items: [
      { from: 'Brandi', text: "[photo]", time: 'Sun 5:31 PM' }
    ] },
    { t: 'p', text: "Kaylee, on a porch in Clarksville, in a yellow-and-black striped suit with a stinger on the back and two antennae on a headband, glaring at the camera with her arms crossed, because one of the antennae had flopped over and she had clearly been told it was cute." },
    { t: 'p', text: "Then a second text, from a different phone, in the voice of a flip phone that had never once been taught lowercase." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Tack', items: [
      { from: 'tack', text: "HAPPY HALLOWEEN. KAYLEE IS A BEE.", time: 'Sun 5:33 PM' }
    ] },
    { t: 'choice', id: 's6e10m11_bee', style: 'phone', app: 'sms', thread: 'Tack', time: 'Sun 5:34 PM', prompt: "*KAYLEE IS A BEE.* One antenna down. Arms crossed.", options: [
      { tag: 'Sting', text: "*tell her i surrender.*", sms: "tell her i surrender.",
        fx: { flag: { s6e10Bee: 'sting' }, log: "Sun Oct 31. Brandi sent a picture of Kaylee as a bee and Tack texted it in capitals. I told him to tell her I surrender." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Tack', items: [
            { from: 'wes', text: "tell her i surrender.", time: 'Sun 5:34 PM' },
            { from: 'tack', text: "SHE SAYS OK.", time: 'Sun 5:39 PM' }
          ] }
        ] },
      { tag: 'Plain', text: "*best bee in tennessee.*", sms: "best bee in tennessee.",
        fx: { flag: { s6e10Bee: 'plain' }, log: "Sun Oct 31. Brandi sent a picture of Kaylee as a bee and Tack texted it in capitals. I told him best bee in Tennessee." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Tack', items: [
            { from: 'wes', text: "best bee in tennessee.", time: 'Sun 5:34 PM' },
            { from: 'tack', text: "SHE KNOWS.", time: 'Sun 5:39 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "Then the phone rang, which was the rest of Tack’s Sunday. Wes answered on the first ring. There was a screen door on the other end, and a porch, and somewhere a child objecting at length to an antenna." },
    { t: 'p', text: "“Watch check.”" },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "“Well. Go on, then.”" },
    { t: 'p', text: "Wes looked at the yard. There was a limb down from Tuesday along the back fence that nobody had cut up yet. “There’s a story going around,” he said. “About me. It isn’t true.”" },
    { t: 'p', text: "Tack let a car go by in Clarksville." },
    { t: 'p', text: "“What’s the true one?”" },
    { t: 'p', text: "Wes thought about it for as long as it took to be sure the answer was the answer." },
    { t: 'p', text: "“Worse,” he said. “Nobody’s telling it.”" },
    { t: 'p', text: "The porch boards creaked, three hundred miles of road away." },
    { t: 'p', text: "“Huh,” said Tack." },
    { t: 'p', text: "That was the whole of it. He did not ask which. He did not ask anything. In the background Kaylee said something about the stinger that had a lot of words in it, and Tack said, away from the phone, “I know it, baby,” and then, back to the phone, “Sunday, Catcher,” and was gone." },
    { t: 'p', text: "There was another thing Wes had not said to him. It was four words long and it was in his mouth for a second after the line closed. He had not said it in October either." },
    { t: 'p', text: "At 6:12 his mother’s phone texted him, which meant his brother had it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
      { from: 'mom', text: "Halloween = Teddy as Jim Harbaugh. Nobody gets it. —T.", time: 'Sun 6:12 PM' },
      { from: 'mom', text: "236.", time: 'Sun 6:12 PM' }
    ] },
    { t: 'choice', id: 's6e10m14_teddy', style: 'phone', app: 'sms', thread: 'mom', time: 'Sun 6:14 PM', prompt: "*Nobody gets it.* Teddy, twelve, two hundred thirty-six days out, in a costume nobody in Carmel gets.", options: [
      { tag: 'Gets it', text: "*colts. 95. captain comeback.*", sms: "colts. 95. captain comeback.",
        fx: { flag: { s6e10Teddy: 'gets' }, log: "Sun Oct 31. Teddy went as Jim Harbaugh and said nobody got it. I named the Colts and '95. He was pleased." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
            { from: 'wes', text: "colts. 95. captain comeback.", time: 'Sun 6:14 PM' },
            { from: 'mom', text: "CORRECT. Everyone on this street said Peyton. One lady said a mailman. You are the only one. —T.", time: 'Sun 6:15 PM' }
          ] }
        ] },
      { tag: 'Ask', text: "*which harbaugh. coach or quarterback.*", sms: "which harbaugh. coach or quarterback.",
        fx: { flag: { s6e10Teddy: 'asks' }, log: "Sun Oct 31. Teddy went as Jim Harbaugh and said nobody got it. I asked which Harbaugh. Quarterback. Obviously." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'mom', items: [
            { from: 'wes', text: "which harbaugh. coach or quarterback.", time: 'Sun 6:14 PM' },
            { from: 'mom', text: "QUARTERBACK. Obviously. —T.", time: 'Sun 6:15 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "Then Nora, on her own phone, from somewhere in the same house, at the same minute, as though the two of them had been sitting on the stairs handing devices back and forth." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
      { from: 'nora', text: "u ready for nov 5.", time: 'Sun 6:16 PM' }
    ] },
    { t: 'p', text: "Five days. Nora had a theory, and she had had it since a basketball game, and she had never once asked him to confirm it. She liked Caroline. She had said so in the way she said things she meant, which was by not saying anything more after." },
    { t: 'choice', id: 's6e10m12_nora', style: 'phone', app: 'sms', thread: 'nora', time: 'Sun 6:18 PM', prompt: "*u ready for nov 5.* Nora, seventeen, five days out.", options: [
      { tag: 'Ready', text: "*caroline has a list. i have a parking pass.*", sms: "caroline has a list. i have a parking pass.",
        fx: { flag: { s6e10Nora: 'ready' }, log: "Sun Oct 31. Nora asked if I'm ready for November 5. I told her Caroline has a list and I have a parking pass." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'wes', text: "caroline has a list. i have a parking pass.", time: 'Sun 6:18 PM' },
            { from: 'nora', text: "of course she has a list. ok. that's the right split.", time: 'Sun 6:20 PM' }
          ] }
        ] },
      { tag: 'Rules', text: "*not a couch not a fraternity. i remember.*", sms: "not a couch not a fraternity. i remember.",
        fx: { flag: { s6e10Nora: 'rules' }, log: "Sun Oct 31. Nora asked if I'm ready for November 5. I told her: not a couch, not a fraternity. I remember." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'wes', text: "not a couch not a fraternity. i remember.", time: 'Sun 6:18 PM' },
            { from: 'nora', text: "good. mom's going to ask you. say it exactly like that.", time: 'Sun 6:20 PM' }
          ] }
        ] }
    ] },
    { t: 'if', cond: "(s['nora.trust'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'nora.trust': 1 } } } ] },
    { t: 'p', text: "He went up at nine to change his shirt. The desk was the way he had left it: the Sheaffer, the lamp, a library book, and beside the Sheaffer a clean place in the dust the size and shape of a heavy glass plate, where for three days there had been one. It was in Speedway now, on Sixteenth Street, with a woman who would have washed it by hand and put it away in a cupboard where it lived." },
    { t: 'p', text: "He had driven it up there himself on Thursday, with a pudding on it, and not told anybody first. It had been the first errand he had ever run for Piper’s family. He looked at the clean place longer than a person looks at dust." },
    { t: 'card', kind: 'time', text: "10:00 PM · the TV room" },
    { t: 'p', text: "At ten he wound the Hamilton on the floor of the TV room with his back against the couch, twenty turns, while Rhett’s television showed an empty road." },
    { t: 'p', text: "The house had come down for it. There were men on the couch and men on the floor and men in the doorway, Sully in the good chair with his knee up on a cooler, Juice cross-legged on the rug, Gabe with a bowl of the bad candy from the front steps, Lincoln at the back with a notebook he did not open. Owen sat by the door, in case. Rhett had turned off every light in the room himself, one switch at a time, and announced each one." },
    { t: 'p', text: "It was a new show, and nobody knew anything about it except that it was about the dead. There was a sheriff’s deputy. There was a hospital. Gabe said, at the hospital, “Oh, no, no, no,” quietly, several times, like a man reading a bill. Dell had his hand over his eyes and was looking through his fingers in a way that defeated the purpose. Somewhere in the second half hour, when a thing that had been a person sat up, Lincoln said from the back, in his footnote voice, “On Tuesday, are they registered?” and Gabe said, “In Chicago,” and Rhett said “*Shh,*” with his whole body." },
    { t: 'p', text: "Then there was a horse." },
    { t: 'p', text: "It was a good horse. It was standing in a field, and the deputy went to it, and got on it, and turned it toward a city, and every man in that room knew, the way people know in theaters, exactly what a city was going to mean. The room began to make a sound." },
    { t: 'choice', id: 's6e10m13_horse', style: 'action', prompt: "A man on a horse, riding toward a city. Fourteen men on the floor of a dark room, and one of you is about to lose his dignity.", options: [
      { tag: 'Him', text: "It’s you. You scream at the horse.",
        fx: { flag: { s6e10Horse: 'him' }, log: "Sun Oct 31. The Walking Dead premiered. The deputy rode a horse toward the city and I screamed at the horse. Not with dignity." },
        blocks: [
          { t: 'p', text: "It came out of him before he could do anything about it. “*Don’t take the horse in there.*” It was not dignified. It was loud and it cracked a little in the middle and it was directed at a horse." },
          { t: 'p', text: "The room turned around, every head, and looked at him on the floor in the dark. Sully began to laugh so hard the cooler moved." }
        ] },
      { tag: 'Sully', text: "It’s Sully. Let Sully have it.",
        fx: { flag: { s6e10Horse: 'sully' }, log: "Sun Oct 31. The Walking Dead premiered. The deputy rode a horse toward the city and Sully screamed at the horse. He blamed his knee." },
        blocks: [
          { t: 'p', text: "It was Sully. It came out of the good chair at a pitch nobody had heard Sully reach. “*NOT THE HORSE.*”" },
          { t: 'p', text: "The room turned around, every head, and looked at him. Sully put a hand on his knee. “That was the knee,” he said. “The knee did that.” Nobody believed the knee." }
        ] }
    ] },
    { t: 'p', text: "Juice had twisted around on the rug. He looked up at Wes in the dark, at the man the chapter had voted the Old Spice Guy of record not twenty-four hours ago, and said, with real betrayal, “You were *ON* a horse.”" },
    { t: 'if', cond: "f.s6Costume === 'horse'", then: [
      { t: 'p', text: "“It was a broom,” Wes said. “It was Teo’s broom.”" },
      { t: 'p', text: "“It *counted,* Kincaid.”" }
    ] },
    { t: 'p', text: "At the commercial Sully got up, with his knee, and went to the kitchen. When he came back he did not say anything, and he did not slide his phone over. He had written it on the board by the kitchen door, under yesterday’s, in the same marker: ***261.*** Wes saw it through the doorway. He lifted his chin at it. Sully lifted his back." },
    { t: 'p', text: "At two minutes past eleven the show was still going and the horse was still in it. Wes got up off the floor. His jacket was over the arm of the couch, the arm by the window, where he had dropped it that afternoon and where it had stayed, because nobody had sat on that arm all day." },
    { t: 'p', text: "He picked it up. Nobody asked where he was going. He went out the front door, past the bowl with three pieces left in it, and down Jordan toward Seventh, to meet a person coming out of a newsroom." }
  ],
  next: 'not_you'
});
