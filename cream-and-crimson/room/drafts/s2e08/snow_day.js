PART('snow_day', {
  title: "Items Accumulate",
  location: "The Kincaid drive and garage, Carmel",
  time: 'Thu Jan 7, 2010 · 7:21 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "It had started before light. It was fine and dry and it came straight down, without hurry, like a thing that had been given the whole day. By seven the yard had no edges." },
    { t: 'p', text: "He had the phone in his hand at 7:21." },
    { t: 'p', text: "The thread did nothing. It had filed at that minute, or near it, every morning since the twentieth of December: a score, an obituary, a correction with the time in it, sent from a state where it was 6:21. This morning the top of the thread was last night. There was a notice, and one line of his own, and a call in red that he had not got to." },
    { t: 'p', text: "He had known it would be. He had looked anyway. He put the phone in one pocket of his coat and the card in the other, and went down." },
    { t: 'p', text: "His father was in the drive already, in the hospital parka, with the square shovel. The other one was standing in a drift by the garage door with its handle toward the house. Wes took it. Neither of them said good morning. They had worked this drive together since he was nine, and his father cut the edges first, and then they took it in lanes from the top." },
    { t: 'p', text: "Jim had the ice melt in a coffee can. He threw it underhand, like seed, at a rate he had plainly worked out. Forty pounds had seemed like a great deal in a parking lot." },
    { t: 'p', text: "The schools had called a two-hour delay, and Teddy had taken it for a holiday. He came out on the porch in his pajamas and his boots, unbuckled, and stood with his arms out." },
    { t: 'p', text: "“It’s the first snow of the decade.”" },
    { t: 'p', text: "“It isn’t,” Wes said. “There was no year nought.”" },
    { t: 'p', text: "He said it into the shovel. He did not hear it until it was out. It had been said to him on New Year’s Eve, down a telephone, from a back stair, and he had carried it a week without knowing it was loaded." },
    { t: 'p', text: "“There was so. It’s two thousand *ten.*”" },
    { t: 'p', text: "“The decade’s got twelve months to run.”" },
    { t: 'p', text: "“Dad.”" },
    { t: 'p', text: "“He’s right about the arithmetic,” Jim said, and threw a can of ice melt. “I don’t know where he got the word.”" },
    { t: 'p', text: "Teddy took that as half a win and moved to the next case. “Also they weren’t trying last night. They’re saving it.”" },
    { t: 'p', text: "“For what?”" },
    { t: 'p', text: "“February.”" },
    { t: 'p', text: "“That’s a theory,” Jim said." },
    { t: 'p', text: "It was. It had come in nine hours late, for a desk that had said from a highway it should have liked to hear it. Wes turned over a shovelful of snow. The phone was in his coat, on the left, and he knew exactly where." },
    { t: 'p', text: "Nora was behind the storm door in a sweatshirt, with the Nikon against her chest. The glass had fogged at the height of her mouth." },
    { t: 'p', text: "“Who says *nought?*”" },
    { t: 'p', text: "He shoveled. He took a lane down to the street and turned and brought the next one back. When he looked up she had not asked it twice. She had the camera at her eye instead, and it was on him. He heard the shutter go through the glass." },
    { t: 'p', text: "They finished at the apron. On the cedar fence post outside the kitchen window the fifteenth birdhouse had a cap of snow on it, as tall as the house was. It had a coffee-can roof and two screws and a date under the eave. It hung true." },
    { t: 'p', text: "In the garage his father knocked the shovels clean against the step and hung them on the pegboard, each in its outline. It was twenty to ten." },
    { t: 'choice', id: 'e8c6_file', style: 'action', prompt: "*Rule three. Nobody is there to read it.*", options: [
      { tag: 'Rule three', text: "File it.",
        fx: { flag: { filed: 'text' }, log: "Thursday. First snow. He filed it to a closed desk." },
        blocks: [
          { t: 'p', text: "He took his glove off with his teeth and did it standing by the Accord’s bumper, with his thumb going stiff." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
            { from: 'wes', text: "Item. First snow. A birdhouse is carrying it and hangs true. No reply requested.", time: 'Thu 9:40 AM' }
          ] },
          { t: 'p', text: "It went. He stood and looked at it, under a notice, with the time beside it." },
          { t: 'p', text: "Nothing came back. Nothing was supposed to. Somewhere in Bloomington there was a BlackBerry with this in it and nobody permitted to look. He found that this was not the same as nobody being there." },
          { t: 'p', text: "“Who are you writing to in the cold?” his father said, to the pegboard." },
          { t: 'p', text: "“Nobody. It’s a report.”" },
          { t: 'p', text: "“Hm.”" }
        ] },
      { tag: 'Paper', text: "Put it on a card.",
        fx: { flag: { filed: 'card' }, log: "Thursday. First snow. He put it on a card." },
        blocks: [
          { t: 'p', text: "There were 3x5s in the kitchen drawer, under the rubber bands, where his mother kept them for recipes she did not mean to give out. He took one, and the pen off the telephone pad, and wrote it on the counter in block capitals with the date first." },
          { t: 'p', text: "*1/7. FIRST SNOW. A BIRDHOUSE CARRIES IT. HANGS TRUE.*" },
          { t: 'p', text: "His capitals were not hers. Hers had been learned for an afternoon, and his were his father’s, off the card wired to the jumper cables. He looked it over for errors. There were none that he could find, and he was not the one who found them." },
          { t: 'p', text: "It went into the coat, behind the laminated one. A paper correction had been accepted once before, in a parking lot. It could wait five days in a pocket for somebody to hand it to." },
          { t: 'p', text: "“Was that my pen?” his mother said." },
          { t: 'p', text: "“I put it back.”" }
        ] },
      { tag: 'Five days', text: "Hold it.",
        fx: { flag: { filed: 'none' }, log: "Thursday. First snow. He kept it." },
        blocks: [
          { t: 'p', text: "He left the phone where it was. An item could be held. He had held larger ones, longer." },
          { t: 'p', text: "He said it to the garage instead." },
          { t: 'p', text: "“It hangs true.”" },
          { t: 'p', text: "“Hm?” said his father." },
          { t: 'p', text: "“Nothing. The birdhouse.”" },
          { t: 'p', text: "“It’s level. I checked it Christmas.”" },
          { t: 'p', text: "Jim hung the coffee can on its nail. He had not turned round. It was a true report, made to a man who already had it, and it had been received as fact and not entered anywhere." }
        ] }
    ] },
    { t: 'p', text: "By ten his father had gone in to the hospital, at the limit, with both hands on the wheel, and the drive had a skin on it again. Wes sat at the kitchen table with the Morrow. He was on page 412. It had begun to snow in the book as well." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
      { from: 'IMMY (FOOTNOTES)', text: "snowed in. you at 400 yet? the 11th stands.", time: 'Thu 10:15 AM' }
    ] },
    { t: 'choice', id: 'e8m2_immy', style: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', time: 'Thu 10:17 AM', prompt: "*She means the book. The eleventh is a Monday.*", options: [
      { tag: 'The fight', text: "“412. He should’ve stayed in Smolensk.”", sms: "412. He should've stayed in Smolensk.",
        fx: { flag: { immyJan: 'fight' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
            { from: 'IMMY (FOOTNOTES)', text: "SMOLENSK. bring that. i'm writing it down.", time: 'Thu 10:18 AM' }
          ] },
          { t: 'p', text: "Capitals again. He put that down as a second result, and went back to the other snow." }
        ] },
      { tag: 'The date', text: "“The 11th stands.”", sms: "The 11th stands.",
        fx: { flag: { immyJan: 'stands' } },
        blocks: [
          { t: 'p', text: "It was her sentence, with a capital on it. She did not answer. A thing that stood did not need to be told so twice." }
        ] },
      { tag: 'Left', text: "Leave it till the book is done.", noSend: true,
        fx: { flag: { immyJan: 'left' } },
        blocks: [
          { t: 'p', text: "He turned the phone over. There were a good many pages between 412 and the end, and he would rather arrive on the eleventh with all of them behind him than with a text." }
        ] }
    ] },
    { t: 'p', text: "He read. The snow went on. Twice he looked at the other thread, and it was as he had left it, and he did not look a third time until noon, when the phone lit for somebody else." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "packing. dwayne awaits. friday, the book.", time: 'Thu 12:02 PM' },
      { from: 'wes', text: "friday.", time: 'Thu 12:03 PM' }
    ] },
    { t: 'p', text: "The iron was up in the dining room. His mother had the board by the window, for the light off the snow, and she was doing two of his shirts. He had not asked her to. One was the blue oxford. She did the collar first, flat, from the points in, and she did not look up, and she did not mention a Camry." },
    { t: 'p', text: "“You’ll want them on hangers in the car,” she said. “Not folded.”" },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'p', text: "Out the window it was still coming down. On the post the cap had got taller, and the house under it had not moved." }
  ],
  next: 'cut_invite'
});
