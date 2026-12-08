// S4E02 cold_open — "Rules of the Vehicle (cont.)" — (ensemble; POV Wes). Group E (Opus). Sat Mar 13, 4:00 – 10:50 AM (EST, then CST).
// The Lambda Nu lot -> SR 46 -> I-65 south through Indiana, Kentucky, Tennessee -> the Alabama line. Heat 0. Kelsey by text only.
// USER STAGING: the brothers' MINIVAN (Teo's mother's silver Sienna: Teo, Rhett, Sully, Wes). The bible's shoulder/DJ cold open is VOID.
// Seating FIXED (no drive-seat choice): Teo drives leg 1 (his mother's rule: the son drives first), Rhett shotgun "for the broadcast",
// Wes middle bench with the duffel (Vol. 1. in its side pocket, one clause), Sully the way back. Sully takes leg 2 at a Shell north of
// Nashville. Sully: "Twenty-nine." with a Coke. Rhett reads Kelsey's Friday comment aloud in her voice (s4e1FbStatus 'sully').
// s4e2m2_aux: Sully's queue / Rhett's FIRE playlist [canon] / the CD in the player (Selena, Teo's mother's). Rule 3: the driver picks;
// Teo, keeping the peace, hands the pick to the middle bench and announces it as his. ALL ROADS: Rhett sings "Party in the U.S.A."
// south of Columbus, Indiana, at five (alabama's line holds on every road). Title only; no lyrics.
// The first field report (Louisville, gas station, 5:40 AM EST), into a straw, verbatim per sheet. Teo takes the card down and writes
// RULE 6 in Sharpie on the back: "6. NOTHING SAID IN THE VEHICLE IS SAID OUTSIDE THE VEHICLE." "It's so it's *fun.* It's so it's ours."
// All four initial (teo.bond +1, fixed, clamp 25). s4e2m1_signoff: "No comment." [canon] / "Correction: the correspondent is asleep." /
// thumbs up. Kelsey's 6:31 text from the Civic (Teter). The time-zone sign "in Kentucky, in the dark" (no county, no town); Sully's
// Razr: "We got an hour." Teo: "We didn't *get* it. It's *lent.*" Nashville at dawn: two restful paragraphs, nothing with a name.
// Second report (southern Tennessee rest area, ~9 AM CST), verbatim per sheet. End: Alabama; Rhett's welcome; Bree's MapQuest photo.
// Wes grins and takes the bit every time (s4e1DeskName 'grin'). No Caroline on the page except as the bit. Flags s4e2M1, s4e2M2.
// Deviation: the sheet's "a stop near Elizabethtown" is unnamed on the page (Elizabethtown sits north of the time line, on Eastern).
// Deviation: the Alabama line card reads 9:47 AM, not 10:50 (a southern-Tennessee stop at ~9 leaves ~2h to north of Birmingham at
// 11:05). Teo's mother calls at the Nashville Shell ("Fruit?"), seeding alabama's bananas. Kelsey's 6:31 text: she is present by phone.
PART('cold_open', {
  title: "Rules of the Vehicle (cont.)",
  location: "The Phi Lambda Nu lot, Jordan Avenue → I-65 south",
  time: 'Sat Mar 13, 2010 · 4:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At four in the morning the Lambda Nu lot was the coldest place in Indiana, and the only light in it was the dome light of a silver Sienna parked across two spaces at the back, with all four of its doors open like a bird trying to dry its wings." },
    { t: 'p', text: "The laminated card hung from the rearview on its loop of red yarn, beside the rosary, turning in the draft. Teo stood at the sliding door in a fleece zipped to the chin, with his clipboard, checking names off a list that had four names on it." },
    { t: 'p', text: "“Strand.”" },
    { t: 'p', text: "“*Present,*” said Rhett, from the passenger seat, in sunglasses." },
    { t: 'p', text: "“Sullivan.”" },
    { t: 'p', text: "Sully was leaning on the back bumper in shorts and the Sox hat on backwards, his breath going up white, a can of Coke in his hand at four in the morning, which was his whole personality now and suited him. He lifted the Coke an inch." },
    { t: 'p', text: "“Twenty-nine,” he said, to the lot." },
    { t: 'p', text: "“Twenty-nine,” said Teo, and checked him off, and wrote the number in the margin, because Teo logged everything. “Kincaid. Villarreal.” He checked them both. He looked at the list with the deep satisfaction of a man whose list has come out even." },
    { t: 'p', text: "Rhett had his Razr open, the screen lighting his face blue under the sunglasses. He held up one finger for silence and read aloud from Facebook in an exact and devastating impression of Kelsey Arnett, every third word underlined." },
    { t: 'p', text: "“*We’re leaving at six-thirty like CIVILIZED people! See you on the BEACH, bud.*” He lowered the sunglasses and looked at Wes over them. “Kincaid. Your girlfriend has *contempt* for us.”" },
    { t: 'p', text: "“She’s asleep.”" },
    { t: 'p', text: "“She’s asleep *civilly.*”" },
    { t: 'p', text: "Teo went round shutting doors in an order he had decided on, and the dome light went out with the last one, and in the dark Wes heard him say quietly to the steering wheel, “Okay, Mom,” and turn the key." },
    { t: 'p', text: "The seating had been settled on Friday, by law. Teo drove the first leg, because it was his mother’s van and the son drove first. Rhett rode up front “for the broadcast.” Sully had the way back, with the cooler of tamales for a pillow. Wes had the middle bench and the duffel, *Vol. 1.* zipped into its side pocket." },
    { t: 'p', text: "Then there was the music. Rule three said ***THE DRIVER PICKS THE MUSIC.*** Rhett had his iPod plugged into an FM transmitter. Sully held a different iPod up over the seat from the way back, like a hand at an auction. In the player, from East Chicago, there was still a CD that had been there since before Teo was allowed to touch the van." },
    { t: 'p', text: "Teo looked at Rhett. He looked at Sully in the mirror. He was from the Region, and in the Region you did not pick between two brothers at four in the morning on an empty stomach." },
    { t: 'p', text: "“Kincaid. You’re the middle bench. You’re the middle. Pick, and I’ll say I picked it.”" },
    { t: 'choice', id: 's4e2m2_aux', style: 'action', prompt: "*Rule three. The driver picks. The driver has delegated.*", options: [
      { tag: 'Sully', text: "Sully’s queue.",
        fx: { flag: { s4e2M2: 'sully' }, log: "Sat Mar 13. Picked Sully's playlist for the first leg." },
        blocks: [
          { t: 'p', text: "Sully said “*Thank* you,” from the dark like a man acquitted. He had described his playlist as *a journey.* It began with “Sweet Home Chicago” and went through Springsteen, the Pogues and two different songs about trains, and Rhett called it a hostage situation; and then, at a quarter to five, south of Columbus, the shuffle turned up “Party in the U.S.A.,” which nobody could explain, least of all Sully, and Rhett sat bolt upright like a dog hearing its name." }
        ] },
      { tag: 'Rhett', text: "Rhett’s FIRE playlist.",
        fx: { flag: { s4e2M2: 'rhett' }, log: "Sat Mar 13. Picked Rhett's playlist for the first leg, to keep the peace." },
        blocks: [
          { t: 'p', text: "“The driver,” Teo announced, “has picked Rhett’s,” and Sully said “*Traitor*” to the ceiling, and Rhett pressed play with one finger like a man launching a missile. The playlist was called FIRE. It was, in fairness, on fire. At a quarter to five, south of Columbus, with the town falling away behind them and nothing ahead but the dark and the white dashes, it played “Party in the U.S.A.,” and Rhett had clearly been waiting for it since Bloomington." }
        ] },
      { tag: 'The CD', text: "Whatever’s in the player.",
        fx: { flag: { s4e2M2: 'cd' }, log: "Sat Mar 13. Left the CD in the player: Teo's mother's Selena." },
        blocks: [
          { t: 'p', text: "Teo pressed the button with something like reverence. It was Selena, *Amor Prohibido,* and Teo knew every word and mouthed all of them in the green light of the dash, as if his mother were in the car. It was the most peaceful twenty minutes of the drive. Rhett bore it until a quarter to five. Then, south of Columbus, in retaliation, with no instruments at all, he began “Party in the U.S.A.” on his own." }
        ] }
    ] },
    { t: 'p', text: "He sang all of it. He sang the parts where she talks. He sang it with his eyes shut and one hand flat on the dashboard, in defiance of rule two, at five in the morning on Interstate 65, and it was an act of war, and by the second chorus Sully was singing too, wrong, and Wes was laughing so hard against the window that the glass fogged." },
    { t: 'card', kind: 'location', text: "Louisville, Kentucky · 5:40 AM" },
    { t: 'p', text: "The first stop was a gas station on the south side of Louisville with a flickering sign. Teo pumped, because he was the driver and the son. Sully went in for a Coke. Rhett went in for nothing and came out with a straw." },
    { t: 'p', text: "He did not put it in a drink. He stood by the front bumper under the canopy lights, in the flamingo shirt with a hoodie over it, and held the straw to his mouth like a microphone, and faced an invisible camera somewhere over the air pump." },
    { t: 'p', text: "“This is Rhett Strand,” he said, “reporting live from the Commonwealth of Kentucky. The correspondent is *awake.*” A pause, grave. “The correspondent has not been contacted by the *Desk.*”" },
    { t: 'p', text: "Sully, coming out with the Coke, laughed a laugh that went up into the canopy and set off a dog somewhere. Wes, leaning in the open slider, grinned. He could not help it, and he did not try; he took it, and Rhett saw it and pointed the straw at it like a lawyer presenting evidence." },
    { t: 'p', text: "Teo hung up the nozzle. He stood very still by the pump with the face of a man in a moral struggle, appalled and delighted in exactly equal parts. Then something in him resolved, and he reached into the van and took the laminated card down off the mirror, and turned it over to the blank back, and laid it flat on the hood, and took a Sharpie out of his fleece and uncapped it with his teeth, and wrote, in square capitals, the tip squeaking on the plastic:" },
    { t: 'p', text: "***6. NOTHING SAID IN THE VEHICLE IS SAID OUTSIDE THE VEHICLE.***" },
    { t: 'p', text: "“Sharpie,” Rhett said, reverent. “Not dry-erase.”" },
    { t: 'p', text: "“Dry-erase is for exemptions. Sharpie is for law.” Teo held it up under the canopy lights. “It’s so it’s *fun.* It’s so it’s ours. Do the bit all the way to Florida. But it lives in the van. Everybody initials.”" },
    { t: 'p', text: "They initialed it on the hood. Rhett, with a star. Sully, large, *B.S.,* and then he looked at it and said “Oh, *no,*” and Rhett had to sit down on the curb. Teo, small and exact, *M.V.* Then Teo held the Sharpie out to Wes and waited, and Wes wrote *W.K.* under the others, and Teo hung the card back on the mirror with the new side out, where it turned on its yarn and showed them rule six, and then the rosary, and then rule six." },
    { t: 'if', cond: "(s['teo.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'teo.bond': 1 } } } ] },
    { t: 'p', text: "Rhett got up off the curb and held the straw out across the hood at chin height, a professional asking a public figure for a statement." },
    { t: 'choice', id: 's4e2m1_signoff', style: 'dialogue', prompt: "*The correspondent is invited to comment.*", options: [
      { tag: 'Deadpan', text: "“No comment.”",
        fx: { flag: { s4e2M1: 'nocomment' }, log: "Sat Mar 13. Louisville. Rhett held a straw out for comment. No comment." },
        blocks: [
          { t: 'p', text: "He leaned to the straw. “No comment.”" },
          { t: 'p', text: "Rhett turned back to the air pump. “The correspondent has *declined to comment.* Which, folks, is itself a comment.”" }
        ] },
      { tag: 'Joke', text: "“Correction: the correspondent is asleep.”",
        fx: { flag: { s4e2M1: 'asleep' }, log: "Sat Mar 13. Louisville. Told Rhett's straw the correspondent was asleep." },
        blocks: [
          { t: 'p', text: "He shut his eyes and said into the straw, flat, “Correction. The correspondent is asleep.”" },
          { t: 'p', text: "“A *correction,*” Rhett breathed. “He’s issuing *corrections* now. Teo, you hear the *language* he’s using?” Teo tapped rule six once with one finger, with dignity." }
        ] },
      { tag: 'Thumbs up', text: "Give the straw a thumbs up.",
        fx: { flag: { s4e2M1: 'thumbs' }, log: "Sat Mar 13. Louisville. Gave Rhett's straw a thumbs up." },
        blocks: [
          { t: 'p', text: "He gave the straw a thumbs up, solemnly, like a man at the end of a press conference he had won." },
          { t: 'p', text: "“A thumbs up,” Rhett reported. “From the correspondent. In Kentucky. At five-forty in the morning.” He lowered the straw. “*Chilling.*”" }
        ] }
    ] },
    { t: 'p', text: "They pulled out at 5:52. Teo wrote it down. The van smelled of gasoline and tamales, and Wes put his head against the window, and somewhere south of the city his phone buzzed against his leg." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "LEAVING!!! 6:31 like CIVILIZED people. bree has a highlighter. shayna has a blender. i have a LAMP. see u on the beach bud", time: 'Sat 6:31 AM' }
    ] },
    { t: 'p', text: "He laughed out loud, alone, on the middle bench. Rhett said “*Is that the Desk?*” without turning round, and Wes said “It’s the Girlfriend,” and Rhett said “*Capital G,*” and went back to sleep with his mouth open. Wes typed *captain. drive careful. rhett has been singing since columbus.* and sent it, and put the phone face down on his knee." },
    { t: 'p', text: "Somewhere after that there was a sign. It went by on the right-hand shoulder, small and white and gone, in Kentucky, in the dark, in the last of it, and only Teo saw it, and he said nothing until the next stop, a truck stop with a gift shop full of Kentucky, where Sully came back from the bathroom holding his Razr up over his head like a lantern." },
    { t: 'p', text: "“We got an hour,” Sully said. The little screen said 5:58. “It was six fifty-eight. Now it’s five fifty-eight. We got an *hour.*”" },
    { t: 'p', text: "Teo, filling in the log on the hood, did not look up. “We didn’t *get* it,” he said. “It’s *lent.*”" },
    { t: 'card', kind: 'location', text: "North of Nashville · Central Time" },
    { t: 'p', text: "Sully took the wheel at a Shell north of Nashville, adjusting the seat and the mirrors with the care of a man who had been told by Teo’s mother, in writing, that he was the one who could be trusted. Teo, before he gave up the keys, took a call from her by the air pump with his free hand on top of his head, “*Sí, Mamá. Sí. Nadie, te lo juro,*” and then, in English, in real distress, looking at the van: “*Fruit?*” Then he was asleep in the way back before the on-ramp. Rhett stayed up front, because the broadcast did not stop for a change of anchor, and slept upright in his sunglasses so that it was impossible to prove." },
    { t: 'p', text: "The sun had come up somewhere behind them in Kentucky without anybody watching, and it did not make anything of it. Tennessee came up gray, and then gray-green, and then green, a long low country of fields and fences and cows standing in the mist with their heads all pointed the same way, and the road went down through cuts in the rock where water stood in sheets on the stone and caught the light. Sully drove at ten and two, under the limit, and the tires made the one long sound they make on an interstate in the morning." },
    { t: 'p', text: "Wes sat with his feet on the duffel and watched it come. He did not think about anything with a name. He thought about the color of the fields, and how far the light went, and that it would be warm by noon, the first warm day in five months, and that the girls were somewhere behind them on the same long road with a lamp, and that he was nineteen and in a van with his brothers going south. That was all. It was enough. He did not notice that it was enough." },
    { t: 'card', kind: 'time', text: "9:04 AM" },
    { t: 'p', text: "The second report was filed from a rest area in southern Tennessee, under a picnic shelter, with a biscuit. Rhett had been awake four minutes. He had a new straw. Where he got the straws was a mystery the van never solved." },
    { t: 'p', text: "“This is Rhett Strand. The correspondent has eaten a gas station biscuit.” He gestured with his own biscuit at Wes, who was eating a gas station biscuit. “The Desk has not been heard from. Sources close to the correspondent describe him as—”" },
    { t: 'p', text: "“Fine,” said Sully, from the picnic table, with his face turned up to the sun." },
    { t: 'p', text: "“*Fine,*” said Rhett. “We’ll be monitoring the situation.”" },
    { t: 'p', text: "Wes grinned at his biscuit and took it. It was easy to take. It was the van’s, and the van loved it." },
    { t: 'card', kind: 'location', text: "The Alabama line · 9:47 AM" },
    { t: 'p', text: "The sign went by big and blue and cheerful, with the sun full on the windshield, and Rhett took off the sunglasses for the first time since Bloomington, out of respect, and turned to face the back of the van." },
    { t: 'p', text: "“Welcome to *Alabama,*” he said. “Gas in Birmingham. As per the *Civic’s* printed *map.*”" },
    { t: 'p', text: "Every phone in the van buzzed at once." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Bree', items: [
      { from: 'bree', text: "[picture message]", time: 'Sat 9:48 AM' },
      { from: 'bree', text: "BIRMINGHAM. exit is HIGHLIGHTED. left side station NOT right side. pump 6. trust me", time: 'Sat 9:48 AM' }
    ] },
    { t: 'p', text: "It was the MapQuest printout, photographed on somebody’s knee in a moving Civic, a fat line of yellow highlighter running down the whole of Alabama, and in the margin, in purple pen, circled twice, *GAS.* Sully read it at the wheel and moved one lane right, obediently, as though Bree were sitting beside him." },
    { t: 'p', text: "Rhett held up the straw one last time. “The *Civic,*” he said, “has filed a report.”" }
  ],
  next: 'alabama'
});
