// S5E05 sunday_catcher — TIER-1 (the call) — cap 1,000. Sun Jul 11, 2010. Clarksville 8 AM CDT; the road; call #119 at 11:50 PM EDT, Carmel.
// "Sunday, Catcher." said in person, on a Sunday, for the first time (s5TackSundays). Piper's call at a gas stop past Bowling Green
//   (s5PiperCalls 3; she hangs up first; nothing ran: the series was dark Jul 11; Toronto is Jul 18). Lincoln on time at 9:00 PM EDT
//   (s5LincolnSundays; installment six due Aug 1). #119 (calls.count +1 -> 119), drafted in group A's phone register.
// TIME FIX (reported): the World Cup final kicked off 2:30 PM EDT = 1:30 PM CDT on Jul 11 (the goal came about 3:55 PM CDT), so the
//   neighbour's television is placed on the porch at 3:20 PM CDT, not at breakfast. He leaves at 5:00 PM CDT (6:00 EDT): gas north of
//   Bowling Green ~6:25 CDT; Lincoln at 9:00 EDT south of Louisville; home 11:42 PM EDT, eight minutes before the call.
// m3 s5e05m3_report (kaylee | sonic | truck) -> s5e5Report. NO option tells her what Tack said. She asks; he says "Something true."; she waits;
//   "Then keep it until it is ripe" (an unknowing rhyme with Tack's "Fact's ripe."; Wes does not quote Tack). He nearly asks her something and
//   asks about the pie tin instead. Rule four: no Reid. Her "Wes": 0. Sign-off per ledger C13: "Good night, Kincaid." / "Night."
// NEVER: the truth's content reaching her; "Fact's ripe." quoted; "Not yet."; a number of days to the visit.
// Flags: s5e5Report, s5TackSundays, s5PiperCalls 3, s5LincolnSundays.
PART('sunday_catcher', {
  title: "Something True",
  location: "Clarksville · the road north · the Kincaids’ driveway",
  time: 'Sun Jul 11, 2010 · 8:00 AM CDT',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "Breakfast was on the porch: eggs out of the pan and the coffee. Tack had been up since five. He had folded his blanket off the kitchen floor into a block. Then they drove out past the post to look at a field with a yellow dozer parked in it, because it was Sunday and that was what he had to show. Wes was not told its name." },
    { t: 'card', kind: 'time', text: "3:20 PM CDT" },
    { t: 'p', text: "They sat out the heat of the day on the porch with the door open behind them. A neighbor’s television was going behind a screen two porches down: a soccer match from the other side of the world, with one long horn under it that never drew breath. Nobody on this porch was watching. Toward four a man down there shouted, once, in a language that was not English, and a woman laughed at him." },
    { t: 'p', text: "Tack did not turn his head. He had said what he had on Saturday, and he was not a man who checked on a thing after he had set it down. He talked about the pan. He said a pan wanted a year of bacon before you asked it to do an egg." },
    { t: 'p', text: "At five he walked him down to the Accord. He looked the car over once, and the boy in it." },
    { t: 'p', text: "“Sunday, Catcher.”" },
    { t: 'p', text: "He had said it on a telephone every week since May. It was Sunday. He seemed to hear that himself, and to decide it was no reason to change it. He knocked twice on the roof with one knuckle, and the car was dismissed." },
    { t: 'set', fx: { flag: { s5e5TackSundays: true } } },
    { t: 'p', text: "The phone rang at a gas pump north of Bowling Green, with the nozzle in his hand. It rang as a car going by." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "Doug · incoming call", time: 'Sun 6:25 PM' }
    ] },
    { t: 'p', text: "“Tower’s calling Lambda.”" },
    { t: 'p', text: "“Lambda’s here.”" },
    { t: 'p', text: "“Ninety seconds, and I’ve got nothing. The series is dark. Nobody ran. Your caller spent the weekend watching a man on Sixteenth Street paint a fence, and he ran a clean line, and I had it called by the second coat.” A glider creaked. “My dad’s in Toronto next. Streets. That’s the bulletin. I don’t know why I called it in.”" },
    { t: 'p', text: "“I picked up.”" },
    { t: 'p', text: "“You did. Huh. Okay. Tower’s clear.” She hung up first. The pump clicked off at eleven gallons." },
    { t: 'set', fx: { flag: { s5e5PiperCalls: 3 } } },
    { t: 'p', text: "Lincoln rang at nine, Eastern, to the minute, a few miles short of Louisville. He took four of them. He read the first three weeks of the fall syllabus aloud, moved one reading, and confirmed that installment six fell due on the first of August. “The first, on the first. I find that it pleases me. Drive with both hands.”" },
    { t: 'set', fx: { flag: { s5e5LincolnSundays: true } } },
    { t: 'card', kind: 'time', text: "11:50 PM EDT · the driveway" },
    { t: 'p', text: "He was home with eight minutes in hand and did not go in. He cut the engine and sat with the window down, and the Accord ticked under the hood like something counting." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Sun 11:50 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "“Kincaid. You are in a car, and it is not moving.”" },
    { t: 'p', text: "“How do you get that?”" },
    { t: 'p', text: "“It is ticking. A car ticks when it has stopped and has not been told it may rest.” Her voice was low; a house was asleep round her as well. “You have been six hundred miles since I had you last. What was Tennessee?”" },
    { t: 'choice', id: 's5e05m3_report', style: 'dialogue', prompt: "*What was Tennessee?*", options: [
      { tag: 'Kaylee', text: "“A four-year-old asked me if I was the dozer man.”",
        fx: { flag: { s5e5Report: 'kaylee' }, log: "Sun Jul 11, call #119. She asked what Tennessee was. I told her about Kaylee." },
        blocks: [
          { t: 'p', text: "“A four-year-old asked me if I was the dozer man,” he said. “I’m not. She took it pretty well. She says I can come back if I bring steel.”" },
          { t: 'p', text: "“You were examined by a child and given terms.” He could hear that she was pleased. “They are good terms. I should bring the steel.”" }
        ] },
      { tag: 'The Sonic', text: "“Tater tots, brought to a truck by a girl on roller skates.”",
        fx: { flag: { s5e5Report: 'sonic' }, log: "Sun Jul 11, call #119. She asked what Tennessee was. I told her about the Sonic." },
        blocks: [
          { t: 'p', text: "“Tater tots,” he said. “Brought to a truck by a girl on roller skates. You push a button and a voice comes out.”" },
          { t: 'p', text: "“On skates. To a truck.” She considered it. “That is not a restaurant. That is a floor show. I had been told Tennessee was a serious place.”" }
        ] },
      { tag: 'The truck', text: "“Fifty minutes in the back of a truck, not moving.”",
        fx: { flag: { s5e5Report: 'truck' }, log: "Sun Jul 11, call #119. She asked what Tennessee was. I told her about the fifty minutes in the truck." },
        blocks: [
          { t: 'p', text: "“Fifty minutes in the back of a pickup,” he said. “Not moving. His daughter fell asleep between us and nobody wanted to be the one.”" },
          { t: 'p', text: "“And nobody was.” There was a small pause. “Then that is what Tennessee was. I shall put it down as fifty minutes.”" }
        ] }
    ] },
    { t: 'p', text: "“And Mr. Tackett,” said Caroline. “He had a thing that would not go on a telephone. I assume it has now been said on a porch. What did he have to say?”" },
    { t: 'p', text: "“Something true.”" },
    { t: 'p', text: "She waited. She was better at it than anyone he knew; she could wait like a woman holding a door. He looked at the dark kitchen window and did not add to it." },
    { t: 'p', text: "“Then keep it until it is ripe,” she said." },
    { t: 'p', text: "It was nearer to Tack’s own word than she could have known, and it went through him like a foul tip. She did not press. She had asked once, and she left it at once." },
    { t: 'p', text: "That left the line open and quiet, and a place in it where a small one would have gone. He had the breath for it. He got as far as having his mouth open." },
    { t: 'p', text: "“My mom’s pie tin,” he said. “Out of the box. Did it survive Illinois?”" },
    { t: 'p', text: "“The tin was washed on Tuesday. It is on my windowsill, empty, doing very well. It will be returned by hand.” A page turned. “Go in, Kincaid. Your car has finished.”" },
    { t: 'p', text: "It had. He had not noticed it stop." },
    { t: 'p', text: "“Good night, Kincaid.”" },
    { t: 'p', text: "“Night.”" }
  ],
  next: 'one_fifty'
});
