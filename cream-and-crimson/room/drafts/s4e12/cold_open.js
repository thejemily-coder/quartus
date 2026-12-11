// S4E12 cold_open — "Declined" — TIER-1 by content (#92 recalled, not played). Wells Library, the fourth floor, the west windows.
// Mon May 3, 12:58–1:20 AM. Finals week. "The Funeral" from a stranger's headphones (title only). Call #92 at 12:04 AM, five minutes,
// narrated in three sentences (calls.count +1 -> 92). Sunday's chapter recalled (~120 words): Drew's first gavel, too soft then too
// hard; his sentence, formally, entered; Colin in the back row, hands empty. Sully's *79.* (Sun 5:15 AM). The university mail, first
// time since Friday: a Kelley locker notice; under it the detective's forward stamped Fri Apr 30, 4:51 PM: the prosecutor's office
// declines to file. "Told you. Or not." Six months and no verb he can feel. The stairs callback is "Her one thing" (s4e11Stairs:
// 'hospital'). c1 s4e12c1_declined (dad | tack | morning). Then back to the problem set.
// NEVER: triumph; Strickland named; a call to Caroline; lyrics. Flags: declinedRead, drewGavel, s4e12Declined.
PART('cold_open', {
  title: "Declined",
  location: "Wells Library · the fourth floor, west windows",
  time: 'Mon May 3, 2010 · 12:58 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Finals week had taken the fourth floor of Wells the way weather takes a town. Every carrel was taken, and some of the carpet. Across the aisle a girl had gone down face first on a managerial accounting text, open at the chapter on variance, with her pen still uncapped in her hand and a yellow line running off the page where she had left." },
    { t: 'p', text: "Somebody two rows over had headphones on and the volume too high. The song came down the row thin and tinny, all treble, a long patient build that never seemed to arrive. Wes knew it by the second bar. It was “The Funeral.” Whoever was playing it at one in the morning in finals week either had a sense of humor or did not." },
    { t: 'p', text: "He had the west windows, and the parking lot below them, and an accounting problem set he had been looking at for forty minutes. His phone lay face up on the table next to the calculator." },
    { t: 'set', fx: { stat: { 'calls.count': 1 }, flag: { declinedRead: true, drewGavel: true } } },
    { t: 'p', text: "It had rung at four minutes past twelve, and he had taken it on the east stair, under the exit sign. It had been five minutes, as she had said it would be: shorter hours, correct and pleasant, “Kincaid” at the top and “Good night, Kincaid” at the bottom, the week ahead laid out in its proper order between them. Nothing in it had been wrong, and he had come back to the table and not been able to remember one word of the problem set." },
    { t: 'p', text: "Before that there had been the chapter. Six hours ago, the dining room of Lambda Nu with the tables pushed back and the chairs in rows, and Drew Lindquist at the front with a gavel he had never held. The first time he brought it down it barely sounded. The second time he hit the table hard enough to make the pitcher jump, and the room laughed, and he let it. Then he said his sentence again. He had promised the porch on Friday that he would, and he said it the way you say a thing for the minutes: *This house has no opinion about anybody on Third Street that it did not have in February.* The secretary wrote it down. It was entered. In the back row, in the last chair by the kitchen door, Colin Ambrose sat with his legs crossed and nothing in his hands. In three years nobody had ever seen him at a chapter meeting without a gavel or a pen. He looked as if he had been waiting a long time to sit back there." },
    { t: 'p', text: "Before that, at a quarter past five on Sunday morning, a text from Beverly by way of a dorm room on 4 North: *79.* He had sent *79.* back. It seemed a long time ago." },
    { t: 'p', text: "He gave up on the problem set and opened his university mail, because it was the only thing on the phone he had not looked at since Friday." },
    { t: 'p', text: "Safari took its time. The webmail page loaded in pieces, the blue banner first, then the column of messages, the way it always did over the library wireless, as though the university were reluctant to be reached at this hour. There were eleven new ones. A dining survey. Two from Lowell’s seminar list. A notice from the Kelley School: *All lockers in the Undergraduate Building must be emptied by 5 PM Friday, May 7. Contents remaining will be discarded.*" },
    { t: 'p', text: "Under that, one with a subject line that was only a forward and a case number." },
    { t: 'phone', app: 'news', owner: 'wes', thread: 'IU Webmail · Inbox', items: [
      { from: 'IUPD Investigations', text: "Fwd: Case 09-11-0147", time: 'Fri Apr 30, 4:51 PM' },
      { from: 'Monroe County Prosecutor (fwd)', text: "This office has reviewed the matter of November 14, 2009, referred by the Indiana University Police Department, and declines to file.", time: 'Fri Apr 30, 4:51 PM' },
      { from: 'IUPD Investigations', text: "Told you. Or not.", time: 'Fri Apr 30, 4:51 PM' }
    ] },
    { t: 'p', text: "He read it twice. It took no longer the second time." },
    { t: 'p', text: "The man in the tan sport coat had said it in the little room on Seventeenth Street, with his glasses hanging on their cord: *a letter may or may not come.* He had not said what the letter would say if it came. Wes had heard the *may not* and kept it. For a week he had watched the mailbox at the Briscoe desk, and the whole time it had been sitting on a server, since ten to five on Friday, while he stood on a porch on Jordan watching Drew say a sentence for the first time." },
    { t: 'p', text: "*Declines to file.*" },
    { t: 'p', text: "Six months. A staircase on the other side of Jordan, a man going backward three steps, a spindle breaking, a knuckle that still did not sit where it had sat before. A form in March, signed by somebody who had waited four months to sign it. A Monday morning in a tie, telling it in order to a recorder with a red light, and at the end of it three names, and then the one thing he had wanted on the record about the last of them: that she had told Calloway to get him to a hospital. All of it had gone across the street to an office he had never seen. Now this had come back. It had a subject and an object and a verb, and he could not feel the verb at all." },
    { t: 'p', text: "He waited for relief. More than one person had told him it would. It did not come. What came was smaller and flatter: the knowledge that a door he had been leaning on with his whole weight since November had not, in fact, been a door. He had leaned on a wall. He could stop now. His shoulder did not know that yet." },
    { t: 'p', text: "Two rows over, the song in the stranger’s headphones finally got where it had been going, and ended, and started again from the beginning." },
    { t: 'choice', id: 's4e12c1_declined', style: 'action', prompt: "*It was one in the morning. Somebody ought to know.*", options: [
      { tag: 'Family', text: "Forward it to Dad.",
        fx: { flag: { s4e12Declined: 'dad' }, log: "Mon May 3, 1 AM, Wells. The prosecutor declined to file. I forwarded it to Dad." },
        blocks: [
          { t: 'p', text: "He pressed forward, and typed *Dad* in the address line, and watched the phone fill in the rest of a hospital email address he had never once used. In the body he wrote nothing. Then he wrote *FYI.* Then he took that out, because his father would read it as a joke, and he left it empty and sent it." },
          { t: 'p', text: "Jim Kincaid got up at ten to five every morning of his life. He would have it before he had his shoes on. He would read it twice and say *Hm* to the kitchen, and Ellen would say *What,* and that would be the end of it in Carmel until somebody decided otherwise." }
        ] },
      { tag: 'Tack', text: "Text Tack one word.",
        fx: { flag: { s4e12Declined: 'tack' }, log: "Mon May 3, 1 AM, Wells. The prosecutor declined to file. I texted Tack one word." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Tack', items: [
            { from: 'wes', text: "Declined.", time: 'Mon 1:03 AM' }
          ] },
          { t: 'p', text: "He did not expect anything back. Tack slept in a room off a furnace and kept his phone in a coffee can. Four minutes later the table buzzed." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Tack', items: [
            { from: 'Tack', text: "ok catcher. now go to bed", time: 'Mon 1:07 AM' }
          ] },
          { t: 'p', text: "He did not go to bed. But he read it more times than he had read the other one." }
        ] },
      { tag: 'Hold it', text: "Put the phone face down till morning.",
        fx: { flag: { s4e12Declined: 'morning' }, log: "Mon May 3, 1 AM, Wells. The prosecutor declined to file. I put the phone face down and told nobody till morning." },
        blocks: [
          { t: 'p', text: "He turned the phone over on the table. The screen went dark against the wood with a little click." },
          { t: 'p', text: "It had sat on a server since Friday and nobody had died of it. It could sit under his hand till it was light. Whoever got it first would get it in the morning, from a person who had slept on it. That seemed like the least he owed it, after six months." }
        ] }
    ] },
    { t: 'p', text: "Then he pulled the problem set back in front of him and found the line where he had stopped. Straight-line, declining-balance, units of production. A machine bought for forty thousand dollars, useful life five years, salvage value four thousand. It was a sentence with a verb in it he could do something about. He did it, and then the next one." },
    { t: 'p', text: "At twenty past one the girl across the aisle woke up with the accounting text printed backward on her cheek, looked at the clock, said “No,” to nobody, quite clearly, and went back to variance." }
  ],
  next: 'below_the_fold'
});
