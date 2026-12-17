// S6E06 added — "Added" — Group D. sc 8, target ~1,500. Heat 0.
// Wed Oct 6, 2010, 8:30 AM (Lambda Nu kitchen) and 11:20 AM (the Ballantine steps).
// Instagram (launch day; iPhone only) on Naveen's BORROWED iPhone 4: he shoots Lincoln's mug on the fourth hook; m10 s6e06m10_filter (xpro | earlybird | none) -> s6Instagram.
// Naveen's IDS Facebook-page idea, refused again (her September refusal paraphrased, NO quotation marks: her exact words are not on any page).
// Facebook Groups: c7 s6e06c7_groups (leave | stay | post) -> s6Groups. Lincoln: "I've been added. I didn't consent. I'm told this is the point." (bible line, verbatim).
//   m9 s6e06m9_consent (welcome | count) -> s6e6Consent. Owen: "I got added to four. One is my mom's." Drew starts a group he controls.
// TIMING NOTE: the Groups beat is placed at 11:20 AM, not at breakfast (the relaunch was announced at a press event in Palo Alto on Oct 6; it was not live "overnight").
//   The page says only that Facebook had changed Groups "that day". Flagged to the showrunner.
// Ends: "Noon is the Union."
// NEVER: Caroline on Instagram or Groups; the app named more than twice; "viral"; anyone predicting what either becomes; Formspring.
PART('added', {
  title: "Added",
  location: "Lambda Nu · the kitchen; the steps of Ballantine Hall",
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
    { t: 'p', text: "“Nine hours,” he said, holding up the phone. “It’s been out about nine hours. I’m one of the first few thousand people on earth to have it. On a borrowed phone. I’m an *early adopter.*”" },
    { t: 'p', text: "“Of a mug.”" },
    { t: 'p', text: "“Of a mug in 1977,” said Naveen, and went." },
    { t: 'card', kind: 'time', text: "11:20 AM · Ballantine Hall" },
    { t: 'p', text: "Ballantine let out at ten past the hour and the steps filled the way they always did, from the bottom, people sitting down on stone that was still cold from the night with their backpacks between their feet. Wes had the top step." },
    { t: 'p', text: "His phone buzzed in his pocket, and then buzzed again, and then again, in the rhythm of something that was not a person." },
    { t: 'phone', app: 'fb', owner: 'wes', thread: 'Facebook', items: [
      { from: 'Facebook', text: "Naveen Krishnamurthy added you to the group LAMBDA NU FALL 2010 PLEDGES.", time: 'Wed 11:21 AM' },
      { from: 'Facebook', text: "Naveen Krishnamurthy: welcome!! group chat is LIVE. this is the future. say something", time: 'Wed 11:21 AM' },
      { from: 'Facebook', text: "Tanner: why am i in this", time: 'Wed 11:22 AM' }
    ] },
    { t: 'p', text: "Facebook had changed Groups that day. Anybody could now put anybody in one, without an invitation or a yes, and the first person in Bloomington to find that out appeared to have been Naveen. Wes was not a pledge. He had been initiated long ago, by pledge standards. Naveen was not a pledge either, or a Lambda, or Greek in any way at all, and had made himself the group’s administrator, and had put in the six pledges, and Wes, and Tanner, and Isaiah, and, by the look of the list, a girl from his Java section." },
    { t: 'choice', id: 's6e06c7_groups', style: 'action', prompt: "*LAMBDA NU FALL 2010 PLEDGES*. You are not a pledge. The chat is moving.", options: [
      { tag: 'Leave', text: "Leave the group.",
        fx: { flag: { s6Groups: 'leave' }, log: "Wed Oct 6, Ballantine. Naveen added me to a Facebook group for the pledges. I'm not a pledge. I left it." },
        blocks: [
          { t: 'p', text: "He found the button. It was smaller than the button for joining things. It asked him whether he was sure he wanted to leave, and he told it yes, and the group went on talking without him, as groups did. Fourteen seconds later the phone buzzed again." },
          { t: 'phone', app: 'fb', owner: 'wes', thread: 'Facebook', items: [
            { from: 'Facebook', text: "Naveen Krishnamurthy added you to the group LAMBDA NU FALL 2010 PLEDGES.", time: 'Wed 11:23 AM' }
          ] },
          { t: 'p', text: "He looked at that for a while. Then he left again, and this time it held, and he understood that it held only because Naveen had gone to lunch." }
        ] },
      { tag: 'Stay', text: "Stay in it. Say nothing.",
        fx: { flag: { s6Groups: 'stay' }, log: "Wed Oct 6, Ballantine. Naveen added me to a Facebook group for the pledges. I'm not a pledge. I stayed in it and said nothing." },
        blocks: [
          { t: 'p', text: "He stayed in it and said nothing. That seemed to him the most Lambda thing he could do, and also the most like being a pledge. The chat went on scrolling. Somebody asked whether it was hazing to be in a group. Somebody else said only if you stayed. Nobody said anything to him. He was a name on a list, near the bottom, and he found it oddly restful." }
        ] },
      { tag: 'Post', text: "Post once: *wrong roster.*",
        fx: { flag: { s6Groups: 'post' }, log: "Wed Oct 6, Ballantine. Naveen added me to a Facebook group for the pledges. I posted 'wrong roster.' once." },
        blocks: [
          { t: 'phone', app: 'fb', owner: 'wes', thread: 'LAMBDA NU FALL 2010 PLEDGES', items: [
            { from: 'Wes Kincaid', text: "wrong roster.", time: 'Wed 11:22 AM' },
            { from: 'Naveen Krishnamurthy', text: "every roster is the wrong roster if you think about it", time: 'Wed 11:22 AM' },
            { from: 'Keegan Wendt', text: "is this a test", time: 'Wed 11:23 AM' }
          ] },
          { t: 'p', text: "Keegan Wendt, who had been a pledge for nine days, had decided that everything was a test, and he was not wholly wrong. Wes did not answer him. Two words was what he had to say, and he had said them." }
        ] }
    ] },
    { t: 'p', text: "The doors behind him opened and the next class came out, and with it Lincoln Zhou, in a collared shirt with the pledge pin on it, carrying his laptop open on his forearm like a waiter with a tray. Owen Renner was half a step behind him with his backpack on one shoulder. Lincoln stopped on the top step beside Wes and looked down at the screen as at a summons." },
    { t: 'p', text: "“I’ve been added,” Lincoln said. “I didn’t consent. I’m told this is the point.”" },
    { t: 'p', text: "“I got added to four,” said Owen. “One is my mom’s.”" },
    { t: 'p', text: "There was a short silence in which all three of them thought about Julie Renner and the internet." },
    { t: 'choice', id: 's6e06m9_consent', style: 'dialogue', prompt: "Lincoln, on the top step, with his laptop on his arm: added, without consent.", options: [
      { tag: 'Welcome', text: "“Welcome to a roster.”",
        fx: { flag: { s6e6Consent: 'welcome' }, log: "Wed Oct 6, Ballantine. Lincoln said he'd been added to a group without his consent. I welcomed him to a roster." },
        blocks: [
          { t: 'p', text: "“Welcome to a roster,” Wes said." },
          { t: 'p', text: "Lincoln considered that. “A roster is a document I am on,” he said. “This is a room I have been put in. The distinction is the door.” He looked at the screen. “There is no door. I have checked. There is a button marked *Leave*, which is not a door, Counsel. It is a confession.”" }
        ] },
      { tag: 'Count', text: "“How many members. You counted.”",
        fx: { flag: { s6e6Consent: 'count' }, log: "Wed Oct 6, Ballantine. Lincoln said he'd been added to a group without his consent. I asked how many members. He had counted." },
        blocks: [
          { t: 'p', text: "“How many members,” Wes said. “You counted.”" },
          { t: 'p', text: "“Nineteen,” said Lincoln at once. “Of whom six are pledges, three are members of this house, one is Tanner, and nine I cannot place. One of the nine has posted a photograph of a burrito.” He looked up. “I counted before I read. It is the only defense I have.”" }
        ] }
    ] },
    { t: 'p', text: "All three phones went at once. Lincoln’s laptop made a sound like a small bell." },
    { t: 'phone', app: 'fb', owner: 'wes', thread: 'LAMBDA NU FALL 2010 PLEDGES', items: [
      { from: 'Drew', text: "PLEDGES. leave this group NOW. new one in 5 min. i run it. this one is run by a man who isnt in our house", time: 'Wed 11:26 AM' },
      { from: 'Naveen Krishnamurthy', text: "i have a key to the back door", time: 'Wed 11:26 AM' },
      { from: 'Drew', text: "nobody has a key to the back door. it doesnt lock", time: 'Wed 11:27 AM' }
    ] },
    { t: 'p', text: "Drew was the pledge educator and took the job the way he had once taken the far end of a flip-cup table, personally. Inside two minutes Lincoln’s laptop rang its little bell again: *Drew added you to the group LAMBDA NU PLEDGE CLASS FALL 2010 (OFFICIAL).* Lincoln read it aloud, all of it, including the parentheses, in the voice he kept for the minutes." },
    { t: 'p', text: "“I have now been added without consent twice before noon,” he said. “I should like it minuted.”" },
    { t: 'p', text: "“By who?” said Owen." },
    { t: 'p', text: "“By whom,” said Lincoln. “By me. I keep the minutes. It is the one office nobody has thought to retire.” He shut the laptop and he and Owen went down the steps toward Kirkwood with their heads together, already disagreeing about the word *official*." },
    { t: 'p', text: "Wes sat on a minute longer. On the phone a chat window he had not opened was still scrolling, in the corner of the screen, with nineteen people in it and one burrito, saying things to each other faster than he could read them. He locked the screen on it. It went on scrolling somewhere without him, which was what it was for." },
    { t: 'p', text: "He stood up. Wednesdays were the Zeta table now, and Reid kept them like appointments. It was twenty-five to twelve." },
    { t: 'p', text: "Noon is the Union." }
  ],
  next: 'the_union'
});
