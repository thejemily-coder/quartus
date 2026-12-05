PART('letter', {
  title: "Blue Ink",
  location: "The Kincaid house · the front hall, then his room",
  time: 'Tue Dec 29, 2009 · 1:15 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The mail came through the slot at ten past one and lay on the hall rug in a fan, as if somebody had dealt it. A seed catalog. Two Christmas cards late enough to be embarrassed about it." },
    { t: 'p', text: "And one small envelope, white, addressed in blue ballpoint to *Wesley Kincaid.* Every letter stood straight up, as if it had been told to. It was a hand that had learned on a slate. The postmark was LaGrange County, the twenty-sixth, and the return address had a rural route in it." },
    { t: 'p', text: "He opened it in the hall. There were two pages, folded in thirds, written on one side only." },
    { t: 'p', text: "*Dear Wesley Kincaid,*" },
    { t: 'p', text: "*I am writing this at my mother’s table, which is where I said I would write it. So that is one thing done as I said.*" },
    { t: 'p', text: "*Thank you for the ride toward home. I have thought about the word since. Toward was correct. My father came the rest of the way, and as far as Kokomo he spoke about your father’s hands. Then he did not speak, which for him is the same as going on about it. He says your father did not let go first. He has said it twice. For my father that is a speech.*" },
    { t: 'p', text: "*My mother’s kitchen had me this year. She set a place for me at her right hand without asking whether I would sit in it, and I sat in it. My mother said that I was thinner and that the university does not feed people. My grandmother asked whether I still pray, and I said before meals and before examinations, and she said the second was new, and she would allow it.*" },
    { t: 'p', text: "*Do people in Carmel always feed a person standing up? I liked it. Nobody could watch me chew.*" },
    { t: 'p', text: "The second page began a little higher on the paper, as if she had been afraid of running out." },
    { t: 'p', text: "*I told my grandfather’s horse what was said of horses in your car. He has not changed his opinions.*" },
    { t: 'p', text: "*About the board in your front hall. I have thought about it more than was my business. I think a thing like that should be wiped by a person whose name it is not. I hope someone did.*" },
    { t: 'p', text: "*I will be on Tenth Street on the eighth.*" },
    { t: 'p', text: "*The amount is smaller. I counted over the break. I will tell you the number in January, if you want it.*" },
    { t: 'p', text: "*Ruth Ann Yoder*" },
    { t: 'p', text: "He read it standing up, in his socks, under the whiteboard. On the nineteenth there was a number and a dash and then a gray place, where ten days ago somebody had taken a name off with the side of his fist, more than once, the way you get ink off the back of your hand. Nobody had written anything there since." },
    { t: 'p', text: "His mother came through from the laundry room with a basket on her hip. She slowed at the sight of the paper and put her glasses on, which was how she looked at things she had decided not to read." },
    { t: 'p', text: "“Is that the same hand as my refrigerator?”" },
    { t: 'p', text: "“Yes.”" },
    { t: 'p', text: "“Well.” She shifted the basket. “Tell her the pie plate remark stands.”" },
    { t: 'p', text: "There had been no pie plate. His mother had more than one thank-you note in her head that week, and had filed this one with the wrong one. He let it go." },
    { t: 'p', text: "Nora was on the stairs, on the third one, with a negative sleeve held up to the window light. She did not let it go." },
    { t: 'p', text: "“There wasn’t a pie plate.”" },
    { t: 'p', text: "“There was one somewhere,” said their mother, going up past her." },
    { t: 'p', text: "“Not in that hand.” Nora lowered the negatives an inch. “She writes like a deposition. I said that already. It’s still true.”" },
    { t: 'p', text: "He took it upstairs." },
    { t: 'p', text: "In his room he sat on the bed with his back to the wall and read the second page again, which was the page that wanted answering. She had counted. She had put it in ink and set a date on the rest, and the date was offered as plainly as the number, and either was his to refuse." },
    { t: 'p', text: "The Hamilton said twenty-five past one. In ten and a half hours a telephone would ring on this floor, or it would not." },
    { t: 'choice', id: 'e7c2_ink', prompt: "*Two pages in ink. She will be back on Tenth Street on the eighth.*", options: [
      { tag: 'In ink', text: "Write back. By hand. Tonight.",
        fx: { stat: { 'ruthann.bond': 1 }, flag: { wroteBack: 'ink', ruthLetters: 2 }, log: "Tuesday. Two pages from LaGrange County. He answered in ink." },
        blocks: [
          { t: 'if', cond: "s['ruthann.bond'] > 9", then: [ { t: 'set', fx: { setStat: { 'ruthann.bond': 9 } } } ] },
          { t: 'p', text: "He wrote it at ten that night, with the house going up to bed around him in order of age." },
          { t: 'p', text: "His mother’s legal pad was wrong. It had numbered columns on it in her hand, and a letter on it would have looked like a list of what he owed. He took a sheet out of Teddy’s school tablet instead, wide-ruled, with the perforated edge, and a blue pen, because she had used blue." },
          { t: 'p', text: "It took the whole sheet and some of the back. Three sentences of it were these." },
          { t: 'p', text: "*Nobody watched you chew. Everybody was watching the ham.*" },
          { t: 'p', text: "*The name was wiped by somebody whose name it wasn’t, the same afternoon, and he’d do it again.*" },
          { t: 'p', text: "*I want the number.*" },
          { t: 'p', text: "He signed it with both of his names. He addressed it off the corner of her envelope, copying the rural route twice, and at a quarter to eleven he walked it in his running shoes to the blue box at the end of the street. He could have left it for the mailman. He did not want it in the house overnight with nobody to take it anywhere." }
        ] },
      { tag: 'Quick', text: "Text the prepaid phone.",
        fx: { flag: { wroteBack: 'text' }, log: "Tuesday. Two pages from LaGrange County. He answered by text." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Ruth Ann Yoder', items: [
            { from: 'wes', text: "Got your letter. I want the number in January. — W.K.", time: 'Tue 1:31 PM' }
          ] },
          { t: 'p', text: "He knew what a text cost on her phone. He had stood beside her once on four glazed steps outside a nursing building while she looked at a phone with no minutes left in it." },
          { t: 'p', text: "Forty minutes went by. Downstairs Teddy was explaining a zone defense to Lincoln with salt shakers. Then the phone buzzed once on the quilt." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Ruth Ann Yoder', items: [
            { from: 'Ruth Ann Yoder', text: "Received. Is that right? C says that.", time: 'Tue 2:11 PM' }
          ] },
          { t: 'p', text: "It had cost her something to send. It had cost her the forty minutes, probably, to decide it was worth what it cost." },
          { t: 'p', text: "He looked at the initial for a while." }
        ] },
      { tag: 'Tell her roommate', text: "Hold it for the desk tonight.",
        fx: { stat: { 'caroline.jealous': 1 }, flag: { wroteBack: 'told' }, log: "Tuesday. Two pages from LaGrange County. He kept them for the desk." },
        blocks: [
          { t: 'p', text: "He folded it back along her folds, in thirds, and put it in the envelope, and put the envelope in the drawer of the desk, on top." },
          { t: 'p', text: "It was a good letter. It was the kind of thing the desk would want entered. He would tell it tonight, at eleven Central, when there was a telephone to tell it to." },
          { t: 'p', text: "He did not write anything back. Nothing went to LaGrange County that afternoon in his hand." }
        ] }
    ] }
  ],
  next: 'errand'
});
