// S6E10 plain_account — "The Plain Account" — TIER-1 (sc 4; Group B; target ~2,000). DECISIONS THE WRONG RUMOR; S6E10-6; S6E10-B7.
// Tue Oct 26, 2010, 5:35 – 6:50 PM. Sigma Theta Rho: the fire escape in the wind, then her room. He walked straight from Wells (Ruth Ann).
// THE ACCOUNT (fixed wording for groups A and C; these facts and no others): he slept with a girl named Nicole the Friday of Homecoming,
//   before Piper said yes; he was not a good guy about it because he was having a bad night, and he let her think she would see him again;
//   last Friday she saw him at the Union with Caroline; they were sharing a coffee, and apparently she decided that meant they were together;
//   he lifted the cup at her and it was Caroline's cup (s6e9Nicole = cup, REAL save); an hour later he texted Nicole an apology, and her
//   roommate is using the text. VERBATIM: "So people are talking about me cheating from a night I was single on somebody I just had a coffee
//   with. I deserve the shit somewhat because I was a jerk, but you don't, so I'm going to push back on it harder than I would otherwise."
// c2 s6e10c2_telling (girl | rumor | jerk) -> s6RumorTold. c3 s6e10c3_badnight (her | mine | later) -> s6BadNight. Every option is TRUE.
// Fixed: s6PiperKnowsNicole; piper.spark +1 (< 30).
// KNOWLEDGE: Piper hears OF the text (capital, comma), never its words; she learns Nicole by first name only; her second "Okay." about
//   Caroline (the first was Wed Oct 20); "fight for the facts" is coined here (hers). She assumes "can't be with" means not at all.
// NEVER: a false sentence from Wes; the Saab, the steps, a kiss with Caroline; Piper angry, hurt, cold or a saint; the dinner.
PART('plain_account', {
  title: "The Plain Account",
  location: "Sigma Theta Rho · the fire escape",
  time: 'Tue Oct 26, 2010 · 5:35 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The wind had been going since morning and it had not let up. It had the trash cans over in the alley behind Sigma Theta Rho, and the ladder chain was ringing on its rail like a flagpole." },
    { t: 'p', text: "He had come in the front, as he did now, and wiped his feet. A girl on the stairs had said, “She’s cutting something, she’ll bite you,” and pointed up. He had knocked on the frame of the open door and said he needed ten minutes outside. Piper had looked at his face and taken the headphones off her neck." },
    { t: 'p', text: "She came out through the window after him in the gray station hoodie. The wind took her hair straight across her face. She got some of it out of her mouth and gave up on the rest." },
    { t: 'p', text: "“This better be good, Lambda. I’ve got a production cut due and the lights keep thinking about it.”" },
    { t: 'p', text: "Behind her the lamp in her room dipped and came back, as if it had heard." },
    { t: 'p', text: "He had walked eleven minutes into the wind from Wells with the whole of it in order. He still had to pick the first sentence." },
    { t: 'choice', id: 's6e10c2_telling', style: 'dialogue', prompt: "You said you would not lie to her. Ruth Ann said a hallway would get there first. Where do you start?", options: [
      { tag: 'Truth', text: "“Before you said yes there was a girl, and I wasn’t good to her.”",
        fx: { flag: { s6RumorTold: 'girl' }, log: "Tue Oct 26, the Sig Theta fire escape. I told Piper about the rumor myself. I started with the girl." },
        blocks: [
          { t: 'p', text: "“Before you said yes there was a girl,” Wes said, “and I wasn’t good to her.”" },
          { t: 'p', text: "Piper sat down on the sill with her back to her own room. She pulled her sleeves over her hands. “Okay. That’s a cold open. Go.”" },
          { t: 'p', text: "“There’s a story going around about it now. It’s got my whole name in it. I want you to have the real one before you get that one.”" }
        ] },
      { tag: 'Truth', text: "“There’s a thing going around with my name in it, and yours isn’t in it, and that’s the part I mind.”",
        fx: { flag: { s6RumorTold: 'rumor' }, log: "Tue Oct 26, the Sig Theta fire escape. I told Piper about the rumor myself. I started with the rumor." },
        blocks: [
          { t: 'p', text: "“There’s a thing going around with my name in it,” Wes said. “Yours isn’t in it. That’s the part I mind.”" },
          { t: 'p', text: "Piper sat down on the sill with her back to her own room. She pulled her sleeves over her hands. “I’m not in it. So it’s about a girl, and I’m not the girl.” She did not make a face about it. “Okay. Give me the real one first and the going-around one second. I want to hear how far apart they are.”" }
        ] },
      { tag: 'Truth', text: "“I was a jerk to somebody and it’s come back wearing the wrong face.”",
        fx: { flag: { s6RumorTold: 'jerk' }, log: "Tue Oct 26, the Sig Theta fire escape. I told Piper about the rumor myself. I started with what I did." },
        blocks: [
          { t: 'p', text: "“I was a jerk to somebody,” Wes said, “and it’s come back wearing the wrong face.”" },
          { t: 'p', text: "Piper sat down on the sill with her back to her own room. She pulled her sleeves over her hands. “The wrong face. So there’s a right face, and you’re about to show me.” She nodded at him. “Okay. Go. I’d rather get it from the jerk.”" }
        ] }
    ] },
    { t: 'p', text: "He told it standing, with one hand on the rail. The rail was cold and it hummed." },
    { t: 'p', text: "“Her name’s Nicole. She lives in Collins. I slept with her the Friday of Homecoming. That was before you said yes.”" },
    { t: 'p', text: "Piper’s eyes did not move off him." },
    { t: 'p', text: "“I wasn’t a good guy about it. I was having a bad night, and I let her think she’d see me again. I knew she wouldn’t.” He made himself go on at the same speed. “Last Friday she saw me at the Union with Caroline. We were sharing a coffee. Apparently she decided that meant we were together.”" },
    { t: 'p', text: "“That’s the story.”" },
    { t: 'p', text: "“That’s what’s under it. The story is that I cheated on my girlfriend with a girl from Collins. The girlfriend in it is a Kappa Rho who wears pearls. It’s all over Read. A friend of mine lives there, and she told me an hour ago.”" },
    { t: 'p', text: "“And you walked here.”" },
    { t: 'p', text: "“Yes. There’s two more things, and they’re both mine. She saw me see her, in the line. I lifted the cup at her, like you’d nod at somebody. It was Caroline’s cup.” The chain rang on the rail. “And about an hour after that I texted her an apology. I wrote it like a letter. Capital, comma. Her roommate’s got the text, and the roommate’s who’s telling it. So I started this. With the one decent thing I did all week.”" },
    { t: 'p', text: "He had the next part ready. He had put it together on Seventh Street with his head down, and he said it as he had built it." },
    { t: 'p', text: "“So people are talking about me cheating from a night I was single on somebody I just had a coffee with. I deserve the shit somewhat because I was a jerk, but you don’t, so I’m going to push back on it harder than I would otherwise.”" },
    { t: 'p', text: "Piper held up one finger out of her sleeve. She was not stopping him. She was holding the lap." },
    { t: 'p', text: "“Hang on. In order. Homecoming Friday. That’s the fifteenth.” She counted on the finger. “I said yes Sunday. Noon, with socks on. So Friday you were a free agent being a jerk.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“I had a rule about not asking. I had it that whole month. I’m not un-having it retroactively because I don’t like the date.” She put the finger down. Then she looked at him again, and this one landed on him. “Two days, though. You asked me twice two days after.”" },
    { t: 'p', text: "He did not dress it. “Yes.”" },
    { t: 'p', text: "“Huh.” She let that stand in the wind a second and did nothing else with it. “And the coffee. Sharing. One coffee.”" },
    { t: 'p', text: "“One.”" },
    { t: 'p', text: "“With Caroline. The friend you read with.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Okay,” Piper said." },
    { t: 'p', text: "It was the second time she had said that word about that name. The first had been six nights ago, with her eyes on a mixing board. She filed this one as she filed tire wear. It was a number, and it would matter later in the run." },
    { t: 'p', text: "“Bad night how?”" },
    { t: 'choice', id: 's6e10c3_badnight', style: 'dialogue', prompt: "*“Bad night how?”*", options: [
      { tag: 'Truth', text: "“The person I told you about on the first was somewhere I could see her, with somebody else.”",
        fx: { flag: { s6BadNight: 'her' }, log: "Tue Oct 26. Piper asked what kind of bad night. I told her: the person I'd warned her about, where I could see her, with somebody else." },
        blocks: [
          { t: 'p', text: "“The person I told you about on the first was somewhere I could see her,” Wes said. “With somebody else.”" },
          { t: 'p', text: "Piper nodded slowly. She had her chin down in the neck of the hoodie." },
          { t: 'p', text: "“Okay. That one I already had on the chart.” She did not say whose name was on the chart beside it. “So you went and found a girl who’d look at you. And she did, and you let her.”" },
          { t: 'p', text: "“Yes.”" }
        ] },
      { tag: 'Own it', text: "“It was mine. I handed it to somebody who hadn’t earned it.”",
        fx: { flag: { s6BadNight: 'mine' }, log: "Tue Oct 26. Piper asked what kind of bad night. I told her it was mine and I handed it to somebody who hadn't earned it." },
        blocks: [
          { t: 'p', text: "“It was mine,” Wes said. “I handed it to somebody who hadn’t earned it.”" },
          { t: 'p', text: "Piper looked at him for a while with her chin down in the neck of the hoodie." },
          { t: 'p', text: "“That’s the right owner,” she said. “I’m not asking what was in it. You didn’t make her night about why. You just made it bad. I get the difference.”" }
        ] },
      { tag: 'Not here', text: "“I’ll tell you. Not on a fire escape in this.”",
        fx: { flag: { s6BadNight: 'later' }, log: "Tue Oct 26. Piper asked what kind of bad night. I said I'd tell her, but not on a fire escape in a windstorm." },
        blocks: [
          { t: 'p', text: "“I’ll tell you,” Wes said. “Not on a fire escape in this.”" },
          { t: 'p', text: "A paper cup went up the alley at the height of her head. Piper watched it go." },
          { t: 'p', text: "“That’s a rain check,” she said. “I cash those. I’m not a person who forgets she’s holding one.”" },
          { t: 'p', text: "“I know.”" }
        ] }
    ] },
    { t: 'p', text: "She got her hair out of her mouth again. Something had occurred to her, and he watched it arrive. It was the chipped tooth first." },
    { t: 'p', text: "“You apologized with a comma and got indicted for it,” Piper said. “That’s the most you thing I’ve ever heard. Somebody else sends *hey sorry lol* and it dies on the couch. You punctuated. You gave them a document.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“I’m not laughing at her.” She had stopped. “Does she know there’s a me?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Then she’s having a worse week than I am.” She said it flatly, as a standing. “She thinks she got run over by a guy with a girlfriend in pearls. She doesn’t even have the right girlfriend to be mad at.”" },
    { t: 'p', text: "He noticed that she had made room for a girl she had never met. She had not noticed doing it." },
    { t: 'p', text: "“About the pushing back,” Piper said. “Don’t fight for my honor. It’s embarrassing. I’ve seen guys do it in parking lots and it’s never once been about the girl.” She stood up off the sill. “Fight for the facts. I like the facts. You’ve got good ones. Friday’s a fact. Sunday’s a fact. I’m a fact.”" },
    { t: 'p', text: "“You’re a fact.”" },
    { t: 'p', text: "“What’s it look like? Pushing back.”" },
    { t: 'p', text: "“I don’t know yet. Saying the true one to whoever’s got the other one.”" },
    { t: 'p', text: "“One at a time? That’s a lot of faces, Lambda. It’s a big school.”" },
    { t: 'p', text: "“Then I’ll start with the loud ones.”" },
    { t: 'p', text: "“That’s how you do it,” Piper said. “You don’t fix the field. You fix the car in front of you.” She considered him. “And my name goes in it. Not as a shield. As a fact. I’m not going to be the girl nobody mentions in her own boyfriend’s scandal. That’s a terrible credit.”" },
    { t: 'p', text: "“Your name goes in it.”" },
    { t: 'p', text: "“Good. I’m on *Facebook.* It’s been eight days.” The wind took the hood off her head and she caught it. “Okay. Inside. I can’t feel my ears and you’ve said all the sentences.”" },
    { t: 'set', fx: { flag: { s6PiperKnowsNicole: true } } },
    { t: 'card', kind: 'location', text: "Second floor back" },
    { t: 'p', text: "She left the door to the hall open. Somewhere down it Jo had a television going in another girl’s room, and a studio audience was laughing at something." },
    { t: 'p', text: "The laptop was on the desk with a waveform across it, stopped. Piper sat down on her bed against the wall, under the flag, and pulled her knees up. He took the desk chair. The lamp dipped again and steadied." },
    { t: 'p', text: "“It’s a promo,” she said, of the waveform. “Saturday overnight. The Halloween request hours, me and Milo on the board. Thirty seconds. I’ve cut it nine times, and in eight of them I sound like I’m selling a mattress.”" },
    { t: 'p', text: "“And the ninth?”" },
    { t: 'p', text: "“The ninth I sound like I want you to stay up. That’s the one. I just can’t find where I breathed.” She looked at the screen and then away from it, at him. “Can I tell you a thing? It’s small.”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Nobody’s ever done that. Come and told me the bad one about himself before I heard it.” She was picking at the cuff of the hoodie. “My whole family tells you after the race. You find out there was a fire in the pits when somebody’s already laughing about it at supper. My dad broke two ribs at a short track when I was eleven, and I heard it from the guy who drove his truck home.” She looked up. “You walked here in *this.* I’d have heard it by Thursday from some girl at dinner, and she’d have been so nice about it. I’d have had to sit there and be told. You took that off me. I didn’t know I wanted that taken off me.”" },
    { t: 'p', text: "He did not tell her it was nothing. It had not been nothing. He had walked the whole way down Seventh Street trying to find some way to leave the cup out of it, and there was none." },
    { t: 'p', text: "“I said I wouldn’t lie to you,” Wes said. “I thought that meant watching what I said. It turns out it’s mostly walking. Nobody told me how much walking was in it.”" },
    { t: 'p', text: "She laughed. It was the real one, with her head back against the wall, and it shook the flag." },
    { t: 'p', text: "“*Walking,*” Piper said. “That’s the letter of it. I told you I’d hold you to the letter. I didn’t know it came with mileage.”" },
    { t: 'p', text: "The lamp went out. So did the laptop’s cord light, and the hall, and the television. In the dark the whole house said *oh* on two floors. He heard Piper not move. Then everything came back on at once, and down the hall the audience was still laughing." },
    { t: 'p', text: "“It saved,” she said, looking at the screen. “It *saved.* I’m going to light a candle to somebody.”" },
    { t: 'if', cond: "(s['piper.spark'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'piper.spark': 1 } } } ] },
    { t: 'p', text: "She got up and put her hand flat on top of his head, as she did, and then left it there a second longer than she did. Then she took it back and sat down at the waveform." },
    { t: 'p', text: "“Go home. Wind your grandfather. Tell Teo I said the house can stop having meetings about me.” She had one side of the headphones on already. “And Lambda. If there’s a second story, I want that one from you too.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Yeah. I heard that.”" },
    { t: 'p', text: "He went down the front stairs and out into it. The streetlights on Jordan were out from the corner north, and there were limbs in the street. He had told her every fact he had been asked for. He had not been asked for the others, and he carried them home with him." }
  ],
  next: 'weather'
});
