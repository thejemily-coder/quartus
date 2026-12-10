// S4E08 center_desk — Briscoe center desk, Tue Apr 13 4:40 PM (Wes POV). Split out of quieter by the script editor so the
// Kappa Rho library (house_half, 4:05 PM) can play between the lunch and the desk. IUPD card m7 s4e8m7_card.
PART('center_desk', {
  title: "re: Oct.",
  location: "Briscoe Quad · the center desk",
  time: 'Tue Apr 13, 2010 · 4:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'location', text: "BRISCOE · THE CENTER DESK · 4:40 PM" },
    { t: 'p', text: "Dani was on the desk. She had the binder open and the red pen behind her ear, and she saw him come through the lobby doors and did not go back to the binder. She waited until he was at the counter. Then she put one finger on a small white card that had been lying by the peppermint dish, and slid it across to him without picking it up." },
    { t: 'p', text: "“Somebody wants you,” she said. “Detective. Don’t make that face.”" },
    { t: 'p', text: "He had not known he was making one. He looked at the card. It had the university seal on it, and INDIANA UNIVERSITY POLICE DEPARTMENT, and a name he did not know with the word *Detective* under it. Somebody had written a four-digit extension beside the printed number in blue ballpoint. He turned it over. On the back, in the same pen, two words: *re: Oct.*" },
    { t: 'p', text: "“He came by at two,” Dani said. “Suit jacket, no tie. Asked for you by first and last. I said you were in class, which, I don’t know your life, maybe you were. He said no rush. He said have him call when it’s convenient.” She took the pen from behind her ear and clicked it. “He was polite. That’s the bad kind.”" },
    { t: 'p', text: "“Did he say what about?”" },
    { t: 'p', text: "“Carmel. It says on the back what about.”" },
    { t: 'p', text: "It did. He knew what October was. Everybody who had lived on the fourth floor of this building knew what October was; there was a square of linoleum on the third-floor landing that people still stepped across. He had been told in the fall that the file was closed. He turned the card face up again." },
    { t: 'choice', id: 's4e8m7_card', style: 'dialogue', prompt: "*re: Oct.*", options: [
      { tag: 'Soon', text: "“I’ll call him Thursday.”",
        fx: { flag: { iupdCard: 'thu' }, log: "Tue Apr 13. An IUPD detective left his card at the Briscoe desk about October. I said I'd call him Thursday." },
        blocks: [
          { t: 'p', text: "“I’ll call him Thursday,” he said." },
          { t: 'p', text: "“Thursday.” She wrote something in the margin of the binder, in red, the size of a fingernail. He thought it was the day. “Do it sitting down. Not walking to class with the thing on your shoulder. You sound different when you’re walking.”" }
        ] },
      { tag: 'Later', text: "“I’ll call him Monday.”",
        fx: { flag: { iupdCard: 'mon' }, log: "Tue Apr 13. An IUPD detective left his card at the Briscoe desk about October. I said I'd call him Monday." },
        blocks: [
          { t: 'p', text: "“I’ll call him Monday,” he said. “I can’t do one more thing this week.”" },
          { t: 'p', text: "“Monday.” She wrote something in the margin of the binder, in red, the size of a fingernail. He thought it was the day. “He said no rush and I believe him. Guy like that’s got all month. Just don’t let Monday turn into a different Monday.”" }
        ] }
    ] },
    { t: 'p', text: "He took out his wallet and put the card in behind his ID, in the slot with the clear window. The detective’s name was covered. His own face looked out over the top of it, eighteen years old and sunburned, from a photograph taken in August." },
    { t: 'p', text: "Dani had gone back to the binder. She did not ask him how he was. She had asked him that on Monday at ten past seven in the morning, over the worst coffee in Monroe County, and she was not a person who asked a thing twice in two days. She pushed the peppermint dish an inch toward him with the back of her hand, and kept reading." },
    { t: 'p', text: "He took one. It was Tuesday. In three hours he had a library to sit in." }
  ],
  next: 'two_votes'
});
