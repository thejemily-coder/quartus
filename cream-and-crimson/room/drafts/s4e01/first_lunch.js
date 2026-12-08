// S4E01 first_lunch — "The Table Under the Clock" — TIER-1 (Wes/Caroline; Reid). Group C (Opus, tier-1 care; A approves Caroline's lines).
// Thu Mar 11, 12:13 – 1:20 PM. The Union Commons, the table under the clock. Heat 0.
// FIXTURE 1, the first standing lunch (DECISIONS: E1 WEDNESDAY AND THE LUNCHES; THU: the first standing lunch, where Wes invites her
// to the house). The clock too loud (the_window: "It ticks as if it has been asked to testify"); she is there at 12:13 with two trays
// and does not explain the second (his order; she has watched him order at the Union since October). She came out of Ballantine at noon
// (the_window, s4e1c4 'line'). The one_text "Received." seam: on s4e1WedText 'received' she notes it; on 'none' she notes the silence;
// both honor the register. She does not ask about last night (the calls' rule, "without one question"); he does not offer.
// THE LIST: item 2 still blank. He suggests; she rejects each with a reason. The calls' rhythm, in daylight, in public.
// REID (DECISIONS: REID IN MARCH, ENDORSES IT), 12:40, with a Zeta friend; VERBATIM: "Glad she's got a buddy while the Dean eats my
// spring. I'll lend her out." Kisses the top of her head ("Care."). Steals a fry. s4e1m4_lend: interest ("Look at this guy." / "The desk is
// not a library book.") / thanks [canon] ("Any time, Brother K." He means it.) / look (she is looking at her tray; Reid doesn't notice).
// Wes's interior, once, sincere, uncorrected: if Reid was fine with it, it was fine. Exterior on Caroline only (the tray moved back half
// an inch); no reading of her here (the Reid read is Friday's, B's goodbye_hug).
// s4e1c7_invite: plain [canon] / desk / reid (Reid at the door: "Take her! Told you! Lending her out!"; she closes her eyes for one
// second). "The desk will attend." on every road. Kelsey once: Friday-morning exam, studying tonight with sisters at the A-D-Tau house
// (the_desk_is_born: Third Street, the chapter room, "Kids and Their Brains"); "Tell her good luck from the desk." "I will."
// "Kincaid" only from her. No meter moves (no Caroline meter; reid.radar +0). Sighting: the page does not say who noticed.
// Flags: s4e1Lend interest|thanks|look; s4e1Invite plain|desk|reid.
PART('first_lunch', {
  title: "The Table Under the Clock",
  location: "Indiana Memorial Union · the Commons, the table under the clock",
  time: 'Thu Mar 11, 2010 · 12:13 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The clock hung on the wall over the table like a judge over a bench, a big round institutional thing with a white face and black hands and a red second hand that did not sweep but stepped, once a second, with a sound like somebody setting down a teacup a little too hard. Under it was a table for four that nobody ever sat at. You could get the table under the clock at noon on any day of the week. That was its whole reputation." },
    { t: 'p', text: "He came in from the Seventh Street side at thirteen minutes past twelve, two minutes early, which he had planned so that he would be the one already sitting there." },
    { t: 'p', text: "She was already sitting there." },
    { t: 'p', text: "She had her back to the wall, under the clock, with her coat folded on the chair beside her and the notebook shut on the table, and in front of her were two trays. On one, a salad she had evidently built by committee and a cup of tea. On the other, a grilled cheese with tomato, a paper boat of fries, and a Cherry Coke, which was what he got at the Union when he could not decide, which was most days, and which he had not known anybody had noticed." },
    { t: 'p', text: "She did not explain the second tray. She moved it an inch toward the empty chair, the way you move a document across a desk for signature." },
    { t: 'p', text: "He sat. “You got me lunch.”" },
    { t: 'p', text: "“I was early,” she said. “I had nothing to do.”" },
    { t: 'p', text: "Overhead the clock set down its teacup. Again. Again." },
    { t: 'if', cond: "f.s4e1WedText === 'received'", then: [
      { t: 'p', text: "“Received,” she said, after a moment, to the salad, in his voice from the screen, without the period. “The desk had not requested a reply. It notes that one arrived. It notes that it was one word.”" },
      { t: 'p', text: "“You said no reply requested.”" },
      { t: 'p', text: "“The desk did say that.” She speared a tomato. “The desk has entered it as compliance.”" }
    ], else: [
      { t: 'p', text: "“The desk sent an item last night,” she said, to the salad. “It requested no reply. It received none.” She speared a tomato. “The desk has entered that as compliance. It is very rare. It wished to say so.”" }
    ] },
    { t: 'p', text: "She did not ask him about last night. She never asked; it had been the first thing he had noticed about the calls, back in the fall, that she never once asked where he had been, and it turned out it held at noon in a crowded room as well as it held at midnight in a stairwell. He did not offer. He ate a fry. The night before sat in him like the warmth that stays in a car after you turn off the engine, and he left it there, where it belonged." },
    { t: 'p', text: "The Commons went on around them, loud with the Thursday before break. A table of Kelley boys in matching quarter-zips was planning Cancún with the seriousness of a war cabinet. Two girls by the window were splitting a cookie with a ruler. Somebody had dropped a tray near the registers and the whole room had applauded, which it always did, which was one of the few things he liked without reservation about Indiana." },
    { t: 'p', text: "It was strange to talk to her in daylight. It was strange the way it is strange to see a teacher in a grocery store. It was her and it was the desk, and it was the same rhythm as the calls, the same back and forth with the same weight on the same words, and he could see her face while she did it. He kept forgetting that he could, and remembering, and it went through him each time like a missed stair." },
    { t: 'p', text: "“Two,” he said." },
    { t: 'p', text: "She looked at him over the tea." },
    { t: 'p', text: "“Your list. You still don’t have two.”" },
    { t: 'p', text: "“The desk is aware of the condition of its own list, Kincaid.”" },
    { t: 'p', text: "“I could help.”" },
    { t: 'p', text: "“The desk will hear proposals.” She opened the notebook to the page near the back, where it said *1. Sit somewhere with a window.* with a small neat tick beside it now, and under it *2.*, and the period, and nothing. She uncapped her pen and held it over the nothing, as if to show that the position was open and that she had a pen." },
    { t: 'p', text: "“The library at midnight.”" },
    { t: 'p', text: "“Disallowed. The desk said yesterday that it would not. The point was the option. If it exercises the option, it no longer has the option.”" },
    { t: 'p', text: "“That’s not how options work.”" },
    { t: 'p', text: "“That is exactly how options work. Ask Reid. He is in finance.”" },
    { t: 'p', text: "“Sleep in.”" },
    { t: 'p', text: "“The desk tried. On Sunday. It woke at six-fifteen and made its bed and then stood beside the bed and did not know why it had done that.” She considered the salad. “Ruth Ann said it was the most frightening thing she had seen since a barn fire. Rejected.”" },
    { t: 'p', text: "“Dinner somewhere with a tablecloth.”" },
    { t: 'p', text: "“The desk has eaten at a tablecloth every Sunday of its life. Two is supposed to be new.”" },
    { t: 'p', text: "“Kirkwood at night, then. Just walking.”" },
    { t: 'p', text: "“One was a window. Two cannot be a street. There has to be a progression. The desk is building a list, not a parade route.”" },
    { t: 'p', text: "“The wrong shoes.”" },
    { t: 'p', text: "She put the pen down. “That,” she said, “was not a proposal. That was a provocation. The desk will not dignify it.” A pause, in which the clock stepped twice. “The desk has *looked* at shoes, Kincaid. It is not ready.”" },
    { t: 'p', text: "He laughed, and she watched him laugh with the look she had for a sentence that had come out better than she had drafted it, and then she capped the pen and closed the notebook on the empty two." },
    { t: 'p', text: "“**The desk is still working on two.**”" },
    { t: 'p', text: "“You’ve had it a day.”" },
    { t: 'p', text: "“I have had *one* for seven months.” She set the closed notebook square to the edge of the table. “It is in no hurry. It wishes to get two right.”" },
    { t: 'card', kind: 'time', text: "12:40 PM" },
    { t: 'p', text: "Reid came through the Commons at twenty to one from the bookstore end with a Zeta junior in a quarter-zip whose name Wes had been told twice and lost twice. They were laughing at something. Reid laughed the way he walked, first and all the way, and people at the tables he passed looked up and smiled at him without knowing why, the way you smile at a dog that is clearly having the best day of its life." },
    { t: 'p', text: "He saw them. His face lit up half a second before the rest of him changed direction, the smile arriving first, and he said something to the quarter-zip, who went on toward the door, and he peeled off and came across to the table under the clock with his hands already out." },
    { t: 'p', text: "“*Kincaid.*” One hand came down on Wes’s shoulder and stayed, a good solid clap, the hand of a man who had played quarterback for a Catholic school and still thought of every shoulder as a teammate’s. “Look at this. The table under the *clock.* Nobody sits here. You guys found the one table in this building nobody sits at.”" },
    { t: 'p', text: "“The clock is too loud,” Caroline said." },
    { t: 'p', text: "“The clock is *crazy* loud.” He looked up at it, delighted, as if it were a feature. Then down at Wes, still with the hand on his shoulder, and the smile turned all the way on. It was a great smile. It was the best thing about him and he knew it, and he spent it freely, like a man who had never once in his life been short." },
    { t: 'p', text: "“**Glad she’s got a buddy while the Dean eats my spring,**” Reid said. “**I’ll lend her out.**”" },
    { t: 'p', text: "He bent and kissed the top of her head, quickly, through her hair, the way you touch the doorframe of a house you grew up in on the way past." },
    { t: 'p', text: "“Care.”" },
    { t: 'p', text: "Then he reached across Wes’s tray and took a fry out of the paper boat, and ate it, and pointed at Wes with the hand that had held it, as if the fry had sealed something." },
    { t: 'choice', id: 's4e1m4_lend', style: 'dialogue', prompt: "*Reid, smiling, with a hand on your shoulder and a fry.*", options: [
      { tag: 'Joke', text: "“I’ll return her with interest.”",
        fx: { flag: { s4e1Lend: 'interest' }, log: "Thu Mar 11. Reid said he'd lend her out. I said I'd return her with interest." },
        blocks: [
          { t: 'p', text: "“I’ll return her with interest.”" },
          { t: 'p', text: "Reid laughed, the real one, and shook Wes by the shoulder like a branch. “*Look* at this guy. Finance humor. You sure you don’t want to come to Kelley, man? We’d have you.”" },
          { t: 'p', text: "“**The desk is not a library book,**” Caroline said." },
          { t: 'p', text: "“The desk,” said Reid fondly, to Wes, as if sharing a joke about a sister. “She’s got a whole bit.” He let go of the shoulder." }
        ] },
      { tag: 'Thanks', text: "“Thanks, man.”",
        fx: { flag: { s4e1Lend: 'thanks' }, log: "Thu Mar 11. Reid said he'd lend her out. I said thanks." },
        blocks: [
          { t: 'p', text: "“Thanks, man.”" },
          { t: 'p', text: "“Any time, Brother K.”" },
          { t: 'p', text: "He meant it. That was the thing about Reid that nobody who had not stood next to him ever quite believed: he meant all of it, every time, all the way down. He gave the shoulder a last squeeze and let it go." }
        ] },
      { tag: 'Look', text: "Look at Caroline.",
        fx: { flag: { s4e1Lend: 'look' }, log: "Thu Mar 11. Reid said he'd lend her out. I looked at Caroline." },
        blocks: [
          { t: 'p', text: "He looked across the table at her." },
          { t: 'p', text: "She was looking at her tray. Not at the salad on it, or at the tea; at the tray, the brown plastic of it, as if it had something printed on it she needed to read." },
          { t: 'p', text: "Reid did not notice. He was already turning toward the door, where the quarter-zip was waiting with the door held, and he let go of the shoulder on his way." }
        ] }
    ] },
    { t: 'p', text: "“Gotta run. Lawyer from Indy on the phone at one, the alumni guys at two, it’s a whole thing. After break it’s every day.” He was backing away between the tables as he said it, still facing them, still smiling, the way he left every room, so that you got the smile till the last possible second. “You two have fun. Kincaid. Care. *Love* this.”" },
    { t: 'p', text: "He turned and went, and the room smiled at him on the way out without knowing why." },
    { t: 'p', text: "If Reid was fine with it, it was fine." },
    { t: 'p', text: "It settled in Wes as simply as that, and he was glad of it, and he picked up the grilled cheese, which had gone a little cold while the clock went on overhead." },
    { t: 'p', text: "Caroline reached out and moved her tray back half an inch, to exactly where it had been before Reid’s hand had crossed it for the fry. She did it without looking, the way you straighten a picture on a wall in your own house. Then she picked up her tea." },
    { t: 'p', text: "Reid had stopped at the door to say something to the quarter-zip, who was laughing. He had the door open. He had one foot in the hall." },
    { t: 'p', text: "It was Thursday. Thursdays at the house were always people. Tonight would be more people, because it was the last Thursday before break and nobody had an eight o’clock on Friday that they intended to go to. He had known since he sat down that he was going to say it. He had not known how." },
    { t: 'choice', id: 's4e1c7_invite', style: 'dialogue', prompt: "*Thursday at the house. Reid is at the door.*", options: [
      { tag: 'Plain', text: "“Come to the house tonight.”",
        fx: { flag: { s4e1Invite: 'plain' }, log: "Thu Mar 11. The first standing lunch. I asked Caroline to come to the house tonight." },
        blocks: [
          { t: 'p', text: "“Come to the house tonight.”" },
          { t: 'p', text: "She looked up from the tea. “**The house is having people?**”" },
          { t: 'p', text: "“The house is always having people. Thursdays it’s having more.”" },
          { t: 'p', text: "She thought about it for one tick of the clock, and then for another, the way she thought about a lede: whether it was true, and whether it was the right length." },
          { t: 'p', text: "“**The desk will attend.**”" }
        ] },
      { tag: 'Desk', text: "“The house has requested the desk.”",
        fx: { flag: { s4e1Invite: 'desk' }, log: "Thu Mar 11. The first standing lunch. I told Caroline the house had requested the desk." },
        blocks: [
          { t: 'p', text: "“The house has requested the desk. Tonight. Eight.”" },
          { t: 'p', text: "“**The house has not met the desk.**”" },
          { t: 'p', text: "“The house will love the desk.”" },
          { t: 'p', text: "She regarded him over the tea with grave suspicion, as if he had brought her a quote with no name attached to it." },
          { t: 'p', text: "“**The desk will attend,**” she said, “**for the purpose of verifying that.**”" }
        ] },
      { tag: 'Ask Reid', text: "Ask Reid first.",
        fx: { flag: { s4e1Invite: 'reid' }, log: "Thu Mar 11. The first standing lunch. I went to ask Reid before I asked Caroline to the house." },
        blocks: [
          { t: 'p', text: "He half turned in the chair toward the door. “Hey, Reid—is it cool if she comes by the house tonight? It’s just a Thursday, it’s—”" },
          { t: 'p', text: "Reid had heard the end of it. He leaned back in through the door with one hand on the frame and called it across the Commons, cheerfully, at a volume meant for a stadium, over the war cabinet and the cookie and the ruler:" },
          { t: 'p', text: "“*Take* her! Told you! *Lending her out!*”" },
          { t: 'p', text: "Four tables turned round. Then the door swung shut on him and he was gone." },
          { t: 'p', text: "Caroline closed her eyes for one second. Exactly one; the clock stepped once while they were shut, and she opened them on the next." },
          { t: 'p', text: "“**The desk will attend.**”" }
        ] }
    ] },
    { t: 'p', text: "“Eight,” he said. “The porch. People will be on it.”" },
    { t: 'p', text: "“People will be on it,” she said, as if writing down an address." },
    { t: 'p', text: "“And Kelsey?” she said. “The desk would like to see Kelsey.”" },
    { t: 'p', text: "“She can’t. She’s got an exam at nine tomorrow. She’s at the chapter house tonight with four of her sisters and a stack of flash cards the size of a brick, for a class she calls Kids and Their Brains.”" },
    { t: 'p', text: "“That is not its name.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“The desk approves of the renaming.” She set the cup down. “**Tell her good luck from the desk.**”" },
    { t: 'p', text: "“I will.”" },
    { t: 'p', text: "He would tell her at dinner, on the phone, and Kelsey would say *aw,* and mean it, and tell him to have fun." },
    { t: 'card', kind: 'time', text: "1:20 PM" },
    { t: 'p', text: "At twenty past one she looked at the clock, which she did not need to do, because the clock had been telling both of them the time out loud for an hour and seven minutes." },
    { t: 'p', text: "“The desk has a section at one-thirty,” she said. “Ballantine. It is going to walk there at an ordinary pace, by the front door, past everyone.” She stood, and put the coat on, and did the buttons from the bottom, all of them. She stacked her tray on his without asking, and both on the end of the table, squared. “Tuesday is break. So the next one is the twenty-third.”" },
    { t: 'p', text: "“The twenty-third.”" },
    { t: 'p', text: "“Twelve-fifteen. The clock.” She picked up the notebook. “And tonight, Kincaid. Eight. The porch, with people on it.”" },
    { t: 'p', text: "She went out between the tables at an ordinary pace, by the front, the long way, past everyone. He watched her as far as the registers and then made himself stop, and finished the Cherry Coke, which had gone flat, and sat for a minute more at the table nobody sat at, under the clock, which went on setting down its teacup over his head as if it had been asked to keep the minutes and meant to." }
  ],
  next: 'briscoe_desk'
});
