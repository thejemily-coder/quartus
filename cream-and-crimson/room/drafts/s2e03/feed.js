PART('feed', {
  title: "She Was Good",
  location: "Briscoe Quad · 4N-12",
  time: 'Tue Dec 15, 2009 · 6:50 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Isaiah was at study table at Assembly Hall until nine. The room had the radiator in it, and the desk lamp, and a Tupperware with the lid on. Wes sat down in front of the phone, which had been face down on the accounting book since ten o’clock that morning, and turned it over at last." },
    { t: 'p', text: "Nineteen now. He went through them in the order they had come, oldest first, because that was how the thing was built, and because it was a way of not choosing." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
      { from: 'nora', text: "she was good.", time: 'Tue 7:02 AM' }
    ] },
    { t: 'p', text: "Nothing else. Lower case, a period, past tense. Seven in the morning, which was the bus, or the kitchen with the radio on and their mother at the stove with her back to the table." },
    { t: 'p', text: "Three days ago, in a parking lot on Seventeenth Street, his sister had looked at him over the roof of the Odyssey and said, *Don’t mess that up.* And he had said, *I’m not going to.* He had meant it. Then he had gone and not messed it up, all the way through Sunday, and it had not mattered at all." },
    { t: 'choice', id: 'e3m5_nora', style: 'phone', prompt: "*Three words from a sixteen-year-old who told him not to.*", options: [
      { tag: 'Tell her', text: "“She was. I didn’t mess it up. It ended anyway.”",
        fx: { flag: { noraReply: 'told' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'wes', text: "she was. i didn't mess it up. it ended anyway.", time: '6:52 PM' }
          ] },
          { t: 'p', text: "Study hall was over in Carmel; she would have the phone in her hand. A minute went by." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "huh.", time: '6:53 PM' },
            { from: 'nora', text: "ok. i believe you. that's worse.", time: '6:54 PM' }
          ] },
          { t: 'p', text: "It was. She was sixteen and she had found that out before he had, and she had told him so in seven words, and not one of them was careful." }
        ] },
      { tag: 'Correct the tense', text: "“She is.”",
        fx: { flag: { noraReply: 'is' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'wes', text: "she is.", time: '6:52 PM' }
          ] },
          { t: 'p', text: "He looked at the two words after they went. They were the only thing in the day so far that he was sure of." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "…yeah. sorry. is.", time: '6:54 PM' },
            { from: 'nora', text: "are you eating", time: '6:54 PM' }
          ] },
          { t: 'p', text: "He was not going to answer that one, and she knew he was not, and she had sent it anyway, because in their house that was what you sent." }
        ] },
      { tag: 'Later', text: "Don’t answer yet.",
        fx: { flag: { noraReply: 'later' } },
        blocks: [
          { t: 'p', text: "He did not have anything that was the right size. He left it." },
          { t: 'p', text: "Four minutes later, as if she could see the phone lying in his hand in Bloomington, it went again." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'nora', text: "you don't have to say anything. i'm leaving the board alone.", time: '6:56 PM' }
          ] },
          { t: 'p', text: "The whiteboard on the fridge in Carmel. Saturday’s line on it, in their mother’s marker: *19 — DANI.* Nobody in that kitchen was going to erase it. That was what she was telling him. It would be there when he came home, and he could do it himself, or not." }
        ] }
    ] },
    { t: 'p', text: "Next was Facebook. Kyle’s *NOOOOOOO* was still on top of his Wall, as read. Under it, in his inbox, his oldest sister." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'message', from: 'maggie', text: "Mom saw. She’s not going to call till you do. She said to tell you that she’s not going to call till you do. So that’s her calling. Dad tried you last night.", time: 'Today at 8:15am' }
    ] },
    { t: 'p', text: "Maggie wrote messages the way she wrote orders on a ward, with no greeting and nothing wasted. *So that’s her calling.* He could hear the exact voice. Their mother had dictated it standing up, in her coat, on the way out to first period, and Maggie had typed it in a hallway in Indianapolis between two patients, and not changed a word." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'dad', missed: true, items: [] },
    { t: 'p', text: "*Dad. Missed. Mon 7:40 PM.* At twenty to eight last night he had been on a cot in the bunker at the house, with a bottle on a crate. His father did not call to talk. His father had called anyway." },
    { t: 'p', text: "He did not call back. He put his thumb on the name and took it off again. Tomorrow. After the final. There would be time on the nineteenth to say a number of things at a table." },
    { t: 'p', text: "Third in his feed, still, was the album." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'photo', from: 'Rhett Strand', album: 'IO (MMIX)', text: "Sixty-two of them. You have to scroll.", time: 'Saturday at 10:14am',
        likes: ['teo', 'isaiah', 'sully', 'lincoln', 'nora', 'Gina Castellano', 'hannah', 'o8', 'o9', 'o10', 'o11', 'o12', 'o13', 'o14', 'o15', 'o16', 'o17', 'o18', 'o19', 'o20', 'o21', 'o22', 'o23', 'o24', 'o25', 'o26', 'o27', 'o28', 'o29', 'o30', 'o31', 'o32', 'o33', 'o34', 'o35', 'o36', 'o37', 'o38', 'o39', 'o40', 'o41', 'o42', 'o43'] }
    ] },
    { t: 'p', text: "Dani on the bar in the wreath of Kroger bay leaves, with her mouth open and one finger in the air, giving a house its review. Forty-three likes now. Two more than on Sunday. He read the names because he could not not read them. Teo. Isaiah. Sully. Lincoln Zhou. Nora Kincaid. Gina Castellano. Hannah Reyes." },
    { t: 'p', text: "Hannah’s was still there, from before. Hannah had sent nothing today. No text, nothing on his Wall, not a word under the album. He knew her. It was not an absence. It was a decision to leave him alone until he was home." },
    { t: 'p', text: "Then the number with the 847 at the front, which he had saved in October under a name, and which still came up as a number, because the phone would not let it be anything else." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
      { from: 'reid', text: "heard about you and desk girl. brutal, man. beers on me when we're back. anything you need", time: 'Tue 2:14 PM' },
      { from: 'reid', text: "and whatever that thing with G was, i'm out of it. not my circus", time: 'Tue 2:15 PM' }
    ] },
    { t: 'p', text: "He read them twice. There was nothing under them. Reid Halloran had heard a thing about a boy he barely knew, and had found the number, and said so, and then a minute later had thought of one more decent thing and sent that too, like a man who goes back up the walk to say *and drive safe.* He meant every word. That was the whole trouble with it." },
    { t: 'choice', id: 'e3m6_reid', style: 'phone', prompt: "*He means every word.*", options: [
      { tag: 'Take it', text: "“Thanks, man.”",
        fx: { flag: { reidText: 'thanks' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
            { from: 'wes', text: "thanks, man.", time: '7:01 PM' },
            { from: 'reid', text: "anytime. seriously", time: '7:02 PM' }
          ] },
          { t: 'p', text: "It came back inside a minute. Reid Halloran answered texts the way he held doors." }
        ] },
      { tag: 'Deflect', text: "“Appreciate it. I’m all right.”",
        fx: { flag: { reidText: 'fine' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: '(847) 555-0142', items: [
            { from: 'wes', text: "appreciate it. i'm all right.", time: '7:01 PM' },
            { from: 'reid', text: "you're not but ok. offer stands", time: '7:02 PM' }
          ] },
          { t: 'p', text: "He was right. He was cheerful about being right, and he did not push it, and that was worse than if he had." }
        ] },
      { tag: 'No reply', text: "Leave it.",
        fx: { flag: { reidText: 'none' } },
        blocks: [
          { t: 'p', text: "He left it. The thread sat there with its number at the top and the man’s kindness at the bottom, and nothing of his under it." }
        ] }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Colin Ambrose', items: [
      { from: 'colin', text: "Tack tells me nothing, which tells me something. The chapter room is quiet and has a couch. No questions will be put. — C.A.", time: 'Tue 3:30 PM' }
    ] },
    { t: 'p', text: "Colin had signed it, as if there were some other Colin Ambrose it could have been. *No questions will be put.* That was a president’s way of putting one." },
    { t: 'p', text: "Under that was Tack’s thread, which he had already read, at five to two this morning in a lobby, with his thumb. His own *1.* Under it, Tack’s *ok.* That was all of it. Nobody had asked anybody anything. It was the best conversation in the phone." },
    { t: 'p', text: "Last, at the bottom of the list, was CORRECTIONS DESK. No new item. The last thing in it was his own *Received.* from a week ago Tuesday, about a word in Old French." },
    { t: 'p', text: "He looked at it for a while. Nothing told him not to open it. He did not open it. Two words had been said to him at about four this morning, and he found that he did not want to put anything of his on top of them." },
    { t: 'p', text: "He put the phone down, face up this time." },
    { t: 'p', text: "On the desk, beside the lamp, the lanyard lay where he had dropped it at five in the morning, the Kelley strap coiled on itself. He picked it up. Over the desk there was a hook, a brass one from the Ace on Kirkwood, that he had put in the wall in August for his keys and his ID. The lanyard had lived on it until October. Then it had lived on a bedpost one floor up." },
    { t: 'p', text: "He hung it on the hook. It swung once and settled." },
    { t: 'p', text: "The red felt cap he folded in half, the way it had been folded in his pocket since Friday, and put in the top drawer, with the stamps and the extra charger, and shut the drawer." },
    { t: 'p', text: "The catcher he picked up off the Tupperware lid and held a minute. Two inches, in a crouch, the paint gone off its mask. *Forty-nine of ’em’s standing up. They only had the one position.* He set it down again on the desk by the lamp, on its own two feet, facing the room." },
    { t: 'p', text: "That one stayed out." }
  ],
  next: 'wells_seven'
});
