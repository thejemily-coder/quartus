// S6E01 first_day — "First Day" — standard. Group D. sc 5, cap 1,900, target 1,750.
// Mon Aug 30, 2010 (first day of fall classes, V). K201 8:00 [M]; ΛΝ FALL rename 9:40; A201 11:15 [M]; Kirkwood at noon (Whitney's nod);
//   2:30 the Wells seminar room (Lincoln's drawer; the rush card; m4); 4:45 Briscoe front desk (Dani; m5).
// Q10: Kelley — he stays, unhappy, tells no one (interior only). Sully 199 today (his text says 200 is tomorrow).
// Whitney: a nod, no words; whitney.interest unchanged. "Discreetly." is done, not said.
// Lincoln: knowing callback to his own Aug 24 "I will open it on the first day of classes... I would like it noted that I named a date."
//   E7 read: s5LincolnDrawer (real save: twice; leave / owen written). NOT the envelope; Owen's name nowhere near "bid".
// Dani: the Aug 27-28 texts (u back? / back / u owe me a sunday) were already exchanged; she says it aloud, knowingly. No new duplicate text.
//   DEVIATION (minor): the sheet says "the RA polo"; the ledger has Dani as Briscoe front-desk staff, never an RA. Written as the desk-staff polo.
//   DEVIATION (minor): the sheet's fixed out-line "Fifth. Don't be late, Kincaid." names the date; carry-forward says the Sunday is "the fifth" only
//   on m5 *this*. The out-line is written per option (the fifth on *this*; open on *coffee* / *name*).
// fx: dani.bond +1 (any; guarded < 30). Flags: s6e1Card, s6RushCard, s6e1Dani.
PART('first_day', {
  title: "First Day",
  location: "Bloomington · the Kelley School; Kirkwood; the Wells Library; Briscoe",
  time: 'Mon Aug 30, 2010 · 8:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "K201, The Computer in Business, met at eight in the morning in a basement lab of forty beige Dells that had all been switched on at once by somebody who wanted them to suffer. The room hummed. A teaching assistant with a lanyard and a Kelley polo stood at the front and told them that by December they would be able to make Excel do anything, and wrote on the whiteboard, in green, *VLOOKUP*, as if introducing a man they would come to fear." },
    { t: 'p', text: "The syllabus used Excel as a verb. *Students will Excel a cash-flow statement.* Wes read the sentence twice and did not find anyone to show it to." },
    { t: 'p', text: "At 9:40 his phone went in his pocket, between a pivot table and its consequences." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'ΛΝ FALL', items: [
      { from: 'Drew', text: "renamed it. summer’s over. chart is on the fridge, read the chart", time: '9:40 AM' },
      { from: 'Teo', text: "The chart is correct. I checked the chart.", time: '9:41 AM' },
      { from: 'Sully', text: "201 tomorrow is 200. i mean tomorrow is 200. shut up", time: '9:43 AM' }
    ] },
    { t: 'p', text: "Nobody had said anything. Nobody needed to. Sully was at a hundred and ninety-nine and had typed the course number by accident, and had corrected it in public, and had told the whole house to be quiet about it in advance." },
    { t: 'p', text: "A201, Financial Accounting, was at a quarter past eleven in a lecture hall that held three hundred and was full to the back wall, where the late ones stood with their backpacks still on. The professor was a small brisk woman with reading glasses on a cord, and she did not introduce herself until her first slide was up. It said, in black on white, in a font that meant business:" },
    { t: 'p', text: "*Assets = Liabilities + Equity.*" },
    { t: 'p', text: "“Everything else this semester,” she said, “is this sentence with its shoes off.”" },
    { t: 'p', text: "Three hundred people laughed, and Wes laughed with them, because it was a good line. He copied the equation down, with the equals sign lined up." },
    { t: 'p', text: "He was good at this. He had always been good at it. It came to him the way a pitch count came to him behind the plate, without his asking it to, and he knew already that he would get an A in this room and that the A would cost him nothing. It was like being good at holding his breath. You could do it for a long time. Nobody ever asked whether you liked it." },
    { t: 'p', text: "He did not text anybody about it. There was nobody on his phone he could have told who would not have heard the whole of the other thing under it, and the other thing was not for a Monday. He wrote the date in the margin, small, and went to lunch." },
    { t: 'p', text: "Kirkwood at noon on the first day was a river going both ways. The whole of the university had come out of its buildings at once in new shoes and was trying to get a sandwich, and the sidewalk in front of the bookstore was a slow, enormous negotiation conducted mostly with shoulders." },
    { t: 'p', text: "Whitney Blanton was coming the other way with two Kappa Rhos, in white, with her sunglasses up in her hair. She saw him at about twenty feet. She looked at him the way you look at a boy you were once introduced to at somebody’s formal, which was exactly how much she had decided to know him on Kirkwood, at noon, in front of witnesses. She nodded. It was a pleasant nod, with nothing in it." },
    { t: 'p', text: "He nodded back, with nothing in his either. She went on past him into the river, saying something to the girl beside her about a shoe, and did not look back, and he thought, with an admiration he could not have told anyone about, that he had never in his life seen anybody do a thing so discreetly." },
    { t: 'card', kind: 'time', text: "2:30 PM · the Wells Library, fourth floor" },
    { t: 'p', text: "The seminar room on the fourth floor had a long table and west windows and, at half past two on the first day of classes, nobody in it but Lincoln Zhou, who was early for a thing that was tomorrow." },
    { t: 'p', text: "He was in his short sleeves and his necktie, sitting at the head of the table with his thermos at his right hand and three pencils laid out beside it in order of length, though they were all the same length. He looked at his watch, on the outside of his wrist, and then at Wes, as at a figure arriving in a column he had already totaled." },
    { t: 'p', text: "“Counsel. I did not send for you.”" },
    { t: 'p', text: "“You named a date.”" },
    { t: 'p', text: "“I named a date. I did not name a room.” Lincoln seemed pleased, in the way he was pleased by a column that footed. “You have deduced the room. I will enter that separately.” He put one hand flat on the table, in front of him, at the very head of it. There was a drawer there. Wes had sat at this table for two semesters and had not known there was a drawer: a shallow one, under the lip of the tabletop, with a small brass pull gone brown with hands. Lincoln had found it. Of course Lincoln had found it. A man who had kept an item in a fall drawer since May had gone looking, on his first day back, for an actual drawer to keep it in." },
    { t: 'if', cond: "f.s5LincolnDrawer === 'leave'", then: [
      { t: 'p', text: "“You told me on the steps to open it when I opened it,” he said. “You left the whole of the decision with me. I disliked that very much, and I have used it. I named a date. This is the date.”" }
    ], else: [
      { t: 'if', cond: "f.s5LincolnDrawer === 'owen'", then: [
        { t: 'p', text: "“You proposed on the steps that I ask Mr. Renner what a porch costs,” he said. “I did not ask him. I named a date instead, which is cheaper. This is the date.”" }
      ], else: [
        { t: 'p', text: "“The house asked twice,” he said. “Or a member of it did, on a library step, which I told you at the time was not the same thing. I named a date in reply. I named it once, and I wrote it down, and you wrote it down. This is the date.”" }
      ] }
    ] },
    { t: 'p', text: "He opened the drawer." },
    { t: 'p', text: "There was one thing in it. It was a Lambda Nu rush card, cream stock with the letters in crimson at the top, the kind that sat in a stack on a folding table at every open house and got used, mostly, as coasters. This one had been folded once down the middle and pressed flat again, so that it had a crease across it like a part in hair. Lincoln took it out and laid it on the table and turned it to face Wes." },
    { t: 'p', text: "“I said the first day.”" },
    { t: 'p', text: "The name line was filled in, in fountain pen, in his small upright capitals: *ZHOU, LINCOLN.* Everything under it was blank. Hometown, major, year, the line that asked what he hoped to get from the fraternity experience: nothing." },
    { t: 'p', text: "“I have completed the name,” Lincoln said, “as it is the only part of the card on which I am an authority. The rest appears to be a matter of opinion.”" },
    { t: 'choice', id: 's6e01m4_card', style: 'dialogue', prompt: "A rush card, out of a drawer. *ZHOU, LINCOLN.*", options: [
      { tag: 'Noted', text: "“It’s noted.”",
        fx: { flag: { s6e1Card: 'noted', s6RushCard: true }, log: "Mon Aug 30. Lincoln opened the drawer on the first day, as he said he would, and gave me a rush card with his name on it. I told him it was noted." },
        blocks: [
          { t: 'p', text: "“It’s noted,” Wes said." },
          { t: 'p', text: "“By you.” Lincoln took one of the pencils and made a small mark on the folder at his elbow. “And by me. We will compare. We have compared before and we have agreed. I find I would like to agree again.”" }
        ] },
      { tag: 'Cost', text: "“What did it cost you to open it?”",
        fx: { flag: { s6e1Card: 'cost', s6RushCard: true }, log: "Mon Aug 30. Lincoln opened the drawer on the first day and gave me a rush card with his name on it. I asked what it cost him to open it." },
        blocks: [
          { t: 'p', text: "“What did it cost you to open it?”" },
          { t: 'p', text: "Lincoln considered the question with the seriousness he gave to questions about money. “A drawer,” he said at last. “I am fond of the drawer. I kept a thing in it for four months, and it was a very good place to keep a thing. It is now an empty drawer. I will have to find a use for it.” He shut it, gently, with one finger. “I do not expect to find one as good.”" }
        ] },
      { tag: 'Quiet', text: "Say nothing. Hold the door for him.",
        fx: { flag: { s6e1Card: 'quiet', s6RushCard: true }, log: "Mon Aug 30. Lincoln opened the drawer on the first day and gave me a rush card with his name on it. I didn't say anything." },
        blocks: [
          { t: 'p', text: "Wes did not say anything. He picked up the card by its edges, the way you pick up a photograph, and put it in the inside pocket of his notebook where nothing could bend it, and stood back from the doorway with one hand on the door, as if there were somebody coming through it who ought to be let through first." },
          { t: 'p', text: "Lincoln looked at the hand on the door for some time. “That is also an answer,” he said. “I will minute it as one. I do not have a column for it. I will rule one.”" }
        ] }
    ] },
    { t: 'p', text: "“A point of order,” Lincoln said. “Before the card leaves this room. I would like it established whether a man may rush a house while regarding its mixers as a category error.”" },
    { t: 'p', text: "“Half the house does.”" },
    { t: 'p', text: "“Which half.”" },
    { t: 'p', text: "“The half that goes to them.”" },
    { t: 'p', text: "Lincoln wrote that down, word for word, and underlined *goes*. “When is it.”" },
    { t: 'p', text: "“Next month, basically. There are open houses first. You come, you eat the food, you watch Rhett do a speech. Nobody makes you say anything.”" },
    { t: 'p', text: "“I have eaten the food. I have heard the speech. I hold a title at that house by a vote of thirty to nothing, and a mug on the fourth hook.” He capped his pen. “I will attend in the capacity of a man with a card. It is a different capacity. I am told the food is the same.” He squared the folder and stood. “There is one more item. It is not for today. There is an adjective outstanding. Half past eight.”" },
    { t: 'p', text: "He went out past Wes into the hall, the thermos under his arm, and did not look back to see the card put away. He had seen it go in." },
    { t: 'card', kind: 'time', text: "4:45 PM · Briscoe, the front desk" },
    { t: 'p', text: "There was a box of Isaiah’s at the Lambda Nu house that had come down Jordan by mistake on Saturday with somebody’s mini-fridge, and it said *BOOKER — SHOES — DO NOT* on the side in marker, and the rest of the instruction had been torn off. Wes carried it up Fee Lane to Briscoe in the heat, and in through the doors, and stopped." },
    { t: 'p', text: "The lobby was what it had been a year ago: parents, carts, a line, carpet shampoo, a freshman on a duffel bag looking left at a bus station. Behind the front desk, with a clipboard and a lanyard and the desk-staff polo buttoned to the neck, Dani Castellano was running late check-in for a floor of eighteen-year-olds as though it were a small, unruly war she was winning." },
    { t: 'p', text: "She saw him over a father’s head. She did not stop doing anything. She handed the father a key, and a sheet, and a pen, and pointed the father at the elevator, and only then looked at Wes, and at the box, and back at Wes." },
    { t: 'p', text: "“Booker’s shoes,” she said. “Leave ’em. He’ll smell ’em and come.” She took the box off him over the counter and set it on the floor behind her without looking at it. “You owe me a Sunday. I texted it. I’m also saying it.”" },
    { t: 'choice', id: 's6e01m5_dani', style: 'dialogue', prompt: "“You owe me a Sunday. I texted it. I’m also saying it.”", options: [
      { tag: 'This one', text: "“This one. The fifth.”",
        fx: { flag: { s6e1Dani: 'this' }, log: "Mon Aug 30, the Briscoe desk. Dani said I owe her a Sunday. I said this one, the fifth." },
        blocks: [
          { t: 'p', text: "“This one. The fifth.”" },
          { t: 'p', text: "She looked at him for a second as if he had produced the exact change. “Labor Day weekend. Nobody’s here. The desk’s dead.” She wrote something on the back of the clipboard, not on the sheet. “Okay. Fifth.”" },
          { t: 'p', text: "A freshman put his hand on the counter, and she put a key in it without looking, and said over the kid’s head, “Fifth. Don’t be late, Kincaid.”" }
        ] },
      { tag: 'Coffee', text: "“It’s going to be a coffee.”",
        fx: { flag: { s6e1Dani: 'coffee' }, log: "Mon Aug 30, the Briscoe desk. Dani said I owe her a Sunday. I told her it was going to be a coffee." },
        blocks: [
          { t: 'p', text: "“It’s going to be a coffee.”" },
          { t: 'p', text: "“It’s going to be a coffee,” Dani repeated, to the father who was back for a second pen, as if he could back her up. “He thinks I’m cheap.” The father did not know what to do with that and took the pen. “It’s gonna be a coffee *and* a Sunday, Carmel. I’ll tell you which Sunday. You’ll know it ’cause I’ll tell you.”" },
          { t: 'p', text: "A freshman put his hand on the counter, and she put a key in it without looking, and said over the kid’s head, “Sunday. I’ll say which. Don’t be late, Kincaid.”" }
        ] },
      { tag: 'Yours', text: "“You name it.”",
        fx: { flag: { s6e1Dani: 'name' }, log: "Mon Aug 30, the Briscoe desk. Dani said I owe her a Sunday. I told her to name it." },
        blocks: [
          { t: 'p', text: "“You name it.”" },
          { t: 'p', text: "“Oh, I will.” She tapped the clipboard against the counter, once, the way she used to tap a pink slip. “I’ll name it, and I’ll name the place, and I’ll name what you’re buying. That’s what owing is, Carmel. You don’t get a vote.”" },
          { t: 'p', text: "A freshman put his hand on the counter, and she put a key in it without looking, and said over the kid’s head, “I’ll text the date. Don’t be late, Kincaid.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['dani.bond'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'dani.bond': 1 } } } ] },
    { t: 'p', text: "It was not a truce and it was not a fight. It was Dani at a desk in August, which was a weather he had been out in before, and he found that he had missed it. He went back out through the parents and the carts into the heat, with nothing in his hands now, and the card in his notebook against his back, and the equation in the margin with its shoes on." }
  ],
  next: 'counsel'
})
