// S3E03 sly_dog — standard. e3c12_slydog: slyDog:true; slyReply 'laugh' | 'notcover' | 'three'. reid.radar does NOT move.
// Reid's line verbatim. He says "desk girl", never Dani's name; Kelsey's name is not said. Reid is likeable, wrong and not a fool.
// CHEATING RULE: Wes does not adopt the cover; nothing he does here is cover. Reid knows the flip-cup score from Wes's own S3E02 text (reidLol:'nice').
PART('sly_dog', {
  title: "Accounting Study Group",
  location: "Outside the SRSC · Law Lane",
  time: 'Fri Jan 22, 2010 · 3:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Reid Halloran came out of the SRSC as Wes was going in, which was how it went with Reid: a door opened, and there he was, already pleased to see you. He had a gym bag on one shoulder, his hair wet and combed back with his fingers, and a protein shake he was drinking the way a man takes medicine." },
    { t: 'p', text: "“Kincaid!” He lowered the shake. “My man. Look at the head on you.” He leaned in and looked, frankly delighted, at the bruise, which had gone purple in the middle and yellow round the edges and still had the faint printed curve of a panel seam across it. “Did somebody finally hit you?”" },
    { t: 'p', text: "“A volleyball.”" },
    { t: 'p', text: "“A *volleyball.*”" },
    { t: 'p', text: "“Co-rec. Intramurals. Wednesday nights.”" },
    { t: 'p', text: "Reid looked at him as if he had announced the discovery of a new continent. “Co-rec. Like, half girls.”" },
    { t: 'p', text: "“That’s the rule. Three and three.”" },
    { t: 'p', text: "“That’s the best idea anybody at this school has ever had. Who thought of that? I want to shake their hand.” He drank some of the shake, and made a face at it, and drank some more, because he had paid for it. “Wait. You got hit in the face by a ball in a co-rec league. In front of the girls.”" },
    { t: 'p', text: "“First point.”" },
    { t: 'p', text: "“The *first point.*” Reid put his free hand on his own chest. “Big man. That’s a rough month you’re having with freshmen. First you get smoked seven-nothing at cups, ‘she was nice about it,’ I remember, I *saved* that, and now the floor of Wildermuth.” He shook his head, admiring the scale of it. “Did you at least win?”" },
    { t: 'p', text: "“Two games to none.”" },
    { t: 'p', text: "“Then it doesn’t count. Nothing counts if you win. That’s the whole thing.” Reid said it lightly, but he believed it, the way he believed most of what he said lightly. “Don’t let them stick you in the back row. They’ll put you back there ’cause you’re tall and you look slow. You’re not slow. Make them use you at the net.”" },
    { t: 'p', text: "It was good advice. That was the trouble with Reid: half the time he was right, cheerfully and for free." },
    { t: 'p', text: "Then he glanced back at the doors, as if there might be somebody behind him he didn’t want overhearing, and stepped in closer, and dropped his voice. He did it like a man doing you a kindness." },
    { t: 'p', text: "“Care says you’ve got a new one. That’s, what, three since desk girl? *Accounting study group.* You sly dog. I should’ve thought of that.”" },
    { t: 'p', text: "A girl went past them into the building with a yoga mat under her arm. The door hissed behind her on its closer and shut. Out on Law Lane a campus bus went by with nobody standing, and stopped, and went on. Reid’s straw made the sound straws make at the bottom of a cup." },
    { t: 'p', text: "Reid grinned at him over it, enormously, the whole frank golden width of the grin." },
    { t: 'p', text: "“She was telling me at lunch. Very proper about it, like it was in the paper.” He shook his head, slowly, with real respect. “And I’m sitting there going, wait a minute. Wait a minute. Care’s home by half past ten. Tuesdays, Thursdays, half past ten, like a train. Nobody’s done with *accounting* at half past ten. So you do your hour. Very visible. Very responsible. The roommate’s there, everybody’s got a highlighter, my girlfriend’s vouching for you to half of Jordan Avenue without even knowing it. And then it’s half past ten on a Thursday and you’re free and clear and the whole world thinks you’re at the library.” He pointed at Wes with the cup. “That’s a guy with a calendar. I said that about you. I said it *last week.*”" },
    { t: 'choice', id: 'e3c12_slydog', style: 'dialogue', prompt: "*He has it completely upside down, and he is so pleased with it.*", options: [
      { tag: 'Easy', text: "Laugh, and let it lie.",
        fx: { flag: { slyDog: true, slyReply: 'laugh' }, log: "Reid thinks Wells is cover." },
        blocks: [
          { t: 'p', text: "He laughed. It was not hard. Reid’s face made it easy; Reid’s face had been making things easy for people for twenty years." },
          { t: 'p', text: "Reid clapped him on the shoulder, twice, with the hand that wasn’t holding the shake. “Say no more. I say no more. I’m a vault.” He mimed locking his own mouth and throwing the key over his shoulder toward the bike racks. “I’m a *vault,* man.”" }
        ] },
      { tag: 'Plain', text: "“It’s not cover.”",
        fx: { flag: { slyDog: true, slyReply: 'notcover' }, log: "Reid thinks Wells is cover." },
        blocks: [
          { t: 'p', text: "“It’s not cover,” Wes said. “It’s a study group. We study.”" },
          { t: 'p', text: "Reid winked at him. It was an enormous wink, a wink that used the whole side of his face, a wink you could have seen from the far end of a football field." },
          { t: 'p', text: "“*Course* it isn’t,” he said. “Course it isn’t. You study.” He nodded, gravely, to show that he would be saying this too, if asked, to anybody." }
        ] },
      { tag: 'Joke', text: "“Three’s high.”",
        fx: { flag: { slyDog: true, slyReply: 'three' }, log: "Reid thinks Wells is cover." },
        blocks: [
          { t: 'p', text: "“Three’s high,” Wes said." },
          { t: 'p', text: "“Is it? Hang on.” Reid tucked the cup into his elbow to free a hand and counted on his fingers, frowning, honestly trying. “Desk girl doesn’t count, she’s the baseline. So: the freshman, at cups. One. Whoever Care’s talking about. Two. Tanner says you put a bow tie on somebody named Herman at your exchange. Three — ”" },
          { t: 'p', text: "“Herman B is a dog.”" },
          { t: 'p', text: "“— and whoever was there Wednesday when you got your face done. Four.” Reid held up the four fingers and looked at them, and then at Wes, with something like awe. “*Four.* You’re right. Three’s low. I take it back. I’m going off Tanner, if the dog’s wrong that’s on Tanner.”" }
        ] }
    ] },
    { t: 'p', text: "He dropped the cup in the can by the bike racks without looking, and it went in. Things Reid threw went in. He hitched the bag up on his shoulder." },
    { t: 'p', text: "“Bring her by the house sometime,” he said. “Jordan. I mean it. We’ll do a thing. Care’ll be nice, she’s nice to everybody.” He was walking backwards already, toward the lot and the black Range Rover, still talking. “Don’t let them put you in the back row!”" },
    { t: 'p', text: "He meant all of it. That was the part Wes kept coming back to, standing in the doorway with the door against his shoulder. Reid meant every word. He was the easiest person in Bloomington to like, and he liked Wes, and he had looked at the whole thing, carefully, with a good mind, and arrived at the exact opposite of it, and was delighted." },
    { t: 'p', text: "*Care says.* That meant there had been a conversation, today, by daylight, over lunch somewhere on Jordan Avenue, in which he had been a topic; and that the desk had had him in order, filed and summarized and ready to be said lightly to a boyfriend, by noon." },
    { t: 'p', text: "Reid’s picture of him was stable, and convenient, and wrong, and Wes had not built a single board of it. He was not going to live in it either. He did not need to. There was nothing on Tuesday or Thursday nights that needed covering; there was a table and a legal pad and Lincoln with a thermos, and then there was a telephone, and none of that was anybody’s alibi." },
    { t: 'p', text: "He went in and showed his card at the desk and went up to run, and ran harder than he had meant to, for longer, on the track above the courts, with his forehead aching in time." }
  ],
  next: 'cut_tray'
});
