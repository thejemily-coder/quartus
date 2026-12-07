// S3E07 snow_morning — TIER-1 (Kelsey), heat 0. The snow day begins. Canon save: bday19 'print' (his own cut copy of the Feb 3
// advertisement is on the corkboard in 4N-12), ruthForearms 'asked'.
// Call #35 in ONE retrospective sentence, no direct speech; calls.count +1 (-> 35). Sully: "three." e7m11_number (phone, hannah;
// numFeb15 '1988'|'3'|'19'; never six; the reply is tonight's, in monday_number). Teddy by text (no age, nothing but macaroni).
// Ruth Ann: ONE sentence, no contractions: "It is a pickle."
// THE CORKBOARD: written light, generous and unshadowed (guardrail 11): no aside, no beat held on her face, no "she would remember".
// The advertisement verbatim. Wes explains it truthfully, in two sentences. She finds it the nerdiest thing she has ever seen and
// is delighted. kelsey.ledger +1 hidden (clamp; E7 stop 8); corkSeen. The real 1984 inch stays in the Morrow, unshown.
// The snow is "a record for the date, up in Indianapolis", no figure; the university is "open"; nobody says classes were cancelled.
// "bud" not used.
PART('snow_morning', {
  title: "The Source Regrets Nothing",
  location: "Teter Quad · Tenth Street · Briscoe 4N-12",
  time: 'Mon Feb 15, 2010 · 7:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The window was white to the sill. It had come down all night, fine and straight, and the banner over the glass had a blue light behind it that was not quite daylight. In the next room somebody’s clock radio said it was a record for the date, up in Indianapolis. It said the university was open. Nobody on the second floor of Teter had moved toward a class." },
    { t: 'p', text: "The desk had rung at twenty past twelve from a car with snow coming down on it, seven minutes, the national’s presidents from 1947 on, and nobody on the call had mentioned a flower." },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "Five-fifteen had come and gone in his jeans, on the floor. He had reached down for it in the dark." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'SULLY', items: [
      { from: 'sully', text: "three.", time: 'Mon 5:15 AM' },
      { from: 'wes', text: "three.", time: 'Mon 5:15 AM' }
    ] },
    { t: 'p', text: "He had sent it back before he was awake. It was Monday, and there was one more to send." },
    { t: 'choice', id: 'e7m11_number', style: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', time: 'Mon 7:44 AM', prompt: "*Monday. One number.*", options: [
      { tag: 'A year', text: "“1988”", sms: "1988",
        fx: { flag: { numFeb15: '1988' } } },
      { tag: 'A price', text: "“3”", sms: "3",
        fx: { flag: { numFeb15: '3' } } },
      { tag: 'A count', text: "“19”", sms: "19",
        fx: { flag: { numFeb15: '19' } } }
    ] },
    { t: 'p', text: "Nothing came back. It was early, and it was Monday; something would." },
    { t: 'p', text: "The phone went again in his hand." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'teddy', items: [
      { from: 'teddy', text: "nora says you made macaroni at a restaurant that isnt one. is that allowed. also nora says theres a trophy. is that true", time: 'Mon 7:46 AM' },
      { from: 'wes', text: "yes. and yes.", time: 'Mon 7:47 AM' }
    ] },
    { t: 'p', text: "“Arnett is awake,” Kelsey said, into the mattress. She lifted her head and looked at the window for some time. “Arnett has seen it. Arnett is not going to ed psych. Nobody is. Look at it, it’s up to the *bikes.*”" },
    { t: 'card', kind: 'time', text: "9:20 AM" },
    { t: 'p', text: "Tenth Street had not been plowed. A bus had been down it, once, and they walked in its ruts, single file and then not, toward Briscoe. He needed his gloves, and the fourth floor had sent word that it had trays." },
    { t: 'p', text: "Ruth Ann was coming the other way, from Read, in a long dark coat. She had a book under her arm in a bread bag, with the end twisted shut against the wet. She saw them, and stopped in the rut, and they stopped." },
    { t: 'p', text: "She looked at Wes as she looked at a page when she had found the place in it." },
    { t: 'p', text: "“It is a pickle,” she said, gravely." },
    { t: 'p', text: "She said nothing else. She stepped up out of the rut to go round them, and walked on with the bread bag." },
    { t: 'p', text: "Kelsey had to hold on to a parking meter, with both arms, bent double, and made no sound at all for about ten seconds. Then she made a great deal." },
    { t: 'p', text: "“She *saw the menu!*” she said, when she could. “Ruth Ann saw the menu! She did a *bit!* Oh my gosh, I got one out of her. It took a pickle. It’s on {{f.valPlan === 'lounge' ? 'Lincoln' : 'Teo'}}’s wall, and she’s *tagged!*” She let go of the parking meter." },
    { t: 'card', kind: 'time', text: "9:45 AM" },
    { t: 'p', text: "Isaiah was out. Through the wall Lincoln was stacking something, and counting as he stacked." },
    { t: 'p', text: "The gloves were not in the coat he had thought. Wes got down on the floor and started on the bottom of the closet. Kelsey stood in the middle of the room in her boots, dripping, and read his corkboard. She read everything." },
    { t: 'p', text: "There was a Colts schedule on it, with the last line filled in by hand, and she looked away from that. There was a slip out of the floor ledger: *Donor: Arnett, P. Condition on receipt: excellent.* She tapped that one. There was a pledge-labor list from Lambda Nu, with a name on it that had lost its first letter. And there was a square of newsprint, cut very straight, pinned at all four corners." },
    { t: 'p', text: "*CORRECTION: A birthday reported as Feb. 3 is accurate. The source regrets nothing. See also Feb. 3, 1984, p. 2.*" },
    { t: 'p', text: "“What’s this?”" },
    { t: 'p', text: "He looked up from the closet floor. “It was Caroline’s birthday. I ran a correction in the paper.”" },
    { t: 'p', text: "“You— in the *newspaper?* Like you *paid?*”" },
    { t: 'p', text: "“It’s cheap. It’s by the word.”" },
    { t: 'p', text: "She read it again, with her lips moving." },
    { t: 'p', text: "“‘The source regrets nothing.’ Oh my gosh. That’s the nerdiest thing I’ve ever seen in my life.” She turned round to him with her whole face lit. “Did she die? I’d have died.”" },
    { t: 'p', text: "“She filed it.”" },
    { t: 'p', text: "“*Filed* it. Oh my gosh.” She shook her head, delighted, and turned back, and straightened one of the pins with her thumb. “What’s 1984?”" },
    { t: 'p', text: "“A real one. From the old paper. It’s the same date.”" },
    { t: 'p', text: "“Huh.”" },
    { t: 'p', text: "She got down on her knees instead and looked under his bed, and came up with dust on her sleeve and the other glove." },
    { t: 'p', text: "“Hand,” she said. He gave her his hand. She put the glove on it for him, a finger at a time, and pulled it snug at the wrist, over the watch." },
    { t: 'if', cond: "(s['kelsey.ledger'] || 0) < 8", then: [
      { t: 'set', fx: { stat: { 'kelsey.ledger': 1 } } }
    ] },
    { t: 'set', fx: { flag: { corkSeen: true } } },
    { t: 'p', text: "Lincoln stood in the door. He had on a ski hat with a pompon, and he carried eleven dining-hall trays against his chest, and a clipboard on top of the trays." },
    { t: 'p', text: "“The floor is assembled,” he said. “There is a canoe. I did not ask.”" },
    { t: 'set', fx: { log: "Mon Feb 15. Snow to the sill. She read the corkboard." } }
  ],
  next: 'stadium_hill'
});
