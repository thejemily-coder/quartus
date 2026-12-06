// S3E04 fb_official — "In a relationship". Group F (Opus). fb2009 only: walls, "is in a relationship with", "likes this", a confirm request.
// e4m10_status (P, in the KELSEY (SCOREBOARD) thread; both drafts noSend): fbOfficialK ◆ (NEVER fbOfficial, which is Dani's S1 flag), statusBy ('wes'|'kelsey').
// e4m11_wall: slyWall ('liked'|'left'). Action-style: the engine has no Facebook draft UI (phone drafts open an SMS-style thread).
// kFriendedC ◆ (Kelsey friended Caroline Tuesday; she accepted in about a day). Wes and Caroline are NOT Facebook friends, and are not now.
// The order of the likes is the scene: Hannah first, inside a minute, no text (not a Monday); Nora; Teo; Sully; Bree; Lindsay; Maggie; Connor; the pledge class.
// Dani does not like, comment or appear. Ellen is not on Facebook. No photo of the two of them. The like count is a number, not a list.
// Reid's post is lower case: "you sly dog." Wes writes nothing under it on either road (CHEATING RULE: he does not build on the cover reading).
PART('fb_official', {
  title: "In a Relationship",
  location: "Briscoe Quad · 4N-12",
  time: 'Sun Jan 31, 2010 · 10:40 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Isaiah was in bed with the reading lamp clipped to the headboard and a chapter of something about adolescent cognition propped on his chest. Wes had given him Teddy’s ruling at nine: that you could not lose a game you were not in. Isaiah had considered it, and said, “Tell him he’s right, and tell him I said it hurt anyway,” and gone back to the adolescents." },
    { t: 'p', text: "At twenty to eleven the phone moved on the desk." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "ok its sunday. bree says if its not on the internet its just a rumor", time: 'Sun 10:39 PM' },
      { from: 'kelsey', text: "im not saying anything. im just SAYING", time: 'Sun 10:40 PM' }
    ] },
    { t: 'choice', id: 'e4m10_status', style: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', time: '10:40 PM', prompt: "*She is not saying anything. She is just saying.*", options: [
      { tag: 'Do it', text: "Change it himself.", noSend: true,
        fx: { flag: { fbOfficialK: true, statusBy: 'wes' }, log: "Facebook official." },
        blocks: [
          { t: 'p', text: "He did not answer the text. He opened the blue app instead, and found his own profile, and the line under his name that had said nothing at all since December, and touched it. *Relationship Status.* There was a list. He chose *In a Relationship,* and a box came up and asked with whom, and he typed a K, and her face came up in a yellow scarf before he had the E." },
          { t: 'p', text: "It said a request would be sent. It asked if he was sure. He was sure. He pressed the button and put the phone down on the desk face up." },
          { t: 'p', text: "It lit before his hand was off it." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "ELEVEN SECONDS. i counted. i was sitting on it like an EGG", time: 'Sun 10:41 PM' }
          ] }
        ] },
      { tag: 'Wait', text: "Wait for hers.", noSend: true,
        fx: { flag: { fbOfficialK: true, statusBy: 'kelsey' }, log: "Facebook official." },
        blocks: [
          { t: 'p', text: "He did not answer. He knew her well enough by now to know that a girl who was not saying anything had already done it, and was only waiting for the internet to catch up." },
          { t: 'p', text: "It caught up at 10:41. A red flag on the blue app: *Kelsey Arnett has listed you as in a relationship with her. Confirm?* Under it, before he had read it twice, the phone buzzed again." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
            { from: 'kelsey', text: "CONFIRM IT COWARD", time: 'Sun 10:41 PM' }
          ] },
          { t: 'p', text: "He confirmed it. Isaiah, without looking up from the adolescents, said, “That a yes?” and Wes said it was, and Isaiah turned a page." }
        ] }
    ] },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'news', from: 'wes', text: "is in a relationship with **Kelsey Arnett**.", time: 'Today at 10:41pm' }
    ] },
    { t: 'p', text: "There it was, in the gray type everyone’s news came in, between a boy from his high school who had been to a Pacers game and somebody’s cousin’s dog. *Wes Kincaid is in a relationship with Kelsey Arnett.* Next to her name was her picture, small. A girl in a yellow scarf was laughing at whoever had the camera. He had never asked who had the camera. He thought it was probably Bree, and that Bree had said something unrepeatable." },
    { t: 'set', fx: { flag: { kFriendedC: true } } },
    { t: 'p', text: "The first one came inside a minute. The little red number on the app went to one, and he knew before he opened it, because there was only one person he knew who was always awake at that hour with nothing in her hands." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'news', from: 'Hannah Reyes', text: "likes your relationship status.", time: 'Today at 10:42pm' }
    ] },
    { t: 'p', text: "No text came after it. He looked at the phone for a while, in case, and none did. It was Sunday, and she had said Mondays, and she was a person who kept to a thing once she had said it out loud. The like was the whole message. It was first, and it was quick, and it said exactly as much as she meant it to: that she had seen, and was not sorry, and was not going to be anywhere near it. He thought it was the kindest thing anyone would do that night, and that nobody else would know it had been done." },
    { t: 'p', text: "Then the rest came, in the order people were awake." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'news', from: 'Nora Kincaid', text: "commented on your relationship status: “ok.”", time: 'Today at 10:44pm' },
      { kind: 'news', from: 'Mateo Villarreal', text: "likes your relationship status.", time: 'Today at 10:46pm' },
      { kind: 'news', from: 'Brendan Sullivan', text: "commented on your relationship status: “sixteen days. i counted for you”", time: 'Today at 10:47pm' },
      { kind: 'news', from: 'Bree Novak', text: "commented on your relationship status: “TREATY AMENDED”", time: 'Today at 10:49pm' },
      { kind: 'news', from: 'Lindsay Arnett', text: "commented on your relationship status: “he’s cute. i checked.”", time: 'Today at 10:52pm' },
      { kind: 'news', from: 'Maggie Kincaid', text: "commented on your relationship status: “!!! call me”", time: 'Today at 10:58pm' },
      { kind: 'news', from: 'Connor Kincaid', text: "likes your relationship status.", time: 'Today at 11:03pm' }
    ] },
    { t: 'p', text: "Nora’s was two letters and a period, and he knew it was the second okay she had given him tonight and that it was hers, not Teddy’s, and not their mother’s. Sully had counted from the fifteenth. Teo had liked it without comment, which from Teo was a signed affidavit. Lindsay used periods. Maggie would expect the call by Wednesday and would ask what Kelsey’s mother did. Connor liked about two things a year on Facebook, and until tonight both had been Purdue." },
    { t: 'p', text: "After Connor they came in a crowd, a pledge class in sky blue, girls he had never met, one after another, some with exclamation marks, some only the thumb. He stopped opening them." },
    { t: 'p', text: "At ten past eleven there was a post on his wall. Not a comment. A post of its own, under the line, where anybody who came looking would read it first." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'post', from: 'Reid Halloran', to: 'wes', text: "you sly dog.", time: 'Today at 11:09pm' }
    ] },
    { t: 'choice', id: 'e4m11_wall', style: 'action', prompt: "*Three words, lower case, on his wall, where everyone can read them.*", options: [
      { tag: 'Easy', text: "Like Reid’s post.",
        fx: { flag: { slyWall: 'liked' } },
        blocks: [
          { t: 'p', text: "He pressed *Like.* Under the three words the gray line said *You like this.* Reid would see it in the morning and be pleased, and would take it as a handshake, which was what it was." }
        ] },
      { tag: 'Leave', text: "Leave it.",
        fx: { flag: { slyWall: 'left' } },
        blocks: [
          { t: 'p', text: "He left it. Reid would not notice; Reid did not count likes, Reid assumed them. The three words sat on the wall with nothing under them." }
        ] }
    ] },
    { t: 'p', text: "He did not write anything under it. It was a friendly thing to write, and it was about a picture he had not drawn." },
    { t: 'card', kind: 'time', text: "12:04 AM" },
    { t: 'p', text: "By midnight he was not looking at his own wall. He was looking at hers. It was the same sentence turned round, *Kelsey Arnett is in a relationship with Wes Kincaid,* and under it the comments ran longer than his, most of them in capitals, and her mother had posted a row of hearts that had come out on the screen as question marks." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'news', from: 'Kelsey Arnett', text: "is in a relationship with **Wes Kincaid**.", time: 'Yesterday at 10:41pm' },
      { kind: 'news', from: 'Caroline Whitlock', text: "and 52 others like this.", time: 'Today at 12:04am' }
    ] },
    { t: 'p', text: "He and Caroline Whitlock were not friends on Facebook, and were not now. He read the line again anyway. Then the phone buzzed in his hand." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'KELSEY (SCOREBOARD)', items: [
      { from: 'kelsey', text: "CAROLINE LIKED IT. your study girl. i friended her tuesday, she took like a day. she's so formal i love her", time: 'Mon 12:05 AM' }
    ] },
    { t: 'p', text: "He put the phone face up on the desk. Isaiah was asleep under the lamp, with the adolescents open on his chest. Wes turned the lamp to the wall, and took his coat off the hook, and the phone with it, and went down to the stairs." }
  ],
  next: 'cut_lobby'
});
