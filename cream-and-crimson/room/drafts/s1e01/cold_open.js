PART('cold_open', {
  title: "State Road 37",
  location: "Wes’s Honda Accord · State Road 37 southbound, north of Bloomington",
  time: "Wed Aug 26, 2009 · 7:52 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'set', fx: { setStat: {
      'wes.temper': 2, 'wes.temperFloor': 2, 'wes.politics': 0, 'wes.rep': 0, 'wes.want': 0, 'wes.exposure': 1, 'wes.grades': 6, 'wes.asks': 0,
      'caroline.bond': 0, 'caroline.tension': 0, 'caroline.trust': 0, 'caroline.ledger': 0,
      'dani.bond': 0, 'dani.trust': 0, 'hannah.bond': 4, 'nora.trust': 6, 'reid.radar': 2,
      'isaiah.bond': 0, 'lincoln.bond': 0, 'fatherSon': 5, 'otr.played': 0
    } } },
    { t: 'p', text: "A right hand on a steering wheel, at two o’clock, loose. The knuckle of the little finger sat lower than the others, flat where it should have been round, like a step somebody had sanded down. The left hand held ten o’clock, and on that wrist a steel field watch rode a leather strap gone soft as a dish towel, its crystal scuffed in the way that takes decades. It was too old for the wrist it was on. It said 7:52, and it was right." },
    { t: 'p', text: "The car was a silver 1999 Honda Accord with a hundred and sixty thousand miles on it, inherited from Maggie through Connor, smelling of warm vinyl and a French fry nobody had ever found. State Road 37 ran south through corn as tall as a man and the low sun came in flat across the passenger side, where his sister had her feet on the dash." },
    { t: 'p', text: "Nora was sixteen and had his phone. She had taken it out of the cup holder somewhere around the Martinsville stoplights, without asking, and had been doing something to it ever since with the focus of a bomb tech." },
    { t: 'p', text: "“What are you doing.”" },
    { t: 'p', text: "“Improving you.”" },
    { t: 'p', text: "“Is it in Settings?”" },
    { t: 'p', text: "“Everything is in Settings, Wesley. That’s what Settings is.” She did not look up. “Watch the road. You’re drifting toward a soybean.”" },
    { t: 'p', text: "He was not drifting. He was doing sixty-one in a fifty-five with both hands on the wheel, which his siblings treated as a medical condition. The radio was on low: NPR, the Indianapolis station handing off to the Bloomington one without either of them noticing, the same calm national voice the whole way down." },
    { t: 'p', text: "The voice said that Senator Edward M. Kennedy of Massachusetts had died late last night at his home on Cape Cod, after a fifteen-month fight with brain cancer. He was seventy-seven. He had served in the Senate for nearly forty-seven years, and he was the last of the Kennedy brothers." },
    { t: 'p', text: "Wes turned it up half a notch." },
    { t: 'p', text: "Nora lowered the phone and looked at him over it. “You’re the only eighteen-year-old in Indiana who turns *up* public radio.”" },
    { t: 'p', text: "“I’m the only eighteen-year-old in Indiana with you in the car. I need a second adult voice.”" },
    { t: 'p', text: "She listened anyway, which was how Nora agreed with you. Archival tape: a Boston vowel on a microphone forty years ago, applause like rain on a carport." },
    { t: 'p', text: "“Was he good?” she said." },
    { t: 'p', text: "Wes thought about it, because she had asked it like a real question, and she would know if he didn’t. “He was there a long time,” he said. “People confuse those.”" },
    { t: 'p', text: "“Wow. Put that on a mug.” But she was quiet after it, and she let the radio keep talking." },
    { t: 'p', text: "In the rearview mirror, three car lengths back at precisely the distance the driver’s-ed manual recommends, came the family Odyssey. His mother drove it with a clipboard on the dash, which meant there was a plan and the plan had sub-points. His father sat in the passenger seat with reading glasses pushed up into his hair, saying something mild that made her laugh without taking her eyes off the road. In the back, Teddy had his whole face pressed against the side window, flattened into a pink starfish, and when he saw Wes looking in the mirror he licked the glass." },
    { t: 'p', text: "Wes lifted two fingers off the wheel. Teddy went berserk." },
    { t: 'p', text: "“They can see you doing that,” Nora said. “You realize they can see you doing everything. It’s a mirror. You’ve been under surveillance since Carmel.”" },
    { t: 'p', text: "“Mom wanted to caravan.”" },
    { t: 'p', text: "“Mom wanted to chaperone a car. And you drive like a hearse.”" },
    { t: 'p', text: "“I drive like a person carrying a lamp Mom wrapped in four towels.” The lamp was in the back seat, belted in. Their mother had taken her first personal day in six years for this, and written Nora and Teddy a note excusing them both for a family milestone." },
    { t: 'p', text: "“Okay. Done.” Nora held the phone up between them like a magician showing the card. “Don’t freak out. It cost ninety-nine cents and it’s on your iTunes, so consider it a tax.” She pressed something." },
    { t: 'p', text: "Out of the little speaker came a guitar: the opening of “Mr. Brightside,” that bright, nervous, eight-bar riff that every kid at Carmel High had screamed along to at every dance since seventh grade, small and tinny over the engine and the dead senator." },
    { t: 'p', text: "“It’s me,” she said. “When I call. So you have to think of me every time you don’t pick up.”" },
    { t: 'p', text: "He let it play all the way to where the drums came in. He did not tell her to change it. She noticed that he didn’t, and pretended not to, and pressed the phone face-down against her knee." },
    { t: 'p', text: "Bloomington was twenty miles out, and then fifteen. The land started to fold. The corn gave up and the woods came in, and the road began to cut through hills instead of going over them, so that on either side the rock stood up in pale gray walls, stacked in layers like a cake somebody had sliced with a shovel." },
    { t: 'p', text: "Nora watched them go by. Then, to the window, as if it had just occurred to her and had not been in her mouth since Indianapolis:" },
    { t: 'choice', id: 'c00_nora', style: 'dialogue', prompt: "“So who are you going to be down there?”", options: [
      { tag: 'Deflect', text: "“Same guy.”",
        fx: { log: 'Told Nora he’d be the same guy in Bloomington.' },
        blocks: [
          { t: 'p', text: "“Bummer for them,” Nora said, and put her feet back up where they had been, which was a kind of forgiveness." }
        ] },
      { tag: 'Joke', text: "“Somebody who majors in accounting.”",
        fx: { stat: { 'wes.want': -1 }, log: 'Joked to Nora that he’d be an accounting major.' },
        blocks: [
          { t: 'p', text: "“That’s not a person,” she said. “That’s a punishment.” She said it lightly, and then she looked at him a second longer than the joke needed, and he kept his eyes on the road." }
        ] },
      { tag: 'Truth', text: "“Who are you going to be up there?”",
        fx: { stat: { 'nora.trust': 1 }, log: 'Asked Nora who she was going to be without him at home.' },
        blocks: [
          { t: 'p', text: "Nora turned from the window and looked at him. It was not a long look. It did not need to be." },
          { t: 'p', text: "“Nobody’s asked me that,” she said." },
          { t: 'p', text: "Then she heard herself and reached for the nearest exit, which was always a joke. “The only child. Finally. Teddy doesn’t count, he’s basically a golden retriever with a library card. I’m getting your room. I’m painting it black. I’m going to develop film in your closet and it’s going to smell like vinegar forever and Mom’s going to have to let me, because she’ll be sad.”" },
          { t: 'p', text: "“The closet has a vent.”" },
          { t: 'p', text: "“I know,” she said. “I checked.”" }
        ] }
    ] },
    { t: 'p', text: "A green sign went by: BLOOMINGTON, and an arrow. Nora was looking at the rock again." },
    { t: 'p', text: "“Maggie says nobody down there knows anything about anybody,” she said. “She says that’s the whole point of college.”" },
    { t: 'p', text: "He did not answer right away. The road climbed through one more cut, gray stone close enough on both sides to touch, and came out into the light." },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "It was the one she knew. She nodded at the window. Behind them, the Odyssey put on its blinker a full quarter mile before the exit, because it was being driven by a woman who believed that signaling was a moral act." },
    { t: 'p', text: "They came in off the bypass past a Kroger and a church marquee that said WELCOME BACK STUDENTS / GOD KNOWS YOUR SCHEDULE TOO, and then the town gave way to the university all at once, red brick and more of that pale stone, trees that had been big for a hundred years. On Seventeenth Street a kid in a crimson volunteer shirt was waving cars into the stadium lot with two foam fingers like he was landing a plane." },
    { t: 'p', text: "Past the stadium the Briscoe towers stood over the asphalt, and in every window, it seemed, somebody’s mother was already holding a curtain rod." },
    { t: 'p', text: "Wes parked. The Odyssey parked beside him, crooked, and his mother was out with the clipboard before the engine had stopped ticking. Teddy came out of the sliding door like something fired from it, wearing one shoe." },
    { t: 'p', text: "Nora didn’t move. Neither did he, for a second. The windows were down and the lot was loud with August: dollies rattling over speed bumps, a father shouting “*Pivot*,” and from six places at once (four car stereos with the doors flung wide, a boombox on a Rubbermaid bin, an iPod dock on the roof of a Jeep) the same song, a half-beat out of sync with itself, rolling across the lot like a stadium wave: Miley Cyrus, hopping off the plane at LAX." },
    { t: 'p', text: "“Oh no,” Nora said, delighted. “Oh, this is going to be so bad for you.”" },
    { t: 'p', text: "Wes put the phone in his pocket. It was warm from her hand. He got out and stood up into the noise. The lamp could wait." },
    { t: 'card', kind: 'act', text: "CREAM & CRIMSON" }
  ],
  next: 'movein_dock'
});
