// S6E09 for_the_record — "For the Record" — TIER-1 (sc 3; Group C; target ~1,300). DECISIONS S6E08-B6, -B7; SERIES_CANON E9 FORWARD (1).
// Mon Oct 18, 2010, 12:40 – 1:25 PM. Wells Library, the fourth floor, a carrel. Hannah by TEXT (no call), LG enV3, lowercase, no apostrophes (her S6E07 habit).
// Order (her rule, S5E01 the_camry: "Inside three days, every time, whoever it is."): the Friday report first (Collins, after the party; "sure"; he will not
//   call; NO name), then the news (Piper, Sunday, asked twice), then her rule ("the day either one of us isn't, it stops"): the nights are over FOR NOW.
// Glad, a little sad, very dry: the flannel ("It's enrolled", Dec 30, 2009) extended, not repeated. FOR THE RECORD (S6E08-B7): Piper is a yes, but not who
//   he was talking about in March (= the March lie to Kelsey; Hannah: "the March thing", S5E01). She never names Caroline. HE DOES NOT ANSWER.
// "congratulations. i mean it in the way that i mean it." (bible, verbatim). c3 s6e09c3_hannah (know | thanks | okay) -> s6HannahText; all end "carmel."
// Effects: s6HannahEnded; hannah.bond +1 (< 35).
// NEVER: Caroline's name; the years they dated; a phone call; Hannah asking him for anything; Wes confirming or denying March; Nicole's name; teach; the side yard.
PART('for_the_record', {
  title: "For the Record",
  location: "Wells Library · the fourth floor",
  time: 'Mon Oct 18, 2010 · 12:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The fourth floor of Wells at twenty to one on a Monday was carrels and radiators and one boy asleep on an atlas. Wes took the carrel at the end of the row, by the window that looked down on the bus loop. He put the phone on the desk and nothing else. He had not brought a book. He had not meant to pretend that he was here for one." },
    { t: 'p', text: "Three days. Inside three days, every time, whoever it is. She had said it in May, on his parents’ front step, in a CARMEL FIRE T-shirt with *11* written on the heel of her hand, and he had said yes to it before she finished, and he had kept it every time since. Friday night had ended at half past three on Saturday morning under the arch at Collins. Three days ran out today." },
    { t: 'p', text: "He did it in the order she had taught him. The report came first. The news could wait one text." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "friday report. a girl from collins, after the party at our house. she was sober and so was i, nearly. her room.", time: 'Mon 12:42 PM' },
      { from: 'wes', text: "i didnt tell her anything and i didnt promise anything. when i was leaving she asked if shed see me again and i said sure.", time: 'Mon 12:43 PM' },
      { from: 'wes', text: "im not going to call her.", time: 'Mon 12:43 PM' }
    ] },
    { t: 'p', text: "He did not give the name. Her rules had never asked for one. *Names make me fair,* she had said once, *and fair’s exhausting.* He sat back. The boy on the atlas turned a page in his sleep, or seemed to." },
    { t: 'p', text: "She was on a clinical day. He knew her Mondays the way he knew his own. She would be on a floor somewhere in a blue top with her phone in the pocket over her heart, and it would buzz there, and she would not look at it until she had finished whatever she was doing to whoever it was. It took eleven minutes." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "ok. thats the data. you already know which part of it i dont like.", time: 'Mon 12:54 PM' },
      { from: 'wes', text: "the sure.", time: 'Mon 12:54 PM' },
      { from: 'hannah', text: "yes.", time: 'Mon 12:55 PM' }
    ] },
    { t: 'p', text: "That was all she said about it. She did not say what the girl would do with the word. She did not have to. He had walked under the arch with it still in the room behind him, and he had known then what the word was going to cost somebody who was not him." },
    { t: 'p', text: "Then the news. He had typed it three times in his head on the walk over, and every time it came out the same length, and so he sent it that length." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "and the other thing. sunday i asked speedway. i asked her twice. she said yes.", time: 'Mon 12:56 PM' },
      { from: 'wes', text: "her name is piper. youre going to see it anyway. its on facebook since 8 this morning.", time: 'Mon 12:56 PM' }
    ] },
    { t: 'p', text: "Nothing came back. One minute. Two. Below the window a bus knelt at the curb and stood up again. Three. He watched the screen go dark on its own and did not touch it to light it up. He knew what she was doing. She was not hurt and she was not deciding anything. She was finishing whatever was in front of her, and then she was standing somewhere, a supply room or the end of a hall, and reading it twice, as he read things twice." },
    { t: 'p', text: "Four minutes." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "good.", time: 'Mon 1:00 PM' },
      { from: 'hannah', text: "im at the hospital on a clinical so i havent seen anybodys facebook. im not going to look. you told me. thats the version i get.", time: 'Mon 1:00 PM' },
      { from: 'hannah', text: "you know what names do to me. ok. piper.", time: 'Mon 1:01 PM' },
      { from: 'hannah', text: "so thats us done for now. the nights. the day either one of us isnt, it stops, and nobody makes a speech. i dont share with girlfriends. its a rule and its a good one.", time: 'Mon 1:01 PM' }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'wes', text: "i know.", time: 'Mon 1:02 PM' }
    ] },
    { t: 'p', text: "*For now.* She had put it in the middle of the sentence, where she put anything she wanted him to find and did not want to point at. He found it. He did not say so." },
    { t: 'p', text: "Then she sent three more, a minute apart, and he could have told anybody who asked which was which." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "im glad. thats not a polite word, i checked it before i sent it. im glad.", time: 'Mon 1:03 PM' },
      { from: 'hannah', text: "the blue flannel stays here. it was enrolled. as of today its tenured.", time: 'Mon 1:04 PM' },
      { from: 'hannah', text: "also i want it noted that i said by halloween and its october 18. i was conservative.", time: 'Mon 1:05 PM' }
    ] },
    { t: 'p', text: "He laughed, once, out loud, on the fourth floor of the library. The boy on the atlas lifted his head and looked at him with real reproach and put it down again." },
    { t: 'p', text: "Glad, and the flannel, and the date. That was her: the true thing first, then the thing that cost her something, said as if it were a filing matter, and then a joke to shut the drawer on it. She had been doing it since they were sixteen. He did not think she knew how plainly it showed. He had never told her, because he had never wanted her to stop." },
    { t: 'p', text: "He was typing something about the flannel when the next one came. It did not have a joke in it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "for the record, and im only saying it once.", time: 'Mon 1:07 PM' },
      { from: 'hannah', text: "piper is a yes. good. but shes not who you were talking about in march.", time: 'Mon 1:07 PM' },
      { from: 'hannah', text: "not a question. chart note. its written, its done.", time: 'Mon 1:08 PM' }
    ] },
    { t: 'p', text: "March. He knew which March she meant. It was a sentence he had said to Kelsey so that she would stay: that if he had wanted to be with the other one like that, he would be. It was the one flat lie he had told anybody that whole year. He had told Hannah all of it in May, on that same front step, with her two fingers on his wrist. *And the March thing,* she had said. *You’ve been carrying that since March.* And then: *Okay. It’s out. Don’t pick it back up.*" },
    { t: 'p', text: "She was not picking it up. She was setting it on the table, where he could see it, beside the other thing." },
    { t: 'p', text: "He typed. He deleted it. He typed something else, and it was shorter, and he deleted that too. A third time he got as far as a capital letter, which he never used with her, and looked at the capital letter, and took it back. Whatever he sent would have a name in it, or would very carefully not have one, and she would be able to tell which, from a supply room, in four seconds. A full minute went by on the top of the screen. The radiator under the window ticked. He put the phone face down on the desk and left his hand flat on the back of it." },
    { t: 'p', text: "She let the minute go. She let another one go. She had said once, and she meant once." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "congratulations. i mean it in the way that i mean it.", time: 'Mon 1:11 PM' }
    ] },
    { t: 'choice', id: 's6e09c3_hannah', style: 'phone', app: 'sms', thread: 'hannah', time: 'Mon 1:12 PM', prompt: "*congratulations. i mean it in the way that i mean it.* She is done. You get the last text.", options: [
      { tag: 'Plain', text: "*i know you do.*", sms: "i know you do.",
        fx: { flag: { s6HannahText: 'know', s6HannahEnded: true }, log: "Mon Oct 18. I told Hannah about Friday and about Piper, in order. Our nights are over for now. I told her I know she means it." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'wes', text: "i know you do.", time: 'Mon 1:12 PM' },
            { from: 'hannah', text: "good. thats the whole chart. go eat something with a vegetable in it. im back on the floor.", time: 'Mon 1:13 PM' },
            { from: 'hannah', text: "carmel.", time: 'Mon 1:13 PM' }
          ] }
        ] },
      { tag: 'Warm', text: "*thank you, reyes.*", sms: "thank you, reyes.",
        fx: { flag: { s6HannahText: 'thanks', s6HannahEnded: true }, log: "Mon Oct 18. I told Hannah about Friday and about Piper, in order. Our nights are over for now. I thanked her, by her last name." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'wes', text: "thank you, reyes.", time: 'Mon 1:12 PM' },
            { from: 'hannah', text: "reyes. look at you. formal for the occasion.", time: 'Mon 1:13 PM' },
            { from: 'hannah', text: "youre welcome. im back on the floor. carmel.", time: 'Mon 1:13 PM' }
          ] }
        ] },
      { tag: 'Ask', text: "*are we okay.*", sms: "are we okay.",
        fx: { flag: { s6HannahText: 'okay', s6HannahEnded: true }, log: "Mon Oct 18. I told Hannah about Friday and about Piper, in order. Our nights are over for now. I asked if we were okay." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'wes', text: "are we okay.", time: 'Mon 1:12 PM' },
            { from: 'hannah', text: "were fine. were always fine, its the worst thing about us. carmel.", time: 'Mon 1:14 PM' }
          ] }
        ] }
    ] },
    { t: 'if', cond: "(s['hannah.bond'] || 0) < 35", then: [
      { t: 'set', fx: { stat: { 'hannah.bond': 1 } } }
    ] },
    { t: 'p', text: "He sat with the phone a while longer and the bus loop below him filling and emptying. She was back on a floor, in a blue top, doing something exactly right to a stranger, and she had not asked him for one thing. Of all the people he would tell this week, she was the only one who had been told the truth in the right order, the whole of it that was his to tell. And she was the one he was going to see less of." },
    { t: 'p', text: "He picked up the phone, and put it in his pocket, and went down four flights to his one-thirty without a book." }
  ],
  next: 'second_hand'
});
