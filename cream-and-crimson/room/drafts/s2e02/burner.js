PART('burner', {
  title: "Columbus Cares",
  location: "Phi Lambda Nu · the bunker",
  time: 'Sat Dec 12, 2009 · 9:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Sully was sitting up on the cot with the Army blanket over his knees and the FLOOR Tupperware open in his lap. The masking tape on the lid was in Wes’s mother’s hand. *Do not let Sullivan count these.* Tack was in the folding chair with his boots on the milk crate, counting them for him." },
    { t: 'p', text: "“Nine.”" },
    { t: 'p', text: "“I fell asleep at a party,” Sully said, around a buckeye. “I’m *nineteen.* It’s a medical marvel.”" },
    { t: 'p', text: "Nobody answered that. The plastic horse stood on the blanket by his knee, facing the door. He ate another one." },
    { t: 'p', text: "“Ten.”" },
    { t: 'p', text: "“You don’t gotta *announce* ’em.”" },
    { t: 'p', text: "“Eleven. That’s the lid.” Tack leaned over and put it on. “Go on up to the couch. Take the dog. He’s had a long week too.”" },
    { t: 'p', text: "Sully went, in his socks, with the blanket round his shoulders and the horse in his fist. He got past the man in the doorway by turning sideways. He did not make a joke about it, and that was how Wes knew to look at the doorway." },
    { t: 'p', text: "Brick had been standing there since before Wes came down. He had his hood up and the LG in his fist. He came in now and turned the phone round." },
    { t: 'phone', app: 'sms', owner: 'brick', thread: 'G', items: [
      { from: 'G', text: "you said they wouldn't care. columbus cares. we'll talk about 2007 in the new year.", time: 'Sat 6:41 PM' }
    ] },
    { t: 'p', text: "“So he sent something,” Brick said. “So Ohio jumped. So now he knows I was lying to his face for a month.”" },
    { t: 'p', text: "He was not scared. Wes had seen him scared, on an empty keg in November, and this was worse. He was clear." },
    { t: 'p', text: "“I’m going upstairs. I’m telling Colin. All of it, the hospital, ’07, the texts. Tonight. Before *he* does.”" },
    { t: 'p', text: "Tack did not get up." },
    { t: 'p', text: "“Sit down.”" },
    { t: 'p', text: "“Tack—”" },
    { t: 'p', text: "“Colin found out Monday the national’s got a file open on one pledge and a clock on the charter. Friday he put a hat on this one’s head and called it religion. You want to hand him a covered-up hospital run the week of finals, so you can sleep?”" },
    { t: 'p', text: "“So he hears it from *me.*”" },
    { t: 'p', text: "“He’s going to. January. First Monday back. Standing up, with this one standing next to you. That’s what was said in November.” Tack took a seed out of his shirt pocket and looked it over. “A man don’t move a date ’cause he got a scary text.”" },
    { t: 'p', text: "Brick looked at Wes. So did Tack, for once. The clock radio was going, low, on the shelf above the cot. It was the Drive-By Truckers, “Outfit.” A father was giving his son a list." },
    { t: 'choice', id: 'e2m5_january', style: 'dialogue', prompt: "*It is Brick’s to tell. That was the deal you made in November.*", options: [
      { tag: 'Hold the date', text: "“January. I’ll be standing there. I said so.”",
        blocks: [
          { t: 'p', text: "“January,” Wes said. “I’ll be standing there. I said so.”" },
          { t: 'p', text: "“Yeah.” Brick breathed out through his nose. “You said.”" },
          { t: 'p', text: "The box the alternator had come in was on the end of the workbench, by a wreath of bay leaves that nobody had moved. Brick looked at it, and kept the phone in his hand." }
        ] },
      { tag: 'His call', text: "“If you need it to be tonight, I’ll walk up with you tonight.”",
        blocks: [
          { t: 'p', text: "“If you need it to be tonight,” Wes said, “I’ll walk up with you tonight.”" },
          { t: 'p', text: "Brick looked at him a long time. Upstairs somebody ran a tap, and the pipe over their heads ticked." },
          { t: 'p', text: "“…No. Kentucky’s right.” He rubbed the cauliflower ear with the flat of his hand. “I just wanted somebody to offer.”" },
          { t: 'p', text: "“There,” Tack said. “He offered. Sit.”" }
        ] },
      { tag: 'Defer', text: "Say nothing. Look at Tack.",
        blocks: [
          { t: 'p', text: "Wes looked at Tack." },
          { t: 'p', text: "“Don’t look at me, Catcher. Ohio took your vote Monday. This one they can’t.”" },
          { t: 'p', text: "Wes did not use it. The radio went on down its list. After a while Brick said, to the phone, “January,” the way you read a price off a tag, and Tack said, “There it is.”" }
        ] }
    ] },
    { t: 'set', fx: { setStat: { 'strickland.grudge': 13 }, flag: { brickBlown: true, burnerSeen: true } } },
    { t: 'p', text: "Brick sat down on the alternator crate. He got the text up one more time and read it with his lips." },
    { t: 'p', text: "“‘In the new year.’” He turned it over. “He’s giving *me* till January too.”" },
    { t: 'p', text: "“Then everybody’s got the same deadline,” Tack said. “That’s almost Christian.”" },
    { t: 'p', text: "Nobody had anything else. The song on the radio got to the end of its list. Brick put the phone in the alternator box, on the end of the workbench, and shut the lid on it. He did it carefully, the way you put up a thing that is loaded." },
    { t: 'p', text: "He got as far as the door." },
    { t: 'p', text: "“You see him today?” Tack had his eyes on the dark television. “At the game?”" },
    { t: 'p', text: "“I don’t know. Maybe. A coat.”" },
    { t: 'p', text: "“He see your people?”" },
    { t: 'p', text: "Wes thought about a pretzel. His father had torn the paper down on it for an eleven-year-old, in the middle of a concourse, where anybody could see." },
    { t: 'p', text: "“…I don’t know.”" },
    { t: 'p', text: "“Mm.” Tack cracked the seed. “Find out which, before the nineteenth.”" }
  ],
  next: 'dani_sun'
});
