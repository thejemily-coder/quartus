// S6E06 added — "Added" — Group D. sc 8, target ~1,500. Heat 0.
// Wed Oct 6, 2010, 8:30 AM (Lambda Nu kitchen). The Facebook Groups beat (c7, m9) MOVED to witness.js, Thu Oct 7, 11:20 AM, the Ballantine steps:
//   the Groups relaunch was announced at a Palo Alto press event in the Pacific morning of Oct 6, after this scene's hours (audit fix).
// Instagram (launch day; iPhone only) on Naveen's BORROWED iPhone 4: he shoots Lincoln's mug on the fourth hook; m10 s6e06m10_filter (xpro | earlybird | none) -> s6Instagram.
// Naveen's IDS Facebook-page idea, refused again (her September refusal paraphrased, NO quotation marks: her exact words are not on any page).
// Facebook Groups: c7 s6e06c7_groups (leave | stay | post) -> s6Groups. Lincoln: "I've been added. I didn't consent. I'm told this is the point." (bible line, verbatim).
//   m9 s6e06m9_consent (welcome | count) -> s6e6Consent. Owen: "I got added to four. One is my mom's." Drew starts a group he controls.
// TIMING NOTE: the Groups beat is placed at 11:20 AM, not at breakfast (the relaunch was announced at a press event in Palo Alto on Oct 6; it was not live "overnight").
//   The page says only that Facebook had changed Groups "that day". Flagged to the showrunner.
// Ends: "Noon is the Union."
// NEVER: Caroline on Instagram or Groups; the app named more than twice; "viral"; anyone predicting what either becomes; Formspring.
PART('added', {
  title: "1977",
  location: "Lambda Nu · the kitchen",
  time: 'Wed Oct 6, 2010 · 8:30 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The Lambda Nu kitchen at half past eight on a Wednesday smelled of burned toast and the industrial coffee Teo bought in a can the size of a paint bucket. Somebody had left the radio on the windowsill tuned to the country station out of Bedford, low, so that a man was singing about his truck from very far away. Gabe was asleep sitting up at the table with a spoon in his hand, and nobody had the heart." },
    { t: 'p', text: "Wes had his back against the counter and a mug of the coffee and a chapter of A201 open on the stove beside him, where it was not getting read. Over the sink were the hooks, eight of them, screwed into a strip of oak in some other decade, and on the fourth one hung the white mug that said LINCOLN in black capitals. Nobody else drank out of it. Nobody had been told not to." },
    { t: 'p', text: "At twenty to nine Naveen Krishnamurthy came in through the back door without knocking, which he had done since freshman year on the principle that an independent could not be a guest anywhere. He had on the same gray hoodie he had worn to the Apple stream in September and he was holding a phone in both hands, in front of him, as if it were hot." },
    { t: 'p', text: "“Don’t touch it,” he said. “It isn’t mine.”" },
    { t: 'p', text: "It was an iPhone 4, the new one with the glass back and the camera that people kept saying was as good as a camera. It belonged to a man in Naveen’s Java section, on loan until Friday in exchange for an assignment Naveen would not describe. Something had gone up on the App Store overnight." },
    { t: 'p', text: "“It’s called Instagram,” he said. “You take a picture, and then it makes the picture look like 1977.”" },
    { t: 'p', text: "“Why.”" },
    { t: 'p', text: "“Because nothing ever looked as good as 1977 looked in pictures of 1977.” Naveen turned slowly on his heel with the phone held out, like a man looking for a parking space, and stopped on the hooks." },
    { t: 'p', text: "He went to the sink and took a picture of Lincoln’s mug. He went down on one knee on the linoleum for the angle, and the mug came out square on the screen, white on oak, with LINCOLN across it, and the light from the window on its shoulder. Then he stood up and held the phone out to Wes with the screen turned toward him. Along the bottom ran a row of small square versions of the same mug, each one a different sort of yesterday." },
    { t: 'p', text: "“You pick,” Naveen said. “You know him better. Don’t touch the glass, just point.”" },
    { t: 'choice', id: 's6e06m10_filter', style: 'action', prompt: "Lincoln’s mug, square, on a phone that belongs to a man in a Java section. Naveen wants a filter.", options: [
      { tag: 'X-Pro II', text: "Point at the one that turns it gold and green, with the dark corners.",
        fx: { flag: { s6Instagram: 'xpro' }, log: "Wed Oct 6, the kitchen. Naveen photographed Lincoln's mug on a borrowed phone and asked me to pick a filter. I picked the gold one with the dark corners." },
        blocks: [
          { t: 'p', text: "He pointed at the one called X-Pro II. Naveen touched it, and the mug went gold, and the oak went green, and the corners went dark, as if the kitchen were being remembered by somebody who had been drunk in it." },
          { t: 'p', text: "“Bold,” Naveen said. “It makes it look like evidence.”" },
          { t: 'p', text: "“It is evidence. He’s a pledge. That’s a member’s hook.”" },
          { t: 'p', text: "“He’d want that in the caption.”" }
        ] },
      { tag: 'Earlybird', text: "Point at the faded one, the yellow one, like a photograph that had been in a drawer.",
        fx: { flag: { s6Instagram: 'earlybird' }, log: "Wed Oct 6, the kitchen. Naveen photographed Lincoln's mug on a borrowed phone and asked me to pick a filter. I picked the faded yellow one." },
        blocks: [
          { t: 'p', text: "He pointed at the one called Earlybird. Naveen touched it, and the mug went cream, and the oak went the color of weak tea, and a soft white border came in around all of it. It looked like a photograph somebody’s mother had kept in a kitchen drawer with the takeout menus and the birthday candles." },
          { t: 'p', text: "Naveen looked at it for a while." },
          { t: 'p', text: "“That’s sad,” he said. “Why did you pick the sad one.”" },
          { t: 'p', text: "“It isn’t sad. It looks like it’s been there a long time.”" },
          { t: 'p', text: "“That’s what sad is,” Naveen said, and saved it." }
        ] },
      { tag: 'None', text: "“None of them. It’s a mug. Leave it alone.”",
        fx: { flag: { s6Instagram: 'none' }, log: "Wed Oct 6, the kitchen. Naveen photographed Lincoln's mug on a borrowed phone and asked me to pick a filter. I told him to leave it alone." },
        blocks: [
          { t: 'p', text: "“None of them,” Wes said. “It’s a mug. Leave it alone.”" },
          { t: 'p', text: "Naveen looked at him over the phone with real pity." },
          { t: 'p', text: "“That’s a filter too,” he said. “It’s called Normal. It’s the saddest one.” But he left it, square and white and plain, with the actual morning on it, and he looked at it longer than he had looked at anything else." }
        ] }
    ] },
    { t: 'p', text: "Naveen got himself coffee out of the paint bucket without asking and leaned beside Wes against the counter with the phone face up on his palm, so that he could keep an eye on it." },
    { t: 'p', text: "“Separate subject,” he said. “I have an idea.”" },
    { t: 'p', text: "“You had it in September.”" },
    { t: 'p', text: "“I had a different idea in September. This one is the same idea, improved.” He drank. “The *Daily Student* should have a Facebook page. A real one. With somebody running it who is under forty and who has heard of the internet on purpose.”" },
    { t: 'p', text: "“She said no.”" },
    { t: 'p', text: "“She said no to the first version.” Naveen had caught her on the Lambda Nu porch one night in September and given her the first version, and Caroline had listened to all of it with her hands folded on her knee. Then she had told him the paper would have a Facebook page when she was no longer alive to object, and turned back to the conversation she had been in. Naveen had kept the sentence. He had been turning it over ever since, the way some people turned over a ring. “I’ve decided that’s a timeline. It isn’t a no. It’s a date.”" },
    { t: 'p', text: "“It’s a no, Nav.”" },
    { t: 'p', text: "“You could ask her.”" },
    { t: 'p', text: "“No,” Wes said." },
    { t: 'p', text: "He said it more quickly than he had meant to, and Naveen heard that and let it go by, which was a kindness Naveen did not usually have time for. He knew that Caroline sat at a desk in the basement of Ernie Pyle Hall and that she took the paper seriously. He did not know about the other paper, the one in Chicago, and he never would. Wes found that he did not want anybody asking her for anything this week, even something small, even about the internet." },
    { t: 'p', text: "“Fine,” Naveen said. “I’ll ask her myself. In a year. Somewhere public.” At the back door he turned around." },
    { t: 'p', text: "“Since last night,” he said, holding up the phone. “It’s been out since last night. I’m one of the first few thousand people on earth to have it. On a borrowed phone. I’m an *early adopter.*”" },
    { t: 'p', text: "“Of a mug.”" },
    { t: 'p', text: "“Of a mug in 1977,” said Naveen, and went." },
    { t: 'p', text: "Wes rinsed his mug in the sink, under the hooks, and took the A201 chapter to class, where it went on not getting read. Wednesdays were the Zeta table now, and Reid kept them like appointments." },
    { t: 'p', text: "Noon is the Union." }
  ],
  next: 'the_union'
});
