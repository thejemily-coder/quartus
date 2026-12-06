// S3E06 ribbon_bus — "Ribbon". Group D (Opus). heat 0.
// The 6 bus north on Jordan (3:40 PM): the unopened KELSEY thread (last item: Tuesday's donuts); pink surveyor's ribbon on stakes in Lambda Nu's side lot; one tag: ZX HOUSING CORP.
// SEALED, surface only: no survey, no lender, no "June", no explanation. The September referent is canon's surveyor's clipboard (S1E04: "ZX Housing Corp. of Indiana", read upside down).
// Evening: Ohio State 69, Indiana 52 (Assembly Hall; IU's fifth straight loss); no player, clock or attendance. The floor says nothing.
// The first unplanned night apart. He does not text her. ribbonSeen true.
PART('ribbon_bus', {
  title: "Ribbon",
  location: "The 6 bus, north on Jordan Avenue · then Briscoe Quad",
  time: 'Wed Feb 10, 2010 · 3:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The 6 was standing room only, its floor a brown lake of everybody’s boots, its windows fogged from inside. Somebody had wiped a porthole by his head with a sleeve. He held the bar with his left hand. His phone was in his right." },
    { t: 'p', text: "KELSEY (SCOREBOARD). The last thing in it was Tuesday: the capitals, the donuts, *all of him.* He had opened it four times since noon and closed it again. He did not type." },
    { t: 'p', text: "Jordan Avenue came past in pieces: a couch on a porch with snow on all three cushions, a girl walking backward into the wind. Then the porch at Lambda Nu, shoveled; he had shoveled it at eight." },
    { t: 'p', text: "Then the side lot." },
    { t: 'p', text: "It was not a lot. It was the strip between the house and the hedge where nobody parked, because the ground went soft in March. Since December it had been the only clean snow on the block." },
    { t: 'p', text: "It was not clean now. There were stakes in it, a line of them, from the sidewalk back toward the alley, plain wood, driven in at a slant. At the top of each somebody had tied pink surveyor’s ribbon, and the wind took them all the same way, so they snapped together, like flags at a car lot." },
    { t: 'p', text: "The bus sat at the stop sign longer than any law required. The stake nearest the sidewalk had a tag stapled to it, hanging by one corner. He wiped the porthole with his cuff." },
    { t: 'p', text: "**ZX HOUSING CORP.**" },
    { t: 'p', text: "He knew the words. He had read them upside down off a surveyor’s clipboard in September, on that same strip of ground, when it was weeds: *ZX Housing Corp. of Indiana.* The tag had left off the state." },
    { t: 'p', text: "He looked across the street at the white columns. Nobody was on that porch. Just the ribbons, going." },
    { t: 'p', text: "The bus went on." },
    { t: 'p', text: "He meant to ask Colin. He filed it between the lecture he owed on Thursday and the salt he owed Teo. He thought of Drew in the fall, at the end of a treasurer’s report nobody had followed: *A note that doesn’t get called is a note somebody’s saving.* He had not known what that meant then, either. He did not know what he had just looked at, and the bus was already past the hedge." },
    { t: 'set', fx: { flag: { ribbonSeen: true }, log: "Wed Feb 10. Pink ribbon on the side lot." } },
    { t: 'card', kind: 'time', text: "Evening" },
    { t: 'p', text: "The lounge on 4 North had the game on, Ohio State at Assembly Hall, and for the first half it had a great deal to say about it. By the second half it had less. By the end it was sixty-nine to fifty-two, at home, the fifth loss running, and the floor, which by every account had stood on the couches on Sunday and hollered at a football game, said nothing at all. Somebody found the remote and put on something with a laugh track, and the laugh track did the laughing for everybody." },
    { t: 'p', text: "He went down the hall to 4N-12. Isaiah was not back yet. No one knocked." },
    { t: 'p', text: "He sat on his own bed. He had slept at Teter on Sunday and Monday and Tuesday, and before that there had been Friday, a room in Brown County with the sleet going past the window, and a girl who had decided, weeks ahead and on her own, that the first person would be him. He had been thinking about that since a pew on Sunday. He had meant, since the pew, to be someone who deserved having been chosen like that. He still meant it. It had lasted until about twenty past twelve today in its first form, and he did not yet know what its second form was." },
    { t: 'p', text: "The phone was face up on the desk. Nothing came. He did not send anything." },
    { t: 'p', text: "It was the first night since Sunday that he would sleep in his own bed, and the first night ever, since the flip cup, that it was not because of a plan." }
  ],
  next: 'desk_plain'
});
