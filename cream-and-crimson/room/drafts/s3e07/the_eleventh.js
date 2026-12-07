// S3E07 the_eleventh — "It Is a Date". Group D (Opus). heat 0.
// Immy's eleventh, paid small: the department's undergraduate hour† in Ballantine; her paper takes HIS side of Smolensk.
// e7m3_eleventh (phone): go and stand in the back ten minutes / text a footnote -> immy11 'went'|'footnote'. Footnote 14 either way.
// Audit: nothing romantic, no look held (CHEATING RULE; IMMY KEPT OPEN: door neither closed nor opened); Lowell does not ask
// about the form; "the eleventh stands" is not said again. The hour, the room and the flyer are fictional.
PART('the_eleventh', {
  title: "It Is a Date",
  location: "Ballantine Hall · a seminar room with eleven chairs",
  time: 'Thu Feb 11, 2010 · 3:20 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He was in the Kelley lobby with a problem set that had three answers on it and no coffee, because she had taken all four, when the phone went in his coat." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
      { from: 'immy', text: "THE ELEVENTH. BALLANTINE, FOUR O’CLOCK. THE DEPARTMENT’S UNDERGRADUATE HOUR. THIS IS A DATE. IT IS NOT AN INVITATION. THERE ARE ELEVEN CHAIRS AND YOU ARE NOT ONE OF THEM.", time: 'Thu 3:20 PM' }
    ] },
    { t: 'p', text: "It had been on the calendar since January in capital letters, and it turned out to be a room. He read it twice and laughed out loud at a man selling Kelley sweatshirts, who did not take it personally." },
    { t: 'choice', id: 'e7m3_eleventh', style: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', time: 'Thu 3:22 PM', prompt: "*Eleven chairs. Ballantine is six minutes. Dinner is at six, on a chair.*", options: [
      { tag: 'Go', text: "Go. Stand in the back for ten minutes.", noSend: true,
        fx: { flag: { immy11: 'went' } },
        blocks: [
          { t: 'p', text: "There was a flyer on the door, typed, with the tape put on straight: *I. DAUGHERTY. “He Should Have Stayed in Smolensk”: Caulaincourt and the Case for Stopping.*" },
          { t: 'p', text: "It was his side. She had spent a month telling him he was wrong about it, in capitals, and now she had taken it off him and gone up a lectern with it." },
          { t: 'p', text: "He let himself in at the back. Nine graduate students sat round a long table in coats, and at the end of it Dr. Lowell was eating an apple. Immy stood at a music stand in the green sweater, gone at one elbow, with her pages clipped and her hair cut by herself, and she was arguing August 1812 better than he had: a burned city, a long road, a supply line that already did not reach, and a man who wrote it all down and was not listened to." },
          { t: 'p', text: "She saw him at the back. She did not stop." },
          { t: 'p', text: "“As a colleague of mine put it in January, wrongly,” she said, “and I quote him only to improve him—” and she improved him, at length, with page numbers. Lowell took another bite of the apple and did not turn round. He had asked his one question this term already." },
          { t: 'p', text: "At ten past four Wes went out the way he had come in, quietly, with five minutes on a chair still to give." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
            { from: 'immy', text: "FOOTNOTE 14 IS YOU. ‘W. KINCAID, IN CONVERSATION.’ IT IS THE ONLY TIME YOU WILL BE CITED. THE MORROW IS DUE THE 22ND.", time: 'Thu 4:40 PM' }
          ] }
        ] },
      { tag: 'Footnote', text: "Text her a footnote.", sms: "p. 412. he should’ve stayed. cite me.",
        fx: { flag: { immy11: 'footnote' } },
        blocks: [
          { t: 'p', text: "He sent it from the lobby and went back to the problem set, which did not care about Smolensk, and did the fourth answer." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
            { from: 'immy', text: "I DID. FOOTNOTE 14. ‘W. KINCAID, IN CONVERSATION.’ YOU WERE NOT INVITED AND YOU ARE IN IT ANYWAY. THE MORROW IS DUE THE 22ND.", time: 'Thu 4:40 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "He stood with the phone in his hand. Somewhere in Ballantine, in a stapled paper with page numbers, he was footnote fourteen, right in January for the wrong reasons and cited for it. They had never once agreed about anything without a fight first, and he hoped they never would. It was the best way he knew to be in anybody’s paper." },
    { t: 'p', text: "He put the Morrow on the list for the twenty-second, under *lecture* and over *neck*, and went to find a chair to practice on." }
  ],
  next: 'cicero_chair'
});
