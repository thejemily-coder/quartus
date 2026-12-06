// S3E03 cut_stairlight — TIER-1 cutaway. The season's ONE SMALL TELL. Exterior only: a light and a collar.
// No face, no thought, no adjective of feeling, no name of either woman. Reads stmtKelsey (text: one more look; wells: fifty).
// tell1:true. caroline.jealous +1 (9 -> 10, clamp 20). The panel is under 90 words; the strokes are not counted or explained.
PART('cut_stairlight', {
  title: "Forty Seconds",
  location: "Read Center, Tenth Street · the east stair",
  time: 'Fri Jan 22, 2010 · 12:16 AM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "The east stair of Read was poured concrete with a steel rail. Each landing had one light in a wire guard, and over the fire door a red EXIT sign." },
    { t: 'if', cond: "f.stmtKelsey === 'text'", then: [
      { t: 'p', text: "On the landing between two and three stood a figure in a camel coat, with a telephone. The telephone was dark. A thumb lit it, and it was looked at once more. Then it went into the coat pocket." }
    ], else: [
      { t: 'p', text: "On the landing between two and three stood a figure in a camel coat, with a telephone. The telephone went into the coat pocket." }
    ] },
    { t: 'p', text: "The figure did not go up. A radiator knocked on the floor below. Nothing on the stair moved, and the light was on a timer and wanted motion. After a while it went out." },
    { t: 'if', cond: "f.stmtKelsey === 'wells'", then: [
      { t: 'p', text: "The sign stayed on. By its red there was a rail, and the shape of a coat. The sign had a tick in it, about one to the second, and it ticked fifty times." }
    ], else: [
      { t: 'p', text: "The sign stayed on. By its red there was a rail, and the shape of a coat. The sign had a tick in it, about one to the second, and it ticked forty times." }
    ] },
    { t: 'p', text: "Then a hand went up to the collar of the coat and squared it, one side and then the other. The light came on because of that. The figure went up." },
    { t: 'card', kind: 'time', text: "12:31" },
    { t: 'p', text: "The room at the top of that stair. One bed was still made. A girl with a braid sat at the desk, a cardigan over her nightgown. By the door, borrowed court shoes and a note: *For Bernie, with thanks.*" },
    { t: 'p', text: "Under the gooseneck, the front cover of an anatomy text: a name in blue ink and a row of upright strokes. She added one. She looked at it. She put a dot after it, which she had not done before, and shut the cover as the door opened." },
    { t: 'set', fx: { flag: { tell1: true } } },
    { t: 'if', cond: "(s['caroline.jealous'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'caroline.jealous': 1 } } } ] }
  ],
  next: 'sly_dog'
});
