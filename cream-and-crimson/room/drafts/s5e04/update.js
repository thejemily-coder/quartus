// S5E04 update — "Update" — Mon Jun 21, 2010, 4:30 – 10:15 PM. The den computer (the family Dell, the green-glass lamp); the kitchen. Group D. Cap 1,100.
// iOS 4 (V: released Jun 21; free for the 3GS; by iTunes sync, no over-the-air). The cable, the backup, the bar that does not move through supper.
// Teddy keeps watch and reports (he is still eleven; Thursday is twelve). Jim looks at the bar once: "Hm." (Teddy marks the forearm.)
// The phone comes back slower than it went in. ONE folder: Clock (the 5:40 alarm), Weather, Calculator, Compass, a level -> he types CREW. Nothing else moved.
// m6 s5e04m6_nights: Ellen's ONE dry line, the only thing she says to him about the bill all season: "Nights are free after nine. I looked it up.
//   Somebody in this house ought to be getting the benefit." She does not ask what number; does not say she read anything; goes upstairs. Options:
//   "Yes, ma'am." / "I looked that up before I started." / nothing (he saves the backup). Her response on all three is non-verbal. s5EllenDryLine.
// c2 ★ s5e04c2_wallpaper: hamilton (photographed now, on the kitchen sill) / hole (taken at 6:50 this morning) / porch (the photo on the chapter's June
//   mailing; discrepancy 8: NOT Nora's print, no dusk) / default. One sentence: he has no photograph of Caroline he would use. No hint (hidden).
//   Neighbors' c2 variants (one_question, hamilton_county, speaker): watch on a windowsill / a hole in Noblesville at sunrise / an empty porch off a letter / as it came.
// 10:15 PM Hannah, verbatim: "monday's nearly over. you've got forty minutes of it." He drives (seam: one_question opens at 10:40 at the side door).
// NEVER: Ellen saying more; Wes asking her what she means; multitasking explained; an iPhone 4 in anyone's hand.
// E3 READS: none. (The bill itself is read in make_it_up's exterior, Sat Jun 19, incl. the Hannah contrast; this scene carries only her one dry line.)
// Flags: s5iOS4, s5CrewFolder, s5Wallpaper, s5EllenDryLine.
PART('update', {
  title: "Update",
  location: "Carmel · the Kincaid den",
  time: 'Mon Jun 21, 2010 · 4:30 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The update had come out at ten in the morning in California, which was one o’clock on the east wing, with him on his knees on it, and by the time he had showered off the slab every telephone in America was trying to download it at once. He plugged his into the family Dell on his grandfather’s desk in the den, under the green glass lamp, and iTunes thought about it and said it would back up his phone first. He let it. Then it said it would download the software. Then a bar appeared, and the bar did not move." },
    { t: 'p', text: "Teddy took up a position on the arm of the couch." },
    { t: 'p', text: "“Four percent,” Teddy reported, at a quarter to five." },
    { t: 'p', text: "“Four percent,” Teddy reported, at five." },
    { t: 'p', text: "At supper he went and looked between the corn and the pork chops, and came back, and sat, and said, “Nine.” Nora said that if he got up again she would eat his corn. He got up again. She ate one row of it, precisely, and gave the rest back." },
    { t: 'p', text: "After supper their father came through the den on his way to the garage and stopped behind the chair, and looked at the bar on the screen for about as long as he looked at most things." },
    { t: 'p', text: "“Hm,” he said, and went out." },
    { t: 'p', text: "Teddy made a mark on his forearm without looking down." },
    { t: 'p', text: "At twenty to nine the bar filled all at once, the way a thing does when it has been pretending, and the phone went dark, and showed an apple, and thought, and came back. It was the same phone. It was a little slower than when it had gone in, like a man back from a long weekend who had not got the hang of standing up yet. Teddy went to bed under protest, on the grounds that it was summer." },
    { t: 'p', text: "He held his thumb on the clock until everything on the screen began to shiver, which was new, and dragged the clock onto the weather. The phone made a little box with both of them in it and offered him a name for it: *Utilities.*" },
    { t: 'p', text: "He took that out. He put in the calculator, and the compass, and the clock with the alarm that went at 5:40, and the level, which agreed with Walt’s real one to within the width of the bubble. Those were the things he used on the slab. He typed ***CREW*** in capitals, the way it would have been stenciled on a toolbox, and pressed the button, and the box closed and sat on the screen with the others." },
    { t: 'p', text: "He left everything else exactly where it was." },
    { t: 'set', fx: { flag: { s5iOS4: true, s5CrewFolder: true } } },
    { t: 'p', text: "His mother came through from the laundry room with a basket of towels on her hip. She stopped behind his chair. He could see her in the dark of the monitor’s edge, the basket, the green felt-tip behind her ear, looking at the phone in his hand and not at the screen." },
    { t: 'p', text: "“Nights are free after nine,” she said. “I looked it up. Somebody in this house ought to be getting the benefit.”" },
    { t: 'choice', id: 's5e04m6_nights', style: 'dialogue', prompt: "*She did not say anything else. She was not going to.*", options: [
      { tag: 'Yes, ma’am', text: "“Yes, ma’am.”",
        fx: { flag: { s5EllenDryLine: 'maam' }, log: "Mon Jun 21. Mom said nights are free after nine. I said yes, ma’am." },
        blocks: [
          { t: 'p', text: "“Yes, ma’am,” he said." },
          { t: 'p', text: "She shifted the basket to the other hip and went up the stairs. The fourth one did not complain. It only ever complained about his father." }
        ] },
      { tag: 'Looked it up', text: "“I looked that up before I started.”",
        fx: { flag: { s5EllenDryLine: 'looked' }, log: "Mon Jun 21. Mom said nights are free after nine. I told her I'd looked that up before I started." },
        blocks: [
          { t: 'p', text: "“I looked that up before I started,” he said." },
          { t: 'p', text: "His mother looked at him a moment longer over the towels. Then she nodded, once, the nod she gave a sophomore who had cited his source without being asked, and went up the stairs." }
        ] },
      { tag: 'Say nothing', text: "Say nothing. Click save on the backup.",
        fx: { flag: { s5EllenDryLine: 'nothing' }, log: "Mon Jun 21. Mom said nights are free after nine. I didn't answer. I saved the backup." },
        blocks: [
          { t: 'p', text: "He said nothing. iTunes wanted to know whether to keep the backup, and he clicked yes, and the window closed." },
          { t: 'p', text: "Behind him the basket went up the stairs. He listened to her all the way to the top." }
        ] }
    ] },
    { t: 'p', text: "It was the kind of sentence his mother left on a counter. You found it later, and it had been meant for somebody, and you could never prove it was you. He did not go up after her to ask. He knew better than to ask a teacher what she meant. She would only tell you to read it again." },
    { t: 'p', text: "The phone wanted a picture." },
    { t: 'p', text: "It had never asked him for one before. *Wallpaper,* it said, *Home Screen,* and it waited, with his whole life’s worth of things arranged in their rows on top of whatever he gave it. He had no photograph of her he would have used, and he did not go looking for one." },
    { t: 'choice', id: 's5e04c2_wallpaper', style: 'action', prompt: "*The first picture he would see every time he looked at it.*", options: [
      { tag: 'The watch', text: "The Hamilton, on the kitchen sill.",
        fx: { flag: { s5Wallpaper: 'hamilton' }, log: "Mon Jun 21. My first wallpaper: Grandpa Frank's Hamilton on the kitchen sill." },
        blocks: [
          { t: 'p', text: "He went into the kitchen and took it off his wrist and laid it on the painted board over the sink, face up, where it spent his working days. The light over the stove was the only one on. He took the picture twice, because the first time he had his own thumb in it." },
          { t: 'p', text: "When he set it, the icons came back over the top of the watch, and the hands showed between them at nine-oh-four. He put it back on his wrist. Now it was in two places, and both of them were right." }
        ] },
      { tag: 'The hole', text: "The site at sunrise, from this morning.",
        fx: { flag: { s5Wallpaper: 'hole' }, log: "Mon Jun 21. My first wallpaper: the hole in Noblesville at sunrise." },
        blocks: [
          { t: 'p', text: "He had taken it at ten to seven from the steps of the trailer, for no reason he could have given Garland: the dig at the north end where the next wing would go, the chain-link, the stack of mats, and the sun coming up red and enormous behind all of it, as if it were somebody’s job." },
          { t: 'p', text: "He set it. A hole in Noblesville, with his whole telephone standing on top of it. It looked right. It looked like where he was." }
        ] },
      { tag: 'The porch', text: "The porch, off the chapter’s June letter.",
        fx: { flag: { s5Wallpaper: 'porch' }, log: "Mon Jun 21. My first wallpaper: the Lambda Nu porch, off the chapter's June letter." },
        blocks: [
          { t: 'p', text: "The chapter’s June mailing was on his desk upstairs, under the lamp, where he had read it twice. There was a picture of the house on the front, the porch and the steps and the door in flat afternoon light. Nobody on the porch. Nobody on the steps." },
          { t: 'p', text: "He photographed the photograph. It came out a little crooked and a little yellow from the lamp, and he kept it that way. He set it, and the icons came down over the porch like people on the steps." }
        ] },
      { tag: 'Leave it', text: "Leave it the way it came.",
        fx: { flag: { s5Wallpaper: 'default' }, log: "Mon Jun 21. I left the wallpaper the way it came." },
        blocks: [
          { t: 'p', text: "He looked at the one it had come with for a while, and decided that he did not need his telephone to say anything about him. It already knew enough. He pressed the button and it went back to its rows." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "10:15 PM" },
    { t: 'p', text: "He was rinsing a glass when it buzzed on the counter, the new slow buzz of the new slow phone." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "monday's nearly over. you've got forty minutes of it.", time: 'Mon 10:15 PM' }
    ] },
    { t: 'p', text: "He put the glass in the rack. He got his keys." }
  ],
  next: 'one_question'
});
