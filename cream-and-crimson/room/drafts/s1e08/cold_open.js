PART('cold_open', {
  title: "Forty, Forty-Two",
  location: "Briscoe Quad · the north stairs, then the Center Desk",
  time: 'Mon Nov 2, 2009 · 7:04 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'set', fx: { setStat: { 'wes.temper': 1, 'caroline.bond': 10, 'caroline.tension': 10, 'caroline.trust': 10, 'dani.bond': 10, 'dani.trust': 10, 'nora.trust': 10, 'wes.exposure': 9, 'wes.want': 10, 'hannah.bond': 10 } } },
    { t: 'card', kind: 'act', text: "Cold Open" },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Dani (5)', items: [
      { from: 'dani', text: "desk. now. dont run", time: '6:58 AM' }
    ] },
    { t: 'p', text: "Dani did not text before seven. She was on a prepaid plan and spent messages like a woman in a lifeboat spends water, and she had just spent one on four words. The last two were there because she knew him." },
    { t: 'p', text: "He took the north stairs two at a time, which was not running. It was a distinction he was prepared to argue." },
    { t: 'p', text: "At the third-floor landing he kept his eyes on the next flight. The square of linoleum under the window was still cleaner than the rest of the floor. He went by without looking at it, and knew he hadn’t looked, which came to the same thing." },
    { t: 'p', text: "The lobby at seven smelled of floor wax and of the first pan of dining-hall bacon. Miss Arlene was pushing her cart toward the swipe station with her eyes on the ceiling tiles. Trevor’s sign was still taped to the desk: ELEVATER FIXED. Trevor had since learned the word. Nobody had told the sign." },
    { t: 'p', text: "Dani was behind the desk in the interview blouse. It was the white one from Family Weekend, with the collar ironed, and she had pinned her hair up, most of it. She looked like somebody’s attorney. She also looked like she had been up since five, getting angry in stages." },
    { t: 'p', text: "The binder was open flat on the counter, and she turned it around to face him." },
    { t: 'p', text: "The left-hand page was 40, in label tape. The right-hand page was 42. On each of the three rings between them hung a small torn collar of paper, about the size of a fingernail." },
    { t: 'set', fx: { flag: { pageGone: true } } },
    { t: 'p', text: "“The original’s gone,” she said. “Somebody tore it out. Somebody who knew which page.”" },
    { t: 'p', text: "“And you want to know what gets me? I came down here to take it out *myself.* I got *dressed* for it.” She pulled at the blouse with two fingers, as evidence. “I was gonna walk it up to Okafor at eight-fifteen and say here, I’m the girl with the write-up, this is a page, you do something. I had a whole speech. I had a *close.*”" },
    { t: 'p', text: "“What was the close?”" },
    { t: 'p', text: "“Don’t. It was good. It had *custodian of records* in it.” She put both hands flat on the counter. “All weekend, Carmel. I went back and forth all weekend. I said I can’t be the girl who took a page out, and Saturday I’m standing on Kirkwood dressed like my nonna and I think, yeah I can. I can be that girl by Monday. And somebody beat me to it by a *day.*”" },
    { t: 'p', text: "She turned the binder back around and went down the weekend with her finger." },
    { t: 'p', text: "“It was there at six on Friday. I look every shift now. Saturday night and Sunday till noon, that’s Trevor. *Halloween.* He’d have signed in a guy dressed as a door.” Her finger stopped. “A pledge tells that house there’s a book on the twenty-fourth. So they got a week, and they sit on it. They wait for Trevor and they wait for a holiday. That ain’t a kid panicking. That’s somebody with a calendar.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“*Yes,* he says.” She was already in the drawer. She came up with the first-aid kit and took the tweezers out of it, and a desk envelope, and bent over the rings like a jeweler. Each collar came off whole. She dropped the three of them in the envelope and licked it, and wrote across the flap: *11/2/09, 7:11 AM, from rings, p. 41. D.C.* Then she held the pen out to him." },
    { t: 'p', text: "“Chain of custody. Shut up. It’s a real thing.”" },
    { t: 'p', text: "“I didn’t say anything.”" },
    { t: 'p', text: "“You were gonna be supportive. I could hear it coming.”" },
    { t: 'p', text: "He wrote *W.K.* beside her initials, and she checked it and shut the envelope in the lockbox with the lost keys. The lockbox key was on a lanyard around her neck. It was his lanyard. She had worn it since September over everything she owned, the blouse included." },
    { t: 'p', text: "“So here’s what’s left.” She tapped the counter once. “The one in your accounting book. That one. That’s the only one on God’s earth, for real this time.”" },
    { t: 'p', text: "The stairwell door opened. Tanner Hollis came out of it with a laundry basket against his hip and his chin on a box of Tide. He saw two people and an open binder, and he took the long way to the laundry room, around the back of the couches, eyes front." },
    { t: 'p', text: "Neither of them said his name. Dani followed him with her eyes the whole way across, pleasantly, as she watched a resident who had not yet come to the desk to report a key." },
    { t: 'p', text: "When the laundry-room door had shut she said, in the same low voice, “So. Eight-fifteen. I tell Okafor there’s a page missing. I don’t tell her there’s a copy. I report the copy, that’s write-up number two, and I’m folding towels at the SRSC by Thanksgiving.” She shut the binder on its hole. “So I got a hole I can talk about and a paper I can’t. That’s spoliation with extra steps.”" },
    { t: 'choice', id: 'e8m1_okafor', style: 'dialogue', prompt: "*Eight-fifteen. A supervisor with a file that has one page in it.*", options: [
      { tag: 'Ask', text: "“What do you need me to do?”",
        fx: { stat: { 'wes.asks': 1 }, flag: { okafor: 'asked' }, log: "Monday, 7:04 AM. Page forty. Page forty-two." },
        blocks: [
          { t: 'p', text: "“What do you need me to do?”" },
          { t: 'p', text: "She had been braced for a different sentence. He saw her put it down." },
          { t: 'p', text: "“Keep that book shut and keep it on you. Don’t put it down in a lounge. Don’t lend nobody your accounting.” She thought about it. “And be at the dock at five-thirty. I’m gonna need to yell, and I don’t want to do it at Kristen.”" },
          { t: 'p', text: "“Five-thirty.”" },
          { t: 'p', text: "“You asked that real nice, by the way. Month ago you’d have just stood there looking useful.”" }
        ] },
      { tag: 'Together', text: "“I’ll come with you.”",
        fx: { flag: { okafor: 'offered' }, log: "Monday, 7:04 AM. Page forty. Page forty-two." },
        blocks: [
          { t: 'p', text: "“I’ll come with you.”" },
          { t: 'p', text: "“No.” It was fond and it was immediate. “You walk in there, it’s the girl with the write-up and her boyfriend. That’s a whole other meeting. Stand in the hall if you want to stand someplace.”" },
          { t: 'p', text: "“Which hall?”" },
          { t: 'p', text: "“The one with the bedbug poster. You’ll like it. It’s got facts.”" }
        ] },
      { tag: 'Take it', text: "“You could give her the copy. Say I made it.”",
        fx: { stat: { 'dani.trust': -1 }, flag: { okafor: 'copy' }, log: "Monday, 7:04 AM. Page forty. Page forty-two." },
        blocks: [
          { t: 'p', text: "“You could give her the copy. Say I made it.”" },
          { t: 'p', text: "“On their Xerox? With my code?”" },
          { t: 'p', text: "She wasn’t angry. She was tired, and it was ten after seven, and he had just handed her one more thing to hold." },
          { t: 'p', text: "“Don’t jump on a grenade that ain’t even out of my pocket, Carmel. It’s rude.” She straightened the lanyard. “Dock. Five-thirty. Bring your regular face.”" }
        ] }
    ] },
    { t: 'p', text: "A girl in a towel turban came up to report that the third-floor dryer had eaten a dollar. Dani slid her the form and a pen without looking down, and the desk was a desk again." },
    { t: 'p', text: "“Go eat,” she told him. “And Carmel. You ran.”" },
    { t: 'p', text: "“You said not to.”" },
    { t: 'p', text: "“I said it ’cause you were gonna. I wanted it on the record I tried.”" },
    { t: 'p', text: "From the dining-hall doors he looked back once. She had the binder open again, to the same place, and she was pressing the two pages flat with the side of her hand. Forty, forty-two. It did not close up." },
    { t: 'if', cond: "f.okafor === 'offered'", then: [
      { t: 'beat', text: "Eight-fifteen." },
      { t: 'p', text: "He stood in the hall outside Residential Programs, beside a corkboard about bedbugs, and learned the life cycle. There was nothing to hear through the door. She came out at 8:37 with her collar still straight and her face shut, and she did not stop walking." },
      { t: 'p', text: "“Dock,” she said. “Five-thirty.” Her hand found his sleeve for one step on the way by, and let it go." }
    ] }
  ],
  next: 'post_mon'
});
