// S6E10 thursday_coffee — "Thursday Coffee" — TIER-1 · KELSEY CUTAWAY #4 (sc 8; Group D; target ~1,200). Modeled on cutaway #3 (S6E02 pass_the_bread).
// THU Oct 28, 2010, 4:15 - 5:00 PM. The coffee cart inside the Education building (no place fixed in the ledger; the sheet's default). Kelsey POV.
// Wes absent, never texted, never told. Kelsey never says his name ("he"); Dani does not name him.
// DECISIONS: KELSEY CUTAWAY #4; THE WRONG RUMOR ON THE ROW. Concern for PIPER, not the feud. Kelsey hurt and precise; never a scold, a fool,
//   jealous or vindicated. "I didn't say he had a girlfriend. I said I was standing in for one." (her April phrase, used by her).
// What Kelsey has: Wed dinner, her house said she was right, warmly; post 1 (#ADTRASH, Wed night) on the house computer. Piper by her Facebook
//   status (Oct 18) via the house. She says Piper's name herself.
// Dani says only what she knows (the Oct 1 warning; the 23rd; that Caroline is not his girlfriend); NOT Nicole, NOT the Saab, nothing physical.
//   Her E9 desk line ("trying not to hurt her... isn't the same thing") said as her own, "and I told him so."
// Small payoff of the S6E02 thread ("Call me after." / "After."): Kelsey never called after; Dani: Thursdays are after.
// Effects: s6KelseyFour. No stat (kelsey.* frozen).
PART('thursday_coffee', {
  title: "Thursday Coffee",
  location: "Bloomington · the Education building",
  time: 'Thu Oct 28, 2010 · 4:15 PM',
  pov: 'kelsey',
  heat: 0,
  blocks: [
    { t: 'card', kind: 'time', text: "CUTAWAY · 4:15 PM · the Education building" },
    { t: 'p', text: "The glitter was gone. It had lasted, as promised, until about the middle of October, and then the second grade had moved on to pumpkins, and now Kelsey Arnett had pumpkin in the cuff of her cardigan instead, a little orange string of it that she had not found yet." },
    { t: 'p', text: "Mrs. Dowd had brought in a pumpkin the size of a tire on Monday and let twenty-two seven-year-olds guess how many seeds were in it. Today they had opened it. Jaxon had put both arms in to the elbow, and Kelsey had counted by tens on wax paper, and the answer was four hundred and eighty-one. Kelsey had said “Thank you!” to Mrs. Dowd at the end, and then to the pumpkin, by accident, and the class had thought it was the funniest thing an adult had ever done." },
    { t: 'p', text: "She had a two-top by the window at the coffee cart, a hot chocolate she was letting cool, and a cookie the size of a saucer that she had not cut yet. Out the window were the front steps. She had not chosen the table for them. It was where the light was." },
    { t: 'p', text: "Dani came in at nineteen past with the wind behind her and her hair across her face, in the desk lead polo under a jacket that did not close. She sat down, put her prepaid Razr on the table face down, and pointed at it." },
    { t: 'p', text: "“That stays there. Every text’s a dime and I’m at a dollar ten for the month and it’s the twenty-eighth.” She took the lid off her coffee and blew across it. “Okay. You *called* me. Last night. You never call. You text me *thursday?* with a question mark like I’m gonna forget. So.”" },
    { t: 'p', text: "Kelsey cut the cookie in half with a plastic knife, carefully, the way you cut something when you want to have your hands busy." },
    { t: 'p', text: "“My house had a nice dinner last night,” she said. “Chicken. And at dinner, three different girls came and found me, separately, and told me I was right.” She put one half of the cookie on a napkin and pushed it across. “They meant it nicely. They said it to my face, like a present. One of them hugged me. *You were right, Kels, you were right the whole time.*”" },
    { t: 'p', text: "Dani did not say anything. She took the cookie." },
    { t: 'p', text: "“And then after dinner somebody had a thing up on the computer in the study. On Facebook. Some Zeta. And it has a hashtag on it, which on Facebook doesn’t even do anything.” Kelsey turned her cup a quarter turn on the table. “The word calls my house trash. I live there. It’s my house they mean. I’m not answering it, and I’m not thanking anybody either.”" },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“I thank *doors*, Dani.”" },
    { t: 'p', text: "“I know you do. I’ve seen it.” Dani drank some coffee. “So what’s bugging you. The trash or the right.”" },
    { t: 'p', text: "Kelsey thought about it, because Dani had asked it straight, and she did not want to give a crooked answer back." },
    { t: 'p', text: "“The right,” she said. “I was right in April about one thing. One. And they’re using a different thing to say so. A wrong thing. Some girl in Collins and a coffee. I don’t even know what the coffee is.” She heard her own voice go up and brought it down. “I don’t want to be right like that. I didn’t say he had a girlfriend. I said I was standing in for one.”" },
    { t: 'p', text: "“But that’s not why I called you,” Kelsey said." },
    { t: 'p', text: "“I figured.”" },
    { t: 'if', cond: "f.s6PushBack === 'comment'", then: [
      { t: 'p', text: "“He has a girlfriend. An actual one. The Sig Theta who does the radio show. It was on Facebook a week ago Monday, it went around my whole house in about an hour, I heard about it on the stairs.” She looked down at the hot chocolate. “And now the whole row is fighting about whether he cheated on Caroline Whitlock, one side going *yes, see,* and one side going *no, never, how dare you,* and nobody on either side has said that girl’s name. Except him, once, in a comment everybody read right past. She’s not even in it.” She looked up. “Her name’s Piper. I’ll say it.”" }
    ], else: [
      { t: 'p', text: "“He has a girlfriend. An actual one. The Sig Theta who does the radio show. It was on Facebook a week ago Monday, it went around my whole house in about an hour, I heard about it on the stairs.” She looked down at the hot chocolate. “And now the whole row is fighting about whether he cheated on Caroline Whitlock, one side going *yes, see,* and one side going *no, never, how dare you,* and not one person on either side has said that girl’s name. Not one. She’s not even in it.” She looked up. “Her name’s Piper. I’ll say it.”" }
    ] },
    { t: 'p', text: "Dani set her cup down." },
    { t: 'p', text: "“I’ve been that girl,” Kelsey said. “I was her, and I didn’t know it. I was standing in the middle of the thing everybody else could see, and I was the last one to see it. And then I said it out loud, on those steps right out there, with people stopping on the walk.” Her voice was steady. She had practiced being steady about April and she was good at it now. “Does she know what she’s standing in? That’s all. That’s my whole question.”" },
    { t: 'p', text: "Dani looked at her for a while. It was not the desk look. It was a slower one." },
    { t: 'p', text: "“He told her,” Dani said. “Up front. Before anything. October first. That he’s in love with somebody he can’t be with.” She turned her cup by the lid. “He come to my desk and told me he told her. Her face, I don’t know. His, I seen. He meant it.”" },
    { t: 'p', text: "Kelsey did not say anything for a moment. She did not ask who. Nobody had needed to tell her that in April, either." },
    { t: 'p', text: "“He told her,” she said." },
    { t: 'p', text: "She looked out at the steps. She looked back." },
    { t: 'p', text: "“That’s more than I got,” she said. “I’m glad for her. I mean that, and I’d like it noted that I mean it.”" },
    { t: 'p', text: "“Noted,” said Dani. “I’m the desk. I note.”" },
    { t: 'p', text: "Kelsey laughed, the goose one, short, and broke a piece off her half of the cookie and did not eat it." },
    { t: 'p', text: "“I ain’t saying it makes it good,” Dani said. “He’s trying not to hurt her, which ain’t the same as not hurting her. And I told him so. To his face, across my desk. He agreed with me, which I hate.” She picked up the cookie again. “And the Collins thing, I don’t know who the Collins girl is. Nobody I know knows. I know Caroline ain’t his girlfriend. That much I know.”" },
    { t: 'p', text: "She did not say how she knew it, and Kelsey did not ask. It was the kind of thing Dani knew from behind a desk, and Kelsey had long ago stopped asking Dani how she knew things." },
    { t: 'p', text: "“If anybody asks me,” Kelsey said, “I’m in a second-grade room on the west side this semester and we’re doing bats next week. That’s my statement. We have a bat that hangs from the ceiling. Mrs. Dowd made it out of a garbage bag.” She wiped her fingers on the napkin. “I’m not getting back in it, Dani. I’m not. I just didn’t want her to be nobody’s business.”" },
    { t: 'p', text: "Dani considered the bat, and then the rest of it." },
    { t: 'p', text: "“She’s somebody’s,” she said. “She’s mine, a little. I only seen her the once, on a porch, from across a lawn. She didn’t back up. I like her.”" },
    { t: 'p', text: "“Okay.” Kelsey let her shoulders down an inch. “Good. Okay.”" },
    { t: 'p', text: "“You never called me after,” Dani said. “In September. I said call me after, and you said after, and you never did.”" },
    { t: 'p', text: "“I know. I’m sorry. I was doing apples.”" },
    { t: 'p', text: "“It’s fine.” Dani pushed the last of her half of the cookie into her mouth and talked around it. “This is after. Thursdays are after. That’s what they’re for.”" },
    { t: 'p', text: "At five o’clock they got up together. Kelsey threw both cups away and said “Thank you!” to the girl at the cart, and to the door, which opened for her into the wind, and found the orange string of pumpkin in her cuff on the steps outside, and pulled it out, and let the wind have it." },
    { t: 'set', fx: { flag: { s6KelseyFour: true } } }
  ],
  next: 'standing'
});
