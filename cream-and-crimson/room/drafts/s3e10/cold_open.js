// S3E10 cold_open — "Bus" — Group C (Opus; tier-1 care). Mon Mar 1, 11:38 PM – Tue 12:25 AM. heat 0. No meter moves.
// Briscoe, the north stair, the landing between four and five. Wes in motion (socks, phone in hand) by habit; remembers on the
// third step. Facebook (fb2009): Kelsey's wall post from the Teter lounge computer at 9:51 PM, "love you, loser. 7-0." Likes Tori,
// Bree, Lindsay; Lindsay: "gross. (7-0 is correct.)" The score is NOT explained. e10m1_wall (wallReply appeal|score|like): appeal ->
// Kelsey's 9:58 "DENIED." already above his comment; score -> Lindsay "she's going to frame that."; like -> the count goes to four.
// The post stays up on every road (Dani reads it Tuesday). 11:52 the contraband text from an unsaved 317 (Tori's old phone; never
// saved), bible verbatim; e10m2_contraband (contrabandReply phone|sleep|both). 11:58 Isaiah, toothbrush: "You waiting on a bus?"
// "Habit." "Habit's a bus." Coming back he does not stop. 12:25 by the Hamilton. NO interior: placement only. No Caroline but the
// absence; no word of the count. Kelsey's lines in B's register.
PART('cold_open', {
  title: "Bus",
  location: "Briscoe Quad · the north stair, between four and five",
  time: 'Mon Mar 1, 2010 · 11:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "At eleven thirty-eight he was going down the fourth-floor hall in his socks with the phone in his hand." },
    { t: 'p', text: "He went the way he had gone most nights since before Christmas. Past the lounge, where somebody’s popcorn had been burned into the carpet in October and was now part of the building. Past the bathroom and the drinking fountain that ran warm. To the fire door at the north end, which you had to lean on with a shoulder, because the bar stuck. Through it, onto the landing, and down on the first step of the flight that went up toward five, the one with the penny, with his back to the cinderblock and his heels on the step below. The cinderblock was painted the color of a filing cabinet and was always cold, in every season, like the inside of a refrigerator nobody had opened." },
    { t: 'p', text: "He had the phone face up on his knee, with the brightness all the way down, before he remembered." },
    { t: 'p', text: "It was not going to ring. It was in no danger of ringing. It was in a wicker basket on Jordan Avenue, in a locked house, with twenty-five others, until Saturday." },
    { t: 'p', text: "Hers was. His was on his knee." },
    { t: 'p', text: "He stayed anyway. He was already sitting, and the stair was quiet, and 4N-12 was not. Isaiah had Northwestern on the laptop, their last game, at double speed with the sound on, so that the crowd came through the door in a high continuous hiss and the play-by-play man sounded like a chipmunk who had been let down by his defense. The stair had a hum of its own. It was the exit sign. It was always the exit sign." },
    { t: 'p', text: "He opened Facebook instead." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'post', from: 'kelsey', to: 'wes', text: "love you, loser. 7-0.", time: 'Today at 9:51pm', likes: ['tori', 'bree', 'lindsay'],
        comments: [ { from: 'lindsay', text: "gross. (7-0 is correct.)", time: 'Today at 9:55pm' } ] }
    ] },
    { t: 'p', text: "It was on her wall and on his, the way a wall post was in those days, her name and a little gray arrow and his. It had gone up at 9:51 from the computer in the Teter lounge, the one with the sticky space bar and the sign taped over the monitor that said PLEASE LOG OUT OF YOUR STUFF, because her phone was in a basket too: a different basket, on Third Street, with forty others. Tori had liked it. Bree had liked it. Lindsay had liked it, and then, so that nobody would think she had gone soft in her senior year, had said so." },
    { t: 'p', text: "He read the score twice. He did not need it explained. He had been there for all seven." },
    { t: 'choice', id: 'e10m1_wall', style: 'action', prompt: "*Her wall. Everybody’s, really. His move.*", options: [
      { tag: 'Appeal', text: "Comment: “love you too. appeal pending.”",
        fx: { flag: { wallReply: 'appeal' }, log: "Mon Mar 1. Kelsey put me on her wall. I filed an appeal." },
        blocks: [
          { t: 'p', text: "He typed it with his thumb, slowly, because the keyboard on the 3GS had opinions about the letter *p,* and hit the button, and the page thought about it, and reloaded." },
          { t: 'p', text: "There were three comments now. The app had only been showing him one. Lindsay’s, at 9:55. His own, at the bottom, at 11:44. And between them, where he had not looked, at 9:58, three minutes after her sister and an hour and forty-six minutes before him:" },
          { t: 'beat', text: "**Kelsey Arnett** DENIED." },
          { t: 'p', text: "She had ruled on it before he had filed it. She had known exactly what he would say, and from where, and roughly when, and had gone back to the lounge computer to be ready for him. He sat on the stair and laughed out loud once, at nothing, at the exit sign, and it went up the stairwell and came back down to him by itself." }
        ] },
      { tag: 'Scoreboard', text: "Comment: “scoreboard.”",
        fx: { flag: { wallReply: 'score' }, log: "Mon Mar 1. Kelsey put me on her wall. I said scoreboard." },
        blocks: [
          { t: 'p', text: "One word. He posted it and the page thought about it and came back, and his comment sat under Lindsay’s, small and lower-case and perfectly confident, as if it had won something." },
          { t: 'p', text: "Lindsay was evidently still up. Lindsay was evidently always up. Before he had put the phone back on his knee there was another one under his." },
          { t: 'beat', text: "**Lindsay Arnett** she’s going to frame that." },
          { t: 'p', text: "He believed her. He could see exactly where, too: over the loft, next to the paper heart, slightly crooked, with a pushpin through each corner." }
        ] },
      { tag: 'Like', text: "Like it.",
        fx: { flag: { wallReply: 'like' }, log: "Mon Mar 1. Kelsey put me on her wall. I liked it." },
        blocks: [
          { t: 'p', text: "He pressed the little blue thumb." },
          { t: 'p', text: "Nothing happened, which was the point of it. The count under the post went from three to four, and there was his name in the row with her sister’s and her Big’s and her roommate’s, in the same small blue type, last. He watched it sit there for a while. It looked fine there. It looked like it had been there all along." }
        ] }
    ] },
    { t: 'p', text: "The post stayed where it was, at the top of her wall and of his, for anybody who looked." },
    { t: 'card', kind: 'time', text: "11:52 PM" },
    { t: 'p', text: "The phone buzzed on his knee, which it was not supposed to do, and lit, and showed him a number he did not know. A 317. Indianapolis, or the ring around it." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: '(317) 555-0193', items: [
      { from: '(317) 555-0193', text: "contraband phone. i love you. tell no one. about the phone not the love", time: 'Mon 11:52 PM' },
      { from: '(317) 555-0193', text: "its toris old one. she smuggled it in a tampon box. i am a CRIMINAL", time: 'Mon 11:52 PM' }
    ] },
    { t: 'p', text: "He could hear it. That was the thing about her: you could hear the texts. He could hear the whisper she had typed the first one in, and then the second one, which was not a whisper at all. He pictured a bathroom on Third Street, a girl sitting on the closed lid in a T-shirt with the letters cracked from the dryer, the phone held low between her knees like something on fire, both feet up off the tile in case anybody looked under the door." },
    { t: 'choice', id: 'e10m2_contraband', style: 'phone', app: 'sms', owner: 'wes', thread: '(317) 555-0193', time: 'Mon 11:53 PM', prompt: "*A smuggled phone. A criminal.*", options: [
      { tag: 'Accomplice', text: "“tell no one. about the phone.”", sms: "tell no one. about the phone.",
        fx: { flag: { contrabandReply: 'phone' }, log: "Mon Mar 1. A contraband text from Kelsey. Told no one about the phone." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: '(317) 555-0193', items: [
            { from: '(317) 555-0193', text: "EXACTLY. ok im giving it back. scoreboard", time: 'Mon 11:53 PM' }
          ] }
        ] },
      { tag: 'Bedtime', text: "“go to sleep, contraband.”", sms: "go to sleep, contraband.",
        fx: { flag: { contrabandReply: 'sleep' }, log: "Mon Mar 1. A contraband text from Kelsey. Told her to go to sleep." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: '(317) 555-0193', items: [
            { from: '(317) 555-0193', text: "yes sir. (dont call me sir)", time: 'Mon 11:54 PM' }
          ] }
        ] },
      { tag: 'Both', text: "“love you. both parts.”", sms: "love you. both parts.",
        fx: { flag: { contrabandReply: 'both' }, log: "Mon Mar 1. A contraband text from Kelsey. Both parts." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: '(317) 555-0193', items: [
            { from: '(317) 555-0193', text: "both parts!!!!! ok bye forever (till friday)", time: 'Mon 11:54 PM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "Nothing else came. He imagined the phone going back into the tampon box, and the box going back under Tori’s sink, and the girl on the lid laughing into her own hand. He did not save the number. There was nothing to save it as." },
    { t: 'card', kind: 'time', text: "11:58 PM" },
    { t: 'p', text: "The fire door went below him, the long complaint of the bar, and Isaiah came out onto the landing in a T-shirt and shower shoes with a toothbrush in his mouth and his towel round his neck like a boxer between rounds. The bathroom on four had been out of hot water since Saturday; the one on five had not. He came up the steps, stepped round Wes without a word, went on to the half-landing above, and stopped there, and turned." },
    { t: 'p', text: "He looked down at Wes on the third step. He looked at the phone, and at the dark stairwell going up, and at the dark stairwell going down, and back at Wes." },
    { t: 'p', text: "“You waiting on a bus?”" },
    { t: 'p', text: "“Habit.”" },
    { t: 'p', text: "Isaiah considered this with the toothbrush in his mouth. He moved it to the other side of his mouth and considered it from there." },
    { t: 'p', text: "“Habit’s a bus,” he said, and went on up to the bathroom on five, flapping." },
    { t: 'p', text: "Coming back, five minutes later, smelling of mint, he stepped round Wes again on the way down, without slowing and without looking, and the fire door wheezed shut behind him, and the hall took him." },
    { t: 'card', kind: 'time', text: "12:25 AM" },
    { t: 'p', text: "He was still there. He knew it was twelve twenty-five because he looked at the Hamilton, his grandfather’s, the steel face green in the light of the exit sign." },
    { t: 'p', text: "Then he went in." },
    { t: 'set', fx: { log: "Mon Mar 1. The north stair, by habit. Isaiah asked about a bus." } }
  ],
  next: 'hannah_tree'
});
