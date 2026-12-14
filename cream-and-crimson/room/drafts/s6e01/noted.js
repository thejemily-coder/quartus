// S6E01 noted — "Noted" — standard. Group E. sc 17, cap 600, target 550.
// Fri Sep 3, 2010, 9:05 AM. A201, the Friday section (DEVIATION: the sheet says "the lecture hall"; first_day put the A201 lecture
//   at 11:15 MW, so 9:05 Friday is the discussion section: a smaller room, a graduate student; "accrual" eleven times kept).
// b1 ninety minutes' sleep; *Dr. Cash* in the notebook, and nothing on the credit side. b2 Hannah's habit (send them anyway; rules not restated).
// b3 m11 s6e01m11_habit (plain | more) -> s6e1Habit; s6HannahCourtney. *pi theta. thursday. i wasn't great.* / more: + *she was nice*.
// b4 no reply through the hour (group A pays it at 11:58 PM). b5 one sentence: the one other person he tells everything; lunch in three hours.
// NEVER: Hannah answering; Hannah naming Caroline; the rules recited; a call.
// Flags: s6e1Habit, s6HannahCourtney.
PART('noted', {
  title: "Noted",
  location: "Bloomington · the Kelley School, the A201 Friday section",
  time: 'Fri Sep 3, 2010 · 9:05 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "A201 met on Fridays in sections: sixty people instead of three hundred, in a long low room in the basement of the business school with no windows and a whiteboard that had been written on and wiped so often it had gone the gray of a sidewalk. A graduate student in a Kelley polo stood at the front with a marker and a T-account, debits on the left, credits on the right, and said good morning to sixty people who did not say it back." },
    { t: 'p', text: "Wes was in the back row. He had slept ninety minutes. Everything in the room had a faint bright edge on it, the marker, the polo, the ceiling tiles, as if it had been gone over once with a highlighter." },
    { t: 'p', text: "He wrote *Dr. Cash* in his notebook, which was how the first line of a journal entry began, the debit side, the thing you got. Then he looked at it. A journal entry was not finished until it balanced. Somewhere under it there had to be a *Cr.*, the thing it cost, an equal amount on the other side. He did not write one. He sat and looked at the line with nothing under it." },
    { t: 'p', text: "There was a rule, and it was not about permission. Since May he had told Hannah the things he did, plain, so that somebody alive had the true ledger and not the one he kept in his head, which rounded. In August she had told him he did not owe her them anymore, and to send them anyway, every time. He took the phone out under the desk." },
    { t: 'choice', id: 's6e01m11_habit', style: 'phone', app: 'sms', thread: 'hannah', prompt: "The text he owes Hannah.", time: 'Fri 9:11 AM', options: [
      { tag: 'Plain', text: "*pi theta. thursday. i wasn’t great.*", sms: "pi theta. thursday. i wasn’t great.",
        fx: { flag: { s6e1Habit: 'plain', s6HannahCourtney: true }, log: "Fri Sep 3, A201. Sent Hannah the habit text: a Pi Theta, Thursday, and I wasn't great." },
        blocks: [
          { t: 'p', text: "Three sentences. It was the whole of what he knew how to put in a text, and it was true, and it was smaller than the thing it was about, the way a receipt is smaller than dinner." }
        ] },
      { tag: 'More', text: "*pi theta. thursday. i wasn’t great.* Then a fourth line: *she was nice*", sms: "pi theta. thursday. i wasn’t great.",
        fx: { flag: { s6e1Habit: 'more', s6HannahCourtney: true }, log: "Fri Sep 3, A201. Sent Hannah the habit text: a Pi Theta, Thursday, and I wasn't great. Then that she was nice." },
        blocks: [
          { t: 'p', text: "He looked at the three sentences on the screen and found that they were true and that they left her out, as if she had been weather. He typed one more line and sent that too." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'wes', text: "she was nice", time: 'Fri 9:12 AM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "Nothing came back. A minute. Five. The graduate student said *accrual* and wrote it on the board and underlined it, and went on saying it, and Wes counted without meaning to, the way he counted pitches. Eleven times. The phone lay dark against his leg through all eleven." },
    { t: 'p', text: "She was on this campus now, a quarter of a mile off, in a Friday of her own. She answered when she answered. That had always been the deal, and he had always liked it, and this morning he liked it less, and that was nobody’s fault but the man in the back row." },
    { t: 'p', text: "He did not text anyone else. There was one other person he told everything to, the whole of it, in order, and had since October; and for the first time since October there was a thing he could not tell her; and he was going to eat lunch across a table from her in three hours." },
    { t: 'p', text: "At ten to ten the graduate student capped the marker and said the problem set was due Wednesday. Wes closed the notebook on *Dr. Cash.* It still did not balance. He had not expected it to." }
  ],
  next: 'thats_my_boy'
})
