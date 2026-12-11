// S4E12 survival — "Month of May" — North Jordan Avenue past Seventh: the Sigma Theta Rho lawn. Thu May 6, ~9:50 PM.
// Piper, sighting #3, mid-bad-idea: a hand-lettered sheet FINALS SURVIVAL; "Telephone" (title only); a mattress, the front stairs, a
// bicycle helmet that is not hers; the red DOUG jacket. She waves him in with her whole arm. She does NOT ask about the K-Rho girl or
// the other one; she asks whether he got her text and says Doug is a better correspondent than he is. m10 s4e12m10_piper (exam | three |
// watch): he declines; never "I'm talking to somebody" (no longer true; he will not say the other thing); not "Not tonight." (spent E10).
// She takes it as she took the roof: delighted, unoffended. Speedway from Saturday; the track all month; her father's garage passes;
// "I'm a caller. You'll see." (her own roof line, knowingly). She goes down the stairs on the mattress; he watches until she stands up.
// NEVER: a number exchanged (she has his; he has Doug); a kiss; him going in; her learning anything.
// Flags: piperThird, s4e12Piper. Stats: piper.spark +1 (8).
PART('survival', {
  title: "Month of May",
  location: "North Jordan Avenue · the Sig Theta lawn",
  time: 'Thu May 6, 2010 · 9:50 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He walked back to Briscoe up Jordan in the dark, because it was the last night he would walk back to Briscoe, and because Lincoln had texted him twice since nine, and Lincoln did not text twice about anything that was not going in the minutes." },
    { t: 'p', text: "Past Seventh the street got loud." },
    { t: 'p', text: "Sigma Theta Rho had hung a bedsheet from the second-floor windows, and on it somebody had painted FINALS SURVIVAL in red letters that had started out confident and run out of room, so that the last two letters went down the side of the sheet like a man going down a ladder. Every window was lit. “Telephone” was coming out of the front door at a volume that made the porch rail hum. There were people on the lawn and people on the porch roof." },
    { t: 'p', text: "At the top of the front stairs, which ran down from the porch to the lawn in eleven wide steps, four boys were holding a mattress." },
    { t: 'p', text: "It was a blue vinyl dorm mattress, and they were arguing about the angle. On it, sitting cross-legged at the front like a person at the bow of a canoe, in a red letter jacket with cream sleeves three sizes too big, with DOUG across the back in felt script and a white bicycle helmet on her head that had clearly been made for somebody with a much larger head, was Piper." },
    { t: 'p', text: "She saw him at the curb. She did not wave. She put her whole arm up and swung it round twice, like a man on a carrier deck bringing in a plane." },
    { t: 'p', text: "“*Lambda!*”" },
    { t: 'p', text: "Half the lawn turned to look at him. He stopped on the sidewalk, because there was no way not to." },
    { t: 'p', text: "“It’s a *survival* party,” Piper called down. “It says so. On the *sheet.* We’re surviving. Get up here, there’s room in the front, it’s *structural.*”" },
    { t: 'p', text: "“Whose helmet is that.”" },
    { t: 'p', text: "She rapped on it with her knuckles. It was so loose that it turned a quarter of the way round on her head, and she turned it back. “Unclear. It was on a bike. The bike didn’t need it. The bike’s *locked.*”" },
    { t: 'p', text: "She looked at Wes then, over the edge of the mattress, with her chin on her knee. She did not ask him about the girl in pearls or the girl with the braid. She asked him what she wanted to know." },
    { t: 'p', text: "“Did you get my text.”" },
    { t: 'p', text: "“I got it.”" },
    { t: 'p', text: "“I *know* you got it. You *answered* it. Once.” She held up one finger again, for him this time. “Doug is a much better correspondent than you are, Lambda. Doug writes back the *same day.* Doug uses *punctuation.* I’m just saying, if this were a competition, and it is, Doug is lapping you.”" },
    { t: 'p', text: "He laughed. It surprised him. It was the first one in two days that had come out on its own, without his having to go and get it, and he stood on the sidewalk on North Jordan and let it happen." },
    { t: 'p', text: "“So come *on,*” she said. “One run. You can sit in the back. You can manage the *risk.*”" },
    { t: 'choice', id: 's4e12m10_piper', style: 'dialogue', options: [
      { tag: 'The exam', text: "“I’ve got a final in the morning.”",
        fx: { flag: { piperThird: true, s4e12Piper: 'exam' }, log: "Thu May 6, North Jordan. Piper was about to ride a mattress down the Sig Theta stairs. I told her I had a final. She went anyway." },
        blocks: [
          { t: 'p', text: "“I’ve got a final in the morning,” he said. “Accounting.”" },
          { t: 'p', text: "“*Accounting.*” She said it the way other people said *leprosy.* “Okay. That’s a real reason. That’s the most boring reason anybody has ever given me, and I’m going to write it down.” She tapped the helmet. “Up here. Where it’s safe.”" }
        ] },
      { tag: 'Scratched', text: "“Scratch me.”",
        fx: { flag: { piperThird: true, s4e12Piper: 'three' }, log: "Thu May 6, North Jordan. Piper was about to ride a mattress down the Sig Theta stairs. I asked her to scratch me. She counted it." },
        blocks: [
          { t: 'p', text: "“Scratch me,” he said." },
          { t: 'p', text: "Her whole face lit up. She turned to the boys at the corners and put a fist to her mouth like a microphone." },
          { t: 'p', text: "“And he’s *scratched,* folks. He scratched *himself.* That’s *three.* That’s three races, three scratches. I’ve never *seen* a team like this. They don’t want to win. They want to be *thought about.*”" }
        ] },
      { tag: 'Watch', text: "“I’ll watch from here.”",
        fx: { flag: { piperThird: true, s4e12Piper: 'watch' }, log: "Thu May 6, North Jordan. Piper was about to ride a mattress down the Sig Theta stairs. I stayed on the sidewalk and watched." },
        blocks: [
          { t: 'p', text: "“I’ll watch from here,” he said. “Somebody should be at the bottom.”" },
          { t: 'p', text: "“A *spotter.*” She pointed at him with her whole hand. “See, that’s a job. That’s a *real* job. Everybody’s got to be something at the bottom of the stairs.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['piper.spark'] || 0) < 10", then: [ { t: 'set', fx: { stat: { 'piper.spark': 1 } } } ] },
    { t: 'p', text: "She took it the way she had taken the roof: as if he had handed her a present and it was exactly what she had wanted, though she had asked for something else." },
    { t: 'p', text: "“I go home Saturday,” she said. “Speedway. And it’s *May* at home, Lambda. What’s left of it. The track’s open every day, and my dad’s got garage passes, the real ones, the ones on a lanyard, and I’m going to be in Gasoline Alley every single afternoon smelling like race fuel and telling grown men what their cars sound like.” She grinned, with the chip in her tooth. “You’re going to get texts. You’re going to get *so* many texts. You don’t have to answer them. I know you won’t. Roof rules. Remember what I am?”" },
    { t: 'p', text: "“A caller,” Wes said." },
    { t: 'p', text: "She pulled the helmet strap tight under her chin, which helped it not at all." },
    { t: 'p', text: "“Caller. You’ll see.”" },
    { t: 'p', text: "Then she turned round on the mattress, and put both hands flat on the vinyl in front of her, and said, very calmly, in the booth voice, “*Gentlemen. Start your* — ” and the boys at the corners did not wait for the end of it." },
    { t: 'p', text: "The mattress went over the top step." },
    { t: 'p', text: "It went down the eleven steps of Sigma Theta Rho like a sled down a staircase, which is what it was, banging on every one, picking up speed it had not been designed for, with Piper on the front of it and her arms straight up over her head and the DOUG jacket flying open like a cape. The lawn screamed. At the bottom the mattress hit the walk and folded in half, and Piper came off the front of it in a long low arc and landed on the grass on her back and lay there, arms still up." },
    { t: 'p', text: "Nobody moved." },
    { t: 'p', text: "Wes had taken one step off the curb before he knew he had done it." },
    { t: 'p', text: "Then she sat up. The helmet had come round entirely and was sitting on her head backward, with the visor over the back of her neck. She stood up, a little crooked, and got her balance, and put both arms in the air again, and the whole lawn roared." },
    { t: 'p', text: "“*Track’s open!*”" },
    { t: 'p', text: "Wes stepped back up onto the curb. He had watched long enough to see her stand up, and that was what he had stayed for." },
    { t: 'p', text: "He did not go in. Nobody gave anybody a number; she had his, and he had *Doug*, between *Dad* and *Drew.* He put his hands back in his pockets and went on up Jordan toward Briscoe, with the song coming after him for a block and a half, and then not." }
  ],
  next: 'four_north'
});
