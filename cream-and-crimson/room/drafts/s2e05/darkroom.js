PART('darkroom', {
  title: "Weather",
  location: "Wes’s room · the den · the basement darkroom and its stairs · Carmel",
  time: 'Mon Dec 21, 2009 · 12:10 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was on his bed at noon with the Morrow open on his knees, because he had been told to read faster and he did not like being told twice. Page two hundred and something. The bus transfer from Madison stood up out of it like a tongue. The phone went on the blanket beside him." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
      { from: 'IMMY (FOOTNOTES)', text: "footnote to thursday: “tonight? you.” i've checked it against the other sources. it holds.", time: 'Mon 12:10 PM' },
      { from: 'IMMY (FOOTNOTES)', text: "also you have my caulaincourt. p. 212 is where he starts lying. tell me if you catch it.", time: '12:10 PM' }
    ] },
    { t: 'p', text: "He was on page 209. He read three pages faster than he had read anything since finals, and found it: a night on which nobody in the army could have slept, written up by a man who wanted it on the record that the emperor had." },
    { t: 'choice', id: 'e5m5_immy', style: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', time: '12:19 PM', prompt: "*She has cited him. In lower case.*", options: [
      { tag: 'History', text: "“212. he says the emperor slept. nobody slept.”", sms: "212. he says the emperor slept. nobody slept.",
        fx: { flag: { immyReply: 'history' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
            { from: 'IMMY (FOOTNOTES)', text: "good. you may keep it till the 11th.", time: '12:21 PM' }
          ] },
          { t: 'p', text: "It was a grade. He knew one when he got one." }
        ] },
      { tag: 'Flirt', text: "“which other sources”", sms: "which other sources",
        fx: { flag: { immyReply: 'flirt' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
            { from: 'IMMY (FOOTNOTES)', text: "a girl has footnotes, kincaid.", time: '12:22 PM' }
          ] },
          { t: 'p', text: "He laughed at the ceiling. In a kitchen in Madison, presumably, somebody had typed that and not smiled, on principle." }
        ] },
      { tag: 'Both', text: "“i’ll trade you p. 212 for the sources”", sms: "i'll trade you p. 212 for the sources",
        fx: { flag: { immyReply: 'both' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
            { from: 'IMMY (FOOTNOTES)', text: "no deal. read faster.", time: '12:20 PM' }
          ] },
          { t: 'p', text: "He read faster." }
        ] }
    ] },
    { t: 'p', text: "The thread went quiet after that, the way a seminar goes quiet when the person who runs it has stopped talking and expects you to have something. He left the transfer at 212." },
    { t: 'card', kind: 'location', text: "The den · 8:00 PM" },
    { t: 'p', text: "Teddy had the schedule taped to the inside of a cabinet door, so that it could be consulted and then hidden from the room, like a bar in a cartoon. He was on the couch under the Colts throw with his feet in Wes’s lap and then, as Wes sat back, on Wes’s shins." },
    { t: 'p', text: "“They’re five and five.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“Tomorrow’s Loyola of Maryland.” He said the name the way you would say the name of a dog that had bitten you. “That’s not a place. I looked. It’s a college *in* a place. I don’t like it.”" },
    { t: 'p', text: "“It’s a home game.”" },
    { t: 'p', text: "“Kentucky was a home game.”" },
    { t: 'p', text: "There was no answer to that, and Wes did not try one. It was the Sunday call, made in person, a day late, with feet. Teddy laid out the Loyola roster from memory, as far as he had been able to find it, which was not far, and said what he thought of each name, which was not much. Then he took his feet back to show this was serious." },
    { t: 'p', text: "“You’ll listen with me. On the radio. In here.”" },
    { t: 'p', text: "“Sure. We’ll listen.”" },
    { t: 'p', text: "Teddy nodded once and put his feet back. It was settled. Wes said it the way you say a thing that is obviously going to happen, and did not think about it again." },
    { t: 'card', kind: 'location', text: "The basement · 8:40 PM" },
    { t: 'p', text: "Four birdhouses sat on the shelf by the furnace where they had sat for years, painted once and never hung. Past them, over the darkroom door, the red bulb was on. He knocked twice, the family knock, and was told to come in if he was coming in, and to shut it." },
    { t: 'p', text: "Inside it was red and close and smelled like a salad dressing that had gone to graduate school. Nora and Lincoln stood elbow to elbow at the trays, in the posture of two people who had each found, in a basement in Indiana, the only other one." },
    { t: 'p', text: "“Stop bath,” Nora was saying, “is vinegar with ambitions.”" },
    { t: 'p', text: "“In digital,” said Lincoln, “we have *undo.*”" },
    { t: 'p', text: "“That’s why your pictures don’t mean anything.”" },
    { t: 'p', text: "“They mean it very quickly.”" },
    { t: 'p', text: "She snorted. Then she handed him the tongs. Wes stood by the door and saw it happen and kept his face still. Nobody held the tongs. He had asked to hold them once, at Thanksgiving, and been refused on the grounds that he agitated with feeling." },
    { t: 'p', text: "On the lid of the toilet in the corner, which the darkroom had been built around and which nobody used, there was a contact sheet lying face down with a grease pencil on top of it, the way you put a paperweight on a letter you have not decided to send. It stayed face down. He did not look at it twice." },
    { t: 'p', text: "Lincoln lifted a print out of the fixer and let it drip, and then turned to the two of them with the tongs held upright, like a man about to give a toast with a fork." },
    { t: 'p', text: "“I have a formal request.”" },
    { t: 'p', text: "“Here we go,” said Nora." },
    { t: 'p', text: "“I would like to photograph Christmas. In color. The orange. The stockings. The tree, in its order.” He had been told about the order, it was clear, at length, by somebody small. “I am told that it is a narrative. I would like to document the narrative. I will not use the flash in church.”" },
    { t: 'choice', id: 'e5m6_camera', style: 'dialogue', prompt: "*Two photographers, one Christmas.*", options: [
      { tag: 'Yes', text: "“Yes. All of it.”",
        fx: { flag: { lincolnXmas: 'yes' } },
        blocks: [
          { t: 'p', text: "“Yes,” Wes said. “All of it. Shoot the whole thing.”" },
          { t: 'p', text: "Lincoln inclined his head. “Then I will be thorough.”" },
          { t: 'p', text: "Nora said nothing, and turned the print in her tray face down, and back up again, and that was her opinion." }
        ] },
      { tag: 'Her beat', text: "“Ask Nora. It’s her beat.”",
        fx: { flag: { lincolnXmas: 'nora' } },
        blocks: [
          { t: 'p', text: "Lincoln turned, tongs up, and asked her. He asked it formally, the whole request again, word for word, which took a while and which she let him finish." },
          { t: 'p', text: "Nora looked at her brother for one second, as at a person who had done something on purpose." },
          { t: 'p', text: "“You shoot color,” she told Lincoln. “Fine. Stay out of my light.”" },
          { t: 'p', text: "“Where is your light?”" },
          { t: 'p', text: "“Wherever I’m standing.”" },
          { t: 'p', text: "Lincoln wrote that down, later, upstairs. Wes saw the notebook." }
        ] }
    ] },
    { t: 'p', text: "Nora rocked the tray. She did not look up from it. In the red, the side of her face was a thing in a photograph already." },
    { t: 'p', text: "“You’re in a good mood.”" },
    { t: 'p', text: "“Am I?”" },
    { t: 'p', text: "“You were on the phone till two.”" },
    { t: 'p', text: "He took a second with that. “…Walls are thin.”" },
    { t: 'p', text: "“Walls are fine. You laughed.” The image was coming up under the liquid, gray out of white, somebody’s hands. “It’s a different one than the Hysteria one. I’m just saying I can hear the difference.”" },
    { t: 'p', text: "The Hysteria one was in a box in this room, printed: him with his head back and Teddy on his shoulders. *First one since,* she had said, when she showed it to him. She had wanted proof." },
    { t: 'p', text: "She did not ask who. She lifted the print with her fingertips, at the very corner, where it would not show, and slid it into the stop bath, and that was the end of the subject, for now, in the way that the end of a subject is for now with Nora." },
    { t: 'card', kind: 'location', text: "The basement stairs · 9:15 PM" },
    { t: 'p', text: "They went up together, him first, Lincoln behind, the red light showing under the darkroom door below them in a thin line on the concrete. Above was the kitchen, and the dishwasher running, which Lincoln had photographed again before dinner with the door open, mid-cycle, against advice." },
    { t: 'p', text: "On the fourth step Lincoln stopped. Wes felt it rather than heard it and stopped too, and turned round. Lincoln was standing with one hand on the rail, two steps down, so that for once they were eye to eye." },
    { t: 'p', text: "“I am a guest,” Lincoln said. “A guest should not say this. I will say it once.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Your sister watches you like you are weather.”" },
    { t: 'p', text: "The dishwasher changed cycles overhead with a clunk, and began something new." },
    { t: 'p', text: "“…What kind?”" },
    { t: 'p', text: "“She has not decided. That is why she watches.” Lincoln came up one step. “In my house it was my mother who was weather. My father and I, we would look at her at breakfast. We would decide what kind of day. I know the face.” Another step. “It is not fear. It is planning.”" },
    { t: 'p', text: "Wes looked past him, down the stairs, at the red line under the door." },
    { t: 'p', text: "“That’s all,” said Lincoln. “I have said it. I will now go and be a guest again.”" },
    { t: 'p', text: "He went up past Wes, sideways, politely, as on a crowded bus, and at the top of the stairs he paused, in his socks, as at a border, and went through." },
    { t: 'set', fx: { stat: { 'lincoln.bond': 1 } } },
    { t: 'p', text: "Wes stayed on the stair a while. Below him the red light went off, and the line under the door went with it, and in the dark of the basement he could hear his sister moving around in there, putting things away in the order she kept them in, which nobody else knew." }
  ],
  next: 'cut_counter'
});
