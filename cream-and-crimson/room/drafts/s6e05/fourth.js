// S6E05 fourth — "Eighth Street" — TIER-1 ★ (Piper; THE WARNING). Group B. sc 15, target 1,700 on the canon path.
// Fri Oct 1, 2010, 11:12–11:25 PM. Eighth Street, her car under a streetlight (NO make on the page).
// REV-2 / S6E05-12: this is plainly her SECOND out-loud ask (the first was on the wheel at the Fair, Aug 14). No "fourth", no finger count.
// S6E05-7: NO deferral of any kind. THE WARNING here, every element in all three versions, "This is five." in all three, no names, and each ends
//   on "I don't want to hurt you too." Rule five verbatim from the S5E07 page: "If that changes for me, you hear it from me. First. Before it's anything."
// c12 s6e05c12_warning (plain | gentle | five) -> s6Warning; s6PiperAsk 'warned' on all.
// She knows WHO by sight (the porch); she does NOT know it is physical or current, and nothing here tells her. Neither says a name.
// NEVER: a day named for later; a name; "can't be with" explained; Piper crying, angry, or answering; Wes asking her for anything.
PART('fourth', {
  title: "Eighth Street",
  location: "Bloomington · Eighth Street",
  time: 'Fri Oct 1, 2010 · 11:12 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "It was two blocks. She walked them on the curb, heel to toe in the black Chucks, with her arms out a little and her keys in her fist, and she did not call it." },
    { t: 'p', text: "That was what he noticed first. Piper Stroud called everything. She had called a walk to a gas pump. She had called a line for lemon shake-ups. Tonight she went down Eighth Street in the red jacket with DOUG across the back, under the trees, past a porch where four people were still arguing about a movie, and there was no booth in it at all. There was only a girl on a curb, keeping her balance." },
    { t: 'p', text: "“I liked the rowing,” she said, after a block." },
    { t: 'p', text: "“The rowing was good.”" },
    { t: 'p', text: "“It was the only part where anybody lost by a length and just said so.” She stepped down off the curb for a driveway and back up. “Everybody else in that movie lost and hired a guy.”" },
    { t: 'p', text: "Her car was under the streetlight in the middle of the second block, by itself, with a parking ticket from some other month still folded under the wiper. “Decoy,” she said, when he looked at it. “Keeps the next one off.” She walked around to the driver’s side. She did not unlock it. She turned around and leaned back against the door with her hands behind her, and looked at him across the roof." },
    { t: 'if', cond: "f.s6HuhOkay === 'walk'", then: [
      { t: 'p', text: "He had told her on the porch that he would walk her to her car, and she had said she thought he would. Here was the car." }
    ] },
    { t: 'if', cond: "f.s6HuhOkay === 'what'", then: [
      { t: 'p', text: "On the porch he had asked her *okay what*, and she had told him to eat his plate. She had carried the rest of that answer two blocks." }
    ] },
    { t: 'if', cond: "f.s6HuhOkay === 'nothing'", then: [
      { t: 'p', text: "On the porch she had said two words to him and he had said none back, and she had nodded as though that were an answer. It had not been all of one." }
    ] },
    { t: 'p', text: "“So,” Piper said. “What’s this going to be in Bloomington, Lambda?”" },
    { t: 'p', text: "It was the same sentence, word for word. She said it in her own voice, at half speed, as she had said it the first time." },
    { t: 'p', text: "“That’s twice,” she said. “I don’t ask things twice. I asked you once in August with a Ferris wheel behind me, and you gave me a good answer. Rules come down 37. Nobody keeps anything up. I liked it. I’ve been living in it.” She tipped her head back against the roof of the car. “It was a good answer for August. It’s October. I looked. And you came over on a Wednesday to hold a roster, and I let you, so that’s on both of us. So I’m asking again. Out loud, on a street, like a person.”" },
    { t: 'p', text: "A car went by on Eighth with its windows down and somebody’s bass in it, and was gone." },
    { t: 'p', text: "He had had two months. He had had the whole ride down 37 in August, and five nights since, and a clock radio. And he had one rule, the only one of the five that was his. He had made it up on a Ferris wheel, looking at the wheel because she was looking at it. *If that changes for me, you hear it from me. First. Before it’s anything.* He had known since the wheel came around that it would come due. He had not known it would be a parking space. He had thought there would be a place to sit." },
    { t: 'p', text: "There was no place to sit, so he stayed standing." },
    { t: 'choice', id: 's6e05c12_warning', style: 'dialogue', prompt: "*“What’s this going to be in Bloomington, Lambda?”* Twice now. She is owed rule five.", options: [
      { tag: 'Plain', text: "“This is five.” Then all of it, straight down, looking at her.",
        fx: { flag: { s6Warning: 'plain', s6PiperAsk: 'warned' }, log: "Fri Oct 1, Eighth Street. Piper asked me again what this was going to be. I told her all of it, flat, standing at her car. No names." },
        blocks: [
          { t: 'p', text: "“This is five,” Wes said." },
          { t: 'p', text: "She knew at once what he meant. He watched her know it. Her face stopped being funny. It did not turn into anything else. It just stopped, like a radio between stations, and she took her head off the roof of the car and looked straight at him." },
          { t: 'p', text: "“I like you a lot,” he said. “I don’t just mean what we do. I like what we do a great deal. I mean you.” He kept his hands at his sides. “We can keep this how it is. We probably should. But you asked, so. If you want it to be something else, you need to know a thing first. I’m in love with somebody I can’t be with.”" },
          { t: 'p', text: "She did not move." },
          { t: 'p', text: "“That’s what ended the last two. Both of them. The first one saw it before I’d admitted it to myself. The second one I lied about. To me and to her. That one got a lot worse than the first.” He made himself keep looking at her. “So I’m putting it on the table before this is anything. Because I don’t want to hurt you too.”" }
        ] },
      { tag: 'Gentle', text: "Start with what he likes about her. Then: “This is five.”",
        fx: { flag: { s6Warning: 'gentle', s6PiperAsk: 'warned' }, log: "Fri Oct 1, Eighth Street. Piper asked me again what this was going to be. I told her what I like about her first, and then all of it. No names." },
        blocks: [
          { t: 'p', text: "“You call a game like you’re telling one person,” Wes said. “I’ve been the one person. On a clock radio. It works.”" },
          { t: 'p', text: "She opened her mouth to make something of that, and he kept going, and she shut it." },
          { t: 'p', text: "“I like your fire escape. I like that it’s got a combination. I like that you say *mark it* and then it’s marked, and I can’t get it unmarked.” He kept his hands at his sides. “I like you a lot. I don’t just mean what we do. I like what we do a great deal. I mean you.”" },
          { t: 'p', text: "“Lambda,” she said, slowly. “Where’s this going.”" },
          { t: 'p', text: "“This is five.”" },
          { t: 'p', text: "She knew at once what he meant. Her face stopped being funny. It did not turn into anything else. It just stopped, like a radio between stations." },
          { t: 'p', text: "“We can keep this how it is. We probably should. But you asked, so. If you want it to be something else, you need to know a thing first. I’m in love with somebody I can’t be with.” He made himself keep looking at her. “That’s what ended the last two. Both of them. The first one saw it before I’d admitted it to myself. The second one I lied about. To me and to her. That one got a lot worse than the first. So I’m putting it on the table before this is anything. Because of everything I just said. I don’t want to hurt you too.”" }
        ] },
      { tag: 'Her rule', text: "Say rule five back to her, word for word. Then: “This is five.”",
        fx: { flag: { s6Warning: 'five', s6PiperAsk: 'warned' }, log: "Fri Oct 1, Eighth Street. Piper asked me again what this was going to be. I said the rule I made in August back to her, and then all of it. No names." },
        blocks: [
          { t: 'p', text: "“‘If that changes for me,’” Wes said, “‘you hear it from me. First. Before it’s anything.’”" },
          { t: 'p', text: "He said it as he had said it on the wheel, every word in its place. She had counted it off on her thumb that night and told a fairground that Lambda had made a rule." },
          { t: 'p', text: "“This is five,” he said." },
          { t: 'p', text: "She knew at once what he meant. Her face stopped being funny. It did not turn into anything else. It just stopped, like a radio between stations, and she took her head off the roof of the car and looked straight at him." },
          { t: 'p', text: "“I like you a lot. I don’t just mean what we do. I like what we do a great deal. I mean you.” He kept his hands at his sides. “We can keep this how it is. We probably should. But you asked, and it’s before it’s anything, so this is the telling. If you want it to be something else, you need to know a thing first. I’m in love with somebody I can’t be with.”" },
          { t: 'p', text: "She did not move." },
          { t: 'p', text: "“That’s what ended the last two. Both of them. The first one saw it before I’d admitted it to myself. The second one I lied about. To me and to her. That one got a lot worse than the first. So it’s on the table. I don’t want to hurt you too.”" }
        ] }
    ] },
    { t: 'p', text: "Then it was said, and it was out on Eighth Street with them, and there was nothing to do with his hands. He had said it thirty or forty times since August: to a windshield on 37, to a ceiling, to a roof in Carmel with a nail gun in his hand. It had been longer every time. Out loud, standing up, it had taken less than a minute." },
    { t: 'p', text: "He did not say a name. He had not planned to, and he would not have if she had asked, and she did not ask. An hour ago she had stood on a porch with a chip in her hand and her eyes open. She did not say a name either. Whatever she had, she kept in her own pocket, with her keys." },
    { t: 'p', text: "She looked up at the streetlight instead. She looked at it for a long time, with her chin lifted and the light on the scar through her eyebrow. There were moths in it. She seemed to be counting them. He did not ask her for anything. He did not say *take your time*, or *you don’t have to answer*, or any of the other things a person says to get let off. He stood on the sidewalk and let her look at a light." },
    { t: 'p', text: "“Okay,” Piper said finally. Her voice came out level. “That’s a lot of information for a parking spot.”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "She brought her eyes down from the light and put them on him. She was not crying, and she was not angry. She looked like a girl in a truck in a parking lot with a wall of screens, deciding which one to put up." },
    { t: 'p', text: "“You practiced that,” she said." },
    { t: 'p', text: "“Since about August.”" },
    { t: 'p', text: "“It showed.” She nodded, once, the way she scored things. “Good practice.”" },
    { t: 'p', text: "He drew a breath." },
    { t: 'p', text: "“Don’t,” Piper said. “Don’t do the one where you ask if I’m okay. I saw the windup.”" },
    { t: 'p', text: "He let the breath go." },
    { t: 'p', text: "She did not answer the question. It had been her question, and she left it standing there on the street between them, like something she would come back for with a truck. She took her hands out from behind her and found the right key by feel. The locks went up, all four, with a clunk." },
    { t: 'p', text: "“Get in the car, Lambda.”" },
    { t: 'p', text: "He got in the car." }
  ],
  next: 'an_hour'
});
