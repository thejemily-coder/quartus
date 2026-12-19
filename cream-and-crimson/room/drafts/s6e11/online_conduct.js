// S6E11 online_conduct — "Online Conduct" (sc 11; Group C; target ~1,100). Wed Nov 3, 2010, 4:12 – 6:20 PM. Lambda Nu, the kitchen.
// DECISIONS S6E11-12, -12a: the Greek Life office email to all chapter presidents, VERBATIM (§17B); names nobody; disciplines nobody; blatantly
//   biased (only side two's tags quoted; #ADTRASH absent; "a brief incident"; the brothers "commended"). Narration never explains the bias or who called.
// Kitchen (new comic): Teo commended for a hug; Sully's knee and "leadership"; Dell's board reads 2; Lincoln's passive-voice diagram; Drew's thank-you
//   note; Naveen pleased. Rhett to Wes: borrowed shade; "Don't thank anybody. Don't let anybody thank you." W5-1, W5-2, W5-3 VERBATIM, read by Gabe; #RiggedRow.
// Fixed: s6GreekEmail, s6RiggedRow; wes.exposure +1 (<40); lambda.standing +1 (<30). Button: jacket and pencil; Teo: "undefeated in exhibitions."
// DEVIATION: the scene runs to 6:20 PM (not 5:20) so that Lexi's W5-3 (6:15 PM per §17A) can be read in it; Wes leaves for Assembly Hall after.
// NEVER: a name in the email; a sanction; a Lambda gloating in public or saying "liar"; Wes on Facebook; narration confirming who telephoned whom.
PART('online_conduct', {
  title: "Online Conduct",
  location: "Lambda Nu · the kitchen",
  time: 'Wed Nov 3, 2010 · 4:12 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The email came to Drew, because Drew was president, and Drew forwarded it to the house list without a word of his own above it, which was a word of its own. Rhett printed it, because Rhett printed things; a thing on paper could not be edited afterward by the people who sent it. He came into the kitchen with the page clipped to the cardboard back of his legal pad and read it out in his own voice, the courtroom one, with the voice on." },
    { t: 'p', text: "“*Subject,*” Rhett said. “*A reminder about online conduct.*”" },
    { t: 'p', text: "*To all chapter presidents, for distribution to your members:*" },
    { t: 'p', text: "*Over the past week a number of posts on social networking sites have repeated unfounded rumors about members of our community and have attached derogatory “hashtags” to the names of chapters. Posts of this kind, including those labeled #LambdaLies and #RhoHo, are inconsistent with the values our community shares. The chapters and members who have been targeted have this office’s full support.*" },
    { t: 'p', text: "*We are also aware of a brief incident on North Jordan Avenue on Monday afternoon. We understand that feelings were running high following an especially offensive post, and we commend the members who showed leadership in making sure that it ended without harm. No further action is contemplated.*" },
    { t: 'p', text: "*Please remember that what you post reflects on your letters. Chapters whose members continue to circulate rumors may be asked to meet with this office.*" },
    { t: 'p', text: "*Go Greek, and Go Hoosiers.*" },
    { t: 'p', text: "*The Greek Life Office*" },
    { t: 'set', fx: { flag: { s6GreekEmail: true } } },
    { t: 'p', text: "It was in Arial. Rhett held it up so that the kitchen could see it was in Arial, as though that were an exhibit." },
    { t: 'p', text: "Nobody said anything for a second. Then Teo turned around from the stove, which he did not do for much." },
    { t: 'p', text: "“They commended me,” Teo said. “In writing.” He pointed his spoon at the page. “For a hug.”" },
    { t: 'p', text: "Sully had his leg up on the next chair, as he had had it up on some chair or other since Monday. “I want to know if leadership comes with a knee,” he said. “Because I showed a lot of it. I showed leadership up a whole hill. Does the office have a knee? Can I get the office’s knee?”" },
    { t: 'p', text: "Out in the hall, Dell went to his board with the eraser and the red marker and changed nothing but the number. ***DAYS SINCE KINCAID LEFT THE HOUSE AT SPEED: 2***. He stood back from it. He did not say a word about the email. The board was the board." },
    { t: 'p', text: "Lincoln had taken a copy off the printer for himself before Rhett got to it. He had it flat on the table in front of him with a pencil, and he had drawn boxes around some of the verbs and arrows between others, so that the page looked like a play diagram. He turned it around." },
    { t: 'p', text: "“The passive voice is used four times,” Lincoln said. “*Have been targeted.* *Were running high.* *Is contemplated.* *May be asked.*” He touched each one with the pencil. “On one side of the street, things are done to people. On the other side of the street, people do things and are thanked. I would like it noted that it is very well constructed.”" },
    { t: 'p', text: "Drew read it again over Rhett’s shoulder and put down his coffee. “That’s not a ruling,” Drew said. “That’s a thank-you note.”" },
    { t: 'p', text: "Naveen, at the end of the counter, had read it twice on his own phone. He looked up, beaming. “So the university’s on our side,” he said." },
    { t: 'p', text: "Nobody corrected him. He was the only person in the room who was happy, and it seemed a shame to take it from him, and in any case he was right, which was the problem." },
    { t: 'p', text: "Rhett unclipped the page from the pad and folded it once. He came down the table to where Wes was sitting and stood there, and lowered his voice, which meant the courtroom was closed." },
    { t: 'p', text: "“This didn’t come out like this because of Lambda Nu,” Rhett said. “Nobody in that office knows this house’s name without looking it up. It came out like this because of who called that office Monday afternoon and Tuesday morning, and not one of them wears these letters.” He did not say who. He did not need to; the email had a list of the houses it liked, by omission. “We’re standing in somebody else’s shade again. It’s a nice shade. It’s not ours. Don’t thank anybody. Don’t let anybody thank you.”" },
    { t: 'if', cond: "(s['lambda.standing'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'lambda.standing': 1 } } } ] },
    { t: 'p', text: "Wes nodded. He had read it once over Rhett’s shoulder, and the word that had stayed with him was not *commend.* It was *unfounded.* An office full of grown people had looked at the story about him and a girl in Collins and called it unfounded in writing, and it was. Every word of the finding was correct. It was the most official thing anyone had ever said about him and Caroline Whitlock, and it was a clean bill of health for the wrong disease." },
    { t: 'if', cond: "(s['wes.exposure'] || 0) < 40", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] },
    { t: 'card', kind: 'time', text: "4:40 PM" },
    { t: 'p', text: "The other side of the street had it inside the half hour. It had gone to their presidents too. They had read it the way anybody would read a letter about a fight that thanked the winners." },
    { t: 'p', text: "Gabe read them from the laptop by the bread box. Wes had not touched a screen with that site on it since Monday at one, and he did not get up now. He sat at the table and was read to, like a man in a hospital bed." },
    { t: 'p', text: "“Ashlyn Pace,” Gabe said. “***read that email again. “unfounded rumors.” “showed leadership.” guess which houses got which words. #RiggedRow***”" },
    { t: 'p', text: "He paused. “There’s a new one. R-I-G-G-E-D Row. Capital R, capital R.”" },
    { t: 'set', fx: { flag: { s6RiggedRow: true } } },
    { t: 'p', text: "Twenty minutes later, Theta Mu. “Brett Kiefer. ***So we get a paragraph about hashtags and he gets commended. For being tackled. Cool system. #RiggedRow #LambdaLies***”" },
    { t: 'p', text: "“I didn’t tackle him,” Teo said to the stove. “Tackling’s a whole different thing. I’ve been tackled. There’s a ground involved.”" },
    { t: 'p', text: "On Tuesday the row had been slowing down; there had been an election to look at instead. The office had put a stop to that with three paragraphs in Arial. It was longer now than it had been on Monday, and it had a second grievance, and the second one was the kind that did not wear out: not that a man had walked up a street, but that the people in charge had seen it and liked it." },
    { t: 'card', kind: 'time', text: "6:15 PM" },
    { t: 'p', text: "Wes was at the back door with his jacket on when Gabe read the third. He stopped with his hand on the knob to hear it." },
    { t: 'p', text: "“Lexi Voorhees. ***Fun game: look up what house the Panhel president is in. Lol okay. #RiggedRow***”" },
    { t: 'p', text: "Nobody in the kitchen had to look it up. The Panhellenic president was a Kappa Rho senior. Everybody on the row had always known it, and now everybody on the row had been reminded, with a link." },
    { t: 'p', text: "He took a pencil out of the cup by the phone, the house pencil, chewed, and put it behind his ear. He had been told to bring one." },
    { t: 'p', text: "Teo did not turn around. “Tell her we’re undefeated in exhibitions,” he said." }
  ],
  next: 'practice_tape'
});
