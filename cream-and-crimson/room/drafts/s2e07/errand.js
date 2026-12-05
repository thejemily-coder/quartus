PART('errand', {
  title: "For Tenth Street",
  location: "The Marsh on 116th · an auto-parts store on Range Line",
  time: 'Tue Dec 29, 2009 · 3:05 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The Marsh had its after-Christmas face on: wrapping paper at half price in a cart by the door, and a man in a Colts jacket arguing gently with the lottery machine." },
    { t: 'p', text: "The phone cards hung on pegs beside it. He took one off the hook. Sixty minutes. The girl at the register said “Happy New Year” as if it were a question she had been asking all day." },
    { t: 'p', text: "In the Accord, with the engine running for the heat, he scratched the silver off with the edge of a cent. It was a new one, with the boy on the back reading on a log. There had been two in his change before Christmas. One was taped heads down to an index card in somebody’s breast pocket. This was the other." },
    { t: 'p', text: "He kept a pack of 3x5 cards in the console, because his father did. He copied the number out in block capitals, digit by digit, the way you check a dose. Under it he wrote:" },
    { t: 'beat', text: "**FOR TENTH STREET.**" },
    { t: 'p', text: "Nothing else. No name at the top, no name at the bottom." },
    { t: 'p', text: "There was a book of stamps in the glove box, which his mother put in every car in the family like a first-aid kit. He addressed an envelope off the corner of another envelope, a rural route copied twice, and walked it to the blue box outside the store, and pulled the lid down once more to be sure it had gone." },
    { t: 'if', cond: "f.wroteBack === 'ink'", then: [
      { t: 'p', text: "The letter was upstairs, not written yet. It would go tonight, by itself, in its own envelope. He did not put the one in with the other." }
    ] },
    { t: 'p', text: "He did not tell anyone. Nobody asked." },
    { t: 'card', kind: 'location', text: "Range Line Road" },
    { t: 'p', text: "The auto-parts store smelled of rubber and coffee left on a burner. The bulbs were at the end of the aisle, past the wiper blades. The fitment book hung off the rack on its chain, a fat thing with greasy corners." },
    { t: 'p', text: "He did not open it. He had had the number since the twenty-first. He found it on the second row down and took one sleeve off the peg." },
    { t: 'p', text: "At the counter a man in a red shirt turned the sleeve over and looked at him over his readers." },
    { t: 'p', text: "“That’s not for an Accord.”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Just the one?”" },
    { t: 'p', text: "“Just the one.”" },
    { t: 'p', text: "Eleven dollars and change. The man put it in a paper bag too big for it and folded the top over twice, as if it might get out." },
    { t: 'p', text: "At the light at 116th he took a second card off the pack and wrote on it against the steering wheel, four words, in the same capitals. The light was long. Then he fixed the card to the sleeve with a rubber band from the console and put both in the glove box, under the owner’s manual, and shut it." },
    { t: 'p', text: "The light went green. Somebody behind him tapped the horn, once, politely, the Carmel way." },
    { t: 'set', fx: { flag: { minutesCard: true, bulbBought: true } } }
  ],
  next: 'driveway'
});
