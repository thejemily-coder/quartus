PART('cut_seen', {
  title: "Precedent",
  location: "The HPER · the balcony rail above the gym",
  time: 'Sat Nov 14, 2009 · 11:10 AM',
  pov: 'ensemble',
  heat: 0,
  blocks: [
    { t: 'p', text: "Bitsy Hargrove stood at the balcony rail in a Kappa Rho quarter-zip. She had a pink BlackBerry in one hand and, under her arm, the leather folder that went everywhere she did. She was looking down at four hundred people like a woman doing a head count." },
    { t: 'p', text: "Audra Kessler was beside her with a tea she had brought from home." },
    { t: 'p', text: "The first call had come at seven, from a Zeta officer. By eleven it had come from three more. Each of them told it as if he were the first." },
    { t: 'if', cond: "f['incident.tier'] === 'A'", then: [
      { t: 'p', text: "It had arrived in these words. Reid Halloran’s girlfriend walked into Zeta at one in the morning, went up the main stairs, and called a Lambda Nu pledge off the main stairs with one hand." }
    ], else: [
      { t: 'p', text: "It had arrived in these words. Reid Halloran’s girlfriend walked into Zeta at one in the morning, went up the main stairs, and called a Lambda Nu pledge off the chapter president with one hand." }
    ] },
    { t: 'p', text: "“It reads *well,*” Audra said. “It reads like a president’s girlfriend keeping a house out of the paper.”" },
    { t: 'p', text: "“It reads like a hand on a boy. I don’t write down how a thing reads. I write down what was seen.”" },
    { t: 'p', text: "“And it isn’t even the right *which.*”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "Bitsy laid the folder open on the rail. Inside was a typed sheet, one row to each girl who meant to come through in January. She ran a nail down the left margin and stopped." },
    { t: 'p', text: "*Whitlock, C. Legacy (M. Aldrich ’84).*" },
    { t: 'p', text: "Then the columns. The last was headed *Seen,* and it was white all the way down the page, for every girl but two." },
    { t: 'p', text: "“I’d have liked that one empty,” she said. “I’d have liked it more than anybody on this balcony. I had it to January.”" },
    { t: 'p', text: "She uncapped a pen. She wrote small and without hurry, like a bookkeeper, and the line just fit the box." },
    { t: 'p', text: "*11/14. Zeta Chi, main stairs. Approx. 1:20 a.m. Physical contact, male, Lambda Nu pledge (Kincaid). Left premises with same, her vehicle. Source: Z.C. officers (3).*" },
    { t: 'p', text: "She let it dry. She did not blow on it." },
    { t: 'p', text: "“I don’t do favors,” she said, to the paper. “I do precedent.”" },
    { t: 'set', fx: { flag: { seenEntry: '11/14' } } },
    { t: 'p', text: "Audra drank some of her tea." },
    { t: 'p', text: "Ten feet down the rail there was a water table. Whitney Blanton was at it, filling a paper cup that she was not going to drink. She had heard every word. Her own row had nothing in that column. She had known for eleven weeks that Caroline’s had nothing in it either, and she had known what it cost a girl a day to keep it so." },
    { t: 'p', text: "She set the cup down full. She took the legal pad out of her tote and turned to a clean line." },
    { t: 'p', text: "*Seen: 1.*" },
    { t: 'p', text: "She thought for some time. A song ended below and another began, and it might have been the same song. Then, under it, she wrote one letter." },
    { t: 'p', text: "*K.*" },
    { t: 'p', text: "She capped the pen and put the pad away. She did nothing else. By her own arithmetic it was still a year too early to do anything else." },
    { t: 'p', text: "Down on the floor the subject of the entry was working an orange-slice table. She was in yesterday’s pearls. She was on her feet, and she was perfect, and she was handing a paper plate to somebody’s little brother. Her left cuff was folded back twice." }
  ],
  next: 'hour_twenty'
});
