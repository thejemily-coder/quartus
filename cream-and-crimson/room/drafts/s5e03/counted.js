// S5E03 counted — "Counted" — TIER-1 (Hannah by text). USER BEAT (5): HANNAH'S 72-HOUR RULE. The Noblesville site, the crew truck.
// Wed Jun 9, 2010, 6:58 AM, about ten hours after the outside stair. m11 s5e03m11_told: three wordings, all plain, all NEW
// (never E2's *speedway. tell you monday.*; never "to the face", which is Caroline's). No number for Tuesday; no emoji.
// Her reply 7:31, lowercase, three beats: receipt (*logged.*), his week as a rotation with worse staffing than hers, then
// *drive safe. monday after.* She asks nothing. In person is owed Mon Jun 14 (E4).
// Phone into the glove box. Walt: pulling wire, not staring at it. Last line hands off to the cold open (the phone rings fifty minutes early).
// Flags: s5HannahToldPiper2, s5e3Told.
PART('counted', {
  title: "Counted",
  location: "Noblesville · the clinic site, the crew truck",
  time: 'Wed Jun 9, 2010 · 6:58 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At two minutes to seven he was sitting sideways in the cab of the crew truck with the door open and his boots on the running board, and the slab in front of him was still in shade. He had been down an outside stair in Speedway ten hours ago. The rule allowed him seventy-two. He did not see what the other sixty-two were for." },
    { t: 'p', text: "He had the thread open on his knee. The last thing in it was hers, about a shoulder. He wrote the new one the way she wrote: no capitals and nothing on it. It had a place and a day in it and not a name. She did not want the name. She wanted not to have to guess." },
    { t: 'choice', id: 's5e03m11_told', style: 'phone', app: 'sms', thread: 'hannah', time: 'Wed 6:58 AM', prompt: "*Plain, and before she had to ask.*", options: [
      { tag: 'In order', text: "speedway. last night. telling you monday, in order.", sms: "speedway. last night. telling you monday, in order.", time: 'Wed 6:58 AM',
        fx: { flag: { s5HannahToldPiper2: true, s5e3Told: 'order' }, log: "Wed Jun 9. Texted Hannah inside ten hours: Speedway, last night; Monday I tell her in order." } },
      { tag: 'Out loud', text: "tuesday was speedway. monday i say it out loud.", sms: "tuesday was speedway. monday i say it out loud.", time: 'Wed 6:58 AM',
        fx: { flag: { s5HannahToldPiper2: true, s5e3Told: 'aloud' }, log: "Wed Jun 9. Texted Hannah inside ten hours: Tuesday was Speedway; Monday I say it out loud." } },
      { tag: 'The rule', text: "rule: speedway, last night. monday in person.", sms: "rule: speedway, last night. monday in person.", time: 'Wed 6:58 AM',
        fx: { flag: { s5HannahToldPiper2: true, s5e3Told: 'rule' }, log: "Wed Jun 9. Texted Hannah inside ten hours, by the rule: Speedway, last night; Monday in person." } }
    ] },
    { t: 'p', text: "It went. He tied wire for half an hour with the phone in his shirt pocket, and at 7:31 it buzzed against the napkin." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "logged. you're running a rotation with worse staffing than mine. drive safe. monday after.", time: 'Wed 7:31 AM' }
    ] },
    { t: 'p', text: "She had not asked one thing. She had put it in the chart, and looked at his week, and told him to mind the road. He read it once and found he was smiling at a slab. That was the text. The rest of the rule was the saying of it, to her, on the fourteenth, before she went in for the night, and he would do that part standing up." },
    { t: 'p', text: "Walt went by with a spool on his shoulder and did not slow down. “We’re pulling wire today,” he said. “We’re not staring at it.”" },
    { t: 'p', text: "He walked the phone back to the truck and shut it in the glove box, where it could not buzz against anything. It was quiet in there all day. He had a Thursday to get to and four hundred feet of wire between him and it, and he pulled the wire. Tonight the phone was going to ring fifty minutes early." }
  ],
  next: 'union_league'
});
