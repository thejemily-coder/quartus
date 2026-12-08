// S4E03 dusk_porch — "The Desk Has Reviewed the Coverage" — TIER-1 (Group A, the desk). Fri Mar 26, 7:52-8:02 PM EDT, rain (sunset
// ~8:03; ruling 2). The Lambda Nu porch, the glider (the Kappa seat). Wes on the steps since seven, not waiting for anything; the house
// quiet (Teo's "I'll make 'em."). Kelsey asked for the night (c13 read by if-blocks: HERE no reply / ONE THING *tomorrow.* / TEO
// *Tomorrow, Wes.*). USER Q7: Caroline in the glider ten minutes; the desk register, DELIBERATELY LIGHT: "The desk has reviewed the
// coverage." s4e3c14_coverage and [canon] / keep / nocomment; "in a drawer" on all three roads. She keeps it funny: the post's
// "(sorry, SISTER)" (B's verbatim text); comments six and ten (B's text). On boardThreadSeen 'all': "And 'the Desk' was in-house. That is a leak..."
// / "Rule six is for the van." / "Rule six has been noted." She asks after Kelsey once ("Is she—" "She asked for a night." "Then give her
// a night." "I am." "Good."); no advice (E4). NEITHER SAYS she came anyway, on the day of all days: shown by duration only, the umbrella
// dripping on the boards. 7:58: inside at the front window Teo refreshes the house laptop: *update she's on the porch rn* (on screen for
// the player); Teo looks out, closes the laptop; Wes sees only Teo's face for one second. 8:02: "The desk will go. Goodnight, Kincaid."
// No "Wes", no touch. The glider keeps moving after she's out of it. End card: END OF EPISODE THREE. Next: "Steps." -> tag_drawer
// (out of order, D). She wears the waxed jacket (the camel coat is with Bernie). Wes never says "Caroline" to her. No stats.
PART('dusk_porch', {
  title: "The Desk Has Reviewed the Coverage",
  location: "Phi Lambda Nu · the porch",
  time: 'Fri Mar 26, 2010 · 7:52 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "It had rained since four, and the porch roof was the only dry place on Jordan Avenue." },
    { t: 'p', text: "He had been on the steps since seven. Not waiting for anything. He had come out because the house was too quiet, and it was too quiet because Teo had made it that way: had gone room to room at five with the face he used for the kitchen schedule and said something to every brother in it, so that by dinner nobody had said a word about anything, and the silence had a shape, and every room he walked into fell into it. It was worse than noise. He had taken his plate out to the porch and eaten on the top step, and then sat there after the plate was empty, with his back against the post and his feet on the step below, and watched the rain come down off the gutter in a sheet in front of him like a bead curtain in a restaurant." },
    { t: 'p', text: "His phone was face down on the step beside him." },
    { t: 'if', cond: "f.s4e3Night === 'onething'", then: [
      { t: 'p', text: "The last thing on it was hers, all lowercase, one word and a period: *tomorrow.* He had not answered it. It had not been a question." }
    ] },
    { t: 'if', cond: "f.s4e3Night === 'teo'", then: [
      { t: 'p', text: "The last thing on it was hers: *Tomorrow, Wes.* With his name in it, the way she only said his name when it was serious. He had not answered it. It had not been a question." }
    ] },
    { t: 'if', cond: "f.s4e3Night !== 'onething' && f.s4e3Night !== 'teo'", then: [
      { t: 'p', text: "The last thing on it was his, and under it nothing. He had not expected anything under it. That was the answer, and he had said he was there when she wanted him, and he was." }
    ] },
    { t: 'p', text: "The light was going. It went early on a day like this; the sun was somewhere up behind all that gray, setting on schedule, and none of it got down to the street. The streetlights had come on early and stood in their own rain. Across Jordan, Zeta’s floodlights were on their timer, lighting the wet lawn for nobody." },
    { t: 'card', kind: 'time', text: "7:52 PM" },
    { t: 'p', text: "She came up the walk under an umbrella." },
    { t: 'p', text: "A black one, the big kind, with a wooden handle, the kind of umbrella that came from a stand in a front hall in Lake Forest. Under it the waxed jacket, not the camel coat; the camel coat was somewhere else tonight. Jeans, the brown loafers, dark at the toes from the walk. She came up the steps past him, closing the umbrella as she came under the roof, shaking it once over the rail, and she did not look at him and did not stop, and walked down the length of the porch to the glider at the end of it, and sat down." },
    { t: 'p', text: "The Kappa seat. Rhett had named it on Monday. It had been hers for five days." },
    { t: 'p', text: "She set the umbrella against the arm of the glider, point down. It began, at once, to drip on the boards. She crossed her ankles. The glider moved back an inch under her and forward an inch and settled." },
    { t: 'p', text: "She did not say why she had come. He did not ask." },
    { t: 'p', text: "He turned round on the step so his back was to the post and he was facing her down the porch, ten feet of wet boards between them, and waited, and she let him wait exactly long enough." },
    { t: 'p', text: "“The desk,” she said, “has reviewed the coverage.”" },
    { t: 'choice', id: 's4e3c14_coverage', style: 'dialogue', prompt: "*The coverage.*", options: [
      { tag: 'And?', text: "“And?”",
        fx: { flag: { s4e3Coverage: 'and' }, log: "Fri Mar 26. The desk came to the porch in the rain. It had reviewed the coverage. I said, And?" },
        blocks: [
          { t: 'p', text: "“And?”" },
          { t: 'p', text: "“And it finds the photography poor,” she said, “and the facts, regrettably, accurate.” She smoothed the waxed jacket over her knee. “The sweatshirt is in a drawer. It will stay in a drawer.”" }
        ] },
      { tag: 'Keep it', text: "“Keep it.”",
        fx: { flag: { s4e3Coverage: 'keep' }, log: "Fri Mar 26. The desk came to the porch in the rain. It had reviewed the coverage. I told her to keep the sweatshirt." },
        blocks: [
          { t: 'p', text: "“Keep it,” he said." },
          { t: 'p', text: "“The desk intends to.” She smoothed the waxed jacket over her knee. “In a drawer.”" }
        ] },
      { tag: 'No comment', text: "“The correspondent has no comment.”",
        fx: { flag: { s4e3Coverage: 'nocomment' }, log: "Fri Mar 26. The desk came to the porch in the rain. It had reviewed the coverage. The correspondent had no comment." },
        blocks: [
          { t: 'p', text: "“The correspondent has no comment.”" },
          { t: 'p', text: "“The correspondent never does. It is his best quality.” She smoothed the waxed jacket over her knee. “The sweatshirt, for the record, is in a drawer.”" }
        ] }
    ] },
    { t: 'p', text: "The desk had a great many drawers. He had never seen one of them. He supposed there was room." },
    { t: 'p', text: "“The desk was described,” she went on, in the voice for findings, “as a K-Rho, and then, in parentheses, corrected to *SISTER*. In capitals. With an apology. It is the only correction anybody on that site has issued, and it is accurate, and the desk would like to offer its author a position.” She looked out at the rain. “The rest of it is less distinguished. Comment six placed an apostrophe correctly, and the desk was so moved it had to sit down. Comment ten is the word *chair*, in capitals, which is not a comment. It is a noise a person makes. The desk has had a long day, and that is the part it minds.”" },
    { t: 'p', text: "He laughed. He had not expected to, and it came out of him anyway, short, and the rain took most of it." },
    { t: 'if', cond: "f.boardThreadSeen === 'all'", then: [
      { t: 'p', text: "“And ‘the Desk,’” she said, “was in-house.” She turned her head and looked at the front window of the house, at the curtains, at the light behind them, as if she could see through to every brother in every room. “That is a leak. The desk will be speaking to the house.”" },
      { t: 'p', text: "“Rule six is for the van.”" },
      { t: 'p', text: "“Rule six,” she said, “has been *noted.*”" }
    ] },
    { t: 'p', text: "She told him the Kappa Rho chapter breakfast had been eggs; that Hadley on the front steps had looked at the letters on her back and looked at her face and said nothing at all, *which the desk thought was very well brought up of her.* She told him Bernie had taken her coat home from Kilroy’s and kept it overnight in her own room, on principle, and had returned it at noon with a single word, and that the word had not been *huh.* She would not tell him what it had been. She was funny. She was very good at it. He had seen her do it for rooms, and she did it now for one person on a step, at full width, as if it were a room." },
    { t: 'p', text: "Then she asked, once." },
    { t: 'p', text: "“Is she—”" },
    { t: 'p', text: "“She asked for a night.”" },
    { t: 'p', text: "Caroline was quiet for a moment. The umbrella dripped." },
    { t: 'p', text: "“Then give her a night,” she said." },
    { t: 'p', text: "“I am.”" },
    { t: 'p', text: "“Good.”" },
    { t: 'p', text: "That was all. She did not tell him what to do. She did not tell him anything about Kelsey at all; she looked at the rain, and he looked at the rain." },
    { t: 'p', text: "A car went by on Jordan, slowly, with its wipers going, and somebody in the passenger seat turned to look at the porch, and the car went on. Neither of them watched it go. He sat on the step and she sat in the glider in front of the whole street, and the umbrella dripped on the boards, and the dripping was the only thing on the porch that was counting." },
    { t: 'card', kind: 'time', text: "7:58 PM" },
    { t: 'p', text: "Behind him, inside, at the front window, the curtain was open a few inches, and Teo was on the window seat with the house laptop on his knees." },
    { t: 'p', text: "He refreshed it, once, and read, and his face did nothing, and on the screen under the last comment there was a new one." },
    { t: 'p', text: "**27** · anonymous · 7:58 PM — *update she’s on the porch rn*" },
    { t: 'p', text: "Teo looked up from it, out through the gap in the curtain, at the porch: at Wes on the top step with his back to the post, at the girl in the glider at the end of it in the rain. He looked for a long moment. Then he closed the laptop, carefully, with both hands, the way you close a book in a church." },
    { t: 'p', text: "Wes did not see the screen. He turned his head at some sound, the window seat creaking, and saw Teo’s face in the gap of the curtain, for a second, looking at him. Then the curtain fell to, and it was just the window, and the light behind it." },
    { t: 'p', text: "He turned back. She was looking at the rain." },
    { t: 'card', kind: 'time', text: "8:02 PM" },
    { t: 'p', text: "At two minutes past eight she stood up." },
    { t: 'p', text: "She took the umbrella off the arm of the glider and shook it once, and buttoned the top button of the waxed jacket, and came back down the length of the porch, past him, to the top of the steps, and stood there opening the umbrella out into the rain, a black dome going up over her with a sound like a sheet shaken out." },
    { t: 'p', text: "“The desk will go,” she said. “Goodnight, Kincaid.”" },
    { t: 'p', text: "“Night.”" },
    { t: 'p', text: "She went down the steps under the umbrella and down the walk and turned south on Jordan, and the rain closed behind her, and in a minute she was only the umbrella, going away under the streetlights, and then she was not even that." },
    { t: 'p', text: "Behind him, at the end of the porch, the glider was still moving. A little. Back an inch, forward an inch, with nobody in it, the way a thing goes on moving after the weight has been taken off it, because nobody has told it yet. He watched it. It went back, and forward, and back, smaller each time." },
    { t: 'p', text: "Then it stopped." },
    { t: 'p', text: "He sat on the step until the sky was gone altogether and the streetlights were the only light on Jordan, each one standing in its own rain, and the boards at the end of the porch where the umbrella had been had a dark wet ring on them, round, as if somebody had set something down there and taken it away." },
    { t: 'card', kind: 'act', text: "END OF EPISODE THREE. Next: “Steps.”" }
  ],
  next: 'tag_drawer'
});
