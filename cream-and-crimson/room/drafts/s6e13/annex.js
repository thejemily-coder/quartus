// S6E13 annex — "Annex" (Group C). sc 9, target ~450.
// WED Nov 10, 2010, 1:00 - 1:20 AM. The long way from Ernie Pyle toward Jordan; the Music Annex. Follows say_it_again ("Go home the long way.").
// SEALED PLANT (§14.3; the Audrey seed): a cello through a practice-room door. NO name, face, gender, piece, composer; Wes does not knock;
//   nothing hints that it matters later. Wes's one line is not about music. Effect: s6CelloAnnex.
PART('annex', {
  title: "Annex",
  location: "The long way home · the Music Annex",
  time: 'Wed Nov 10, 2010 · 1:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He went home the long way, as he had been told. It was cold and clear, and his breath went up white under the streetlights on Seventh, and the campus was empty in the way that it was only empty after one: every window dark but the ones where somebody was losing a fight with a paper. His collar was still flat where she had turned it down. He did not touch it." },
    { t: 'p', text: "He was, and he could have said so to anybody who asked, as happy as he had been on any night of his life that she was not in the room for. Nobody asked. He walked with his hands in his jacket pockets and the Hamilton ticking at his wrist, and he took corners he did not need to take, to make it longer." },
    { t: 'p', text: "Near Jordan a side door of the Music Annex stood open three inches, propped with a folded concert program. He went in because it was warmer than outside and because it was a way through, and because he was in no hurry to be anywhere with a ceiling." },
    { t: 'p', text: "It was a corridor of practice rooms, a long one, cinder block painted the color of old teeth. Every door had a slot of wired glass at eye level. Every slot was dark but one, halfway down on the left." },
    { t: 'p', text: "Through that door a cello was playing one phrase. Eight notes, or nine. It went up, and turned, and came down, and on the way down it went wrong in the same place, a note that landed a hair flat and had to be leaned on to come right. Then it stopped, and started again from the top." },
    { t: 'p', text: "He stopped walking." },
    { t: 'p', text: "It went wrong in the same place four times. The fifth time it did not. The note came down where it belonged, clean, and the phrase finished, and there was a silence after it about as long as a breath." },
    { t: 'p', text: "Then the same phrase again, from the top, all the way through, the same as the fifth time. To make sure." },
    { t: 'p', text: "He did not go closer. Through the slot of glass from where he stood he could see the back of a wooden chair and the edge of a lamp and nothing else. Whoever it was had no idea that the hall had anybody in it." },
    { t: 'p', text: "He stood there longer than he had meant to. Somebody in there was saying one thing until it was right, and then saying it again, to be certain it had not been an accident, and nobody was listening but a stranger in a hallway at one in the morning. He thought that was about the best thing a person could do with a night." },
    { t: 'p', text: "The phrase started over a third time as he went out the far door. He let it close quietly behind him, so as not to be the thing that made somebody miss." },
    { t: 'set', fx: { flag: { s6CelloAnnex: true } } }
  ],
  next: 'rebound_season'
});
