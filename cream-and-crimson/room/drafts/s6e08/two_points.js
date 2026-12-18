// S6E08 two_points — "Two Points" — sc 9 (Group D; target ~1,800).
// Sat Oct 16, 2010, noon – 5:45 PM. Memorial Stadium (the student section; the concourse); CUTAWAY: NICOLE (Collins, the floor lounge); Lambda Nu, the back porch.
// The game as verified (sheet §0.6, §13): Arkansas State 14-12 at the half; Indiana ahead late in the third; Chappell to Belcher, 65 yards, 7:46 left;
//   an Indiana fumble; Arkansas State scores with 0:47 left; 36-34; they hold on. NO network, NO attendance, NO play-by-play of the last 47 seconds.
// Sully: "Two forty-six." (said in the stadium, as held at the tailgate); Wes says it back. sully.bond +1 (< 35).
// Nora: *is tack real.* (family context only; nothing about Nov 5 or where she sleeps). m7 s6e08m7_tackreal (photo | hello) -> s6e8TackReal; nora.trust +1 (< 35).
// IDS THREAD: Caroline's parade sidebar. DEVIATION: the IDS does not print on Saturdays (unverified); the sidebar is read on the IDS site on his phone,
//   posted overnight, in a hot-dog line; Tack reads it over his arm: "She write that?" / "Yeah." / "Huh."
// CUTAWAY: NICOLE (exterior; she believes "Sure."; one clause keyed to s6SureHow; roommate "Jen" per sheet; neither pathetic nor cruel). s6NicoleCutaway.
// After the game Tack stands in the door until Wes lies down (matches side_yard: "He stood in the door until I lay down.").
// CALL #155 (Sat 5:40 PM; hers; under two minutes; back porch): keyed to s6AbsentText; sets nine o'clock and the hedge; no "Wes"; she explains nothing.
PART('two_points', {
  title: "Two Points",
  location: "Memorial Stadium · the student section",
  time: 'Sat Oct 16, 2010 · 12:00 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The student section was a wall of crimson T-shirts that somebody in an office had decided everyone should wear, and nearly everyone had, over sweatshirts, over jackets, in one case over a bathrobe. Lambda Nu had a run of eleven seats about thirty rows up that it held by getting there early and sitting in all of them with its legs out. Drew had found a ticket for Tack. Nobody had asked where." },
    { t: 'p', text: "Tack sat on the aisle with his cap on and his elbows on his knees, like a man in a deer stand. Wes sat beside him. Sully had the seat on the other side, with his bad knee out into the stairs where it was going to be stepped on, and his phone in his hand." },
    { t: 'p', text: "The band came out of the tunnel. The whole stadium got up for it, and Sully waited until it was loud, until the drums were in his chest, and then he leaned across and said it, not to the field, to Wes." },
    { t: 'p', text: "“Two forty-six.”" },
    { t: 'p', text: "“Two forty-six,” Wes said back." },
    { t: 'p', text: "Sully nodded once and put the phone away. He had held it since seven in the morning for this, for the band and the noise and a place where nobody but one man could hear it. He had wanted it said in a stadium. Now it had been." },
    { t: 'if', cond: "(s['sully.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'sully.bond': 1 } } } ] },
    { t: 'p', text: "Arkansas State had come up from Jonesboro with red jerseys and a quarterback who would not stay where he was put, and for a half nobody in the section could understand why it was not going the way it had been explained to them. Indiana moved the ball and then did not. Arkansas State scored twice. At the half it was fourteen to twelve, the wrong way, and the section sat down all at once like a tent with the pole pulled out." },
    { t: 'p', text: "Tack had not stood up once. He watched the line, not the ball. When the people around him groaned he watched the defensive end on the near side get up off the grass and walk back to the huddle, and he nodded at the man as though the man had asked him something. “That boy’s tired,” he said. “He ain’t quit. There’s a difference.” Rhett, two seats down, wrote it on his program, under the score, as he wrote down most things that were said near him, for later use." },
    { t: 'card', kind: 'time', text: "Halftime · the concourse" },
    { t: 'p', text: "The concourse under the stands smelled of grease and spilled Coke and cold concrete. The hot-dog line went back past two pillars. Tack got in it, because Tack believed in eating at a ballgame the way he believed in winding a watch, and Wes got in it behind him." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
      { from: 'nora', text: "is tack real.", time: 'Sat 1:41 PM' }
    ] },
    { t: 'p', text: "That was the whole of it. No capital letter, no question mark. His sister had been hearing about a man from Kentucky for a year, by way of a brother who told her very little and a younger brother who told her everything, and she had decided, apparently in a library at Carmel High, that the time had come to see some evidence." },
    { t: 'choice', id: 's6e08m7_tackreal', style: 'action', prompt: "Nora wants proof. Tack is four feet in front of you, buying lunch.", options: [
      { tag: 'Photo', text: "A photo of Tack and a hot dog.",
        fx: { flag: { s6e8TackReal: 'photo' }, log: "Sat Oct 16, halftime. Nora asked if Tack was real. I sent her a picture of him with a hot dog." },
        blocks: [
          { t: 'p', text: "Tack turned around from the counter with a hot dog in a paper boat, and Wes took the picture. Tack looked straight into the phone. He did not smile for it and he did not object. He had the face of a man having his picture taken at a county fair beside a prize hog, and he held the hot dog a little forward, as evidence." },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'wes', text: "[photo: Tack in the blue Kentucky cap, unsmiling, holding a hot dog in a paper boat toward the camera]", time: 'Sat 1:43 PM' },
            { from: 'nora', text: "oh he's REAL real. tell him the hot dog is well composed.", time: 'Sat 1:44 PM' }
          ] },
          { t: 'p', text: "He told him. Tack looked at the hot dog. “Well,” he said, “it’s a good one.”" }
        ] },
      { tag: 'Hello', text: "*he’s standing next to me. he says hello to the photographer.*",
        fx: { flag: { s6e8TackReal: 'hello' }, log: "Sat Oct 16, halftime. Nora asked if Tack was real. I told her he said hello to the photographer." },
        blocks: [
          { t: 'p', text: "“My sister wants to know if you’re real,” Wes said." },
          { t: 'p', text: "Tack considered it. “Tell her hello. Tell her I hear she takes pictures.”" },
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
            { from: 'wes', text: "he's standing next to me. he says hello to the photographer.", time: 'Sat 1:43 PM' },
            { from: 'nora', text: "how does he know im a photographer", time: 'Sat 1:44 PM' },
            { from: 'nora', text: "never mind. teddy. obviously. tell him hello back.", time: 'Sat 1:44 PM' }
          ] }
        ] }
    ] },
    { t: 'if', cond: "(s['nora.trust'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'nora.trust': 1 } } } ] },
    { t: 'p', text: "The line moved one person. Wes still had the phone out, and because he had it out, he did the thing he had been not doing since breakfast. He opened the *IDS* site." },
    { t: 'p', text: "They had put the parade up overnight. The main story was the main story: the crowd, the grand marshal, a quote from a dean. Under it there was a sidebar, ten short paragraphs, with her name at the top of it in small capitals. She had stood on the curb across Indiana Avenue with her pen going, and he now knew what she had been counting. Forty-one entries. One hour and eleven minutes from Seventh and Rose to the Gates. Four convertibles that stalled, three that were restarted, and one that went the last two blocks pushed by its own passengers, in their sashes." },
    { t: 'p', text: "The sixth paragraph was one sentence. *A float that set out from Seventh Street as a dragon arrived at Third and Indiana as something closer to a theory of a dragon, and was cheered for it all the same.*" },
    { t: 'p', text: "He read it twice. He did not laugh out loud in the hot-dog line. It was close." },
    { t: 'p', text: "Tack had come around with his paper boat and was reading over his arm, without apology, the way he read anything that was put in front of him." },
    { t: 'p', text: "“She write that?”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "Tack read the sentence about the dragon again. He did not say what he thought of it. He bit the hot dog." },
    { t: 'p', text: "“Huh,” he said." },
    { t: 'card', kind: 'time', text: "The second half" },
    { t: 'p', text: "Late in the third quarter Indiana went ahead, and the section stood up and did not sit back down for some time. Then, with seven minutes and forty-six seconds left, Chappell threw it long down the far sideline, and Belcher went up and came down with it, and simply kept going, sixty-five yards, with nobody near him but the noise. The section lost its mind. Rhett hugged a stranger. Dell, who kept score of everything, forgot to and then had to ask Sully. Sully had it." },
    { t: 'p', text: "Then Indiana fumbled. The stadium made the sound a stadium makes when a lead becomes a possibility. Arkansas State went down the field like it had been waiting all day to be asked, and scored with forty-seven seconds on the clock, and it was thirty-six to thirty-four." },
    { t: 'p', text: "Tack leaned forward with his forearms on his knees and his eyes on the Indiana sideline. He did not look at the clock. He did not look at the scoreboard. He looked at sixty tired men in crimson standing along a white line with their helmets in their hands, and Wes heard him say, under the noise, to nobody in the stands, “Hang on to it.”" },
    { t: 'p', text: "Forty-seven seconds. A two-point lead was the smallest thing in the state of Indiana. Everybody in the place held it in their hands like a full cup on a staircase." },
    { t: 'p', text: "They held on." },
    { t: 'p', text: "The section came down onto the stairs and the band played the fight song and people Wes had never met hit him on the back. Tack stood up from the aisle seat for the first time since the half. He put his cap back on straight." },
    { t: 'p', text: "“That’s a win you don’t brag on,” he said." },
    { t: 'card', kind: 'time', text: "Saturday afternoon · Collins, the second-floor lounge" },
    { t: 'p', text: "The lounge television had the Notre Dame game on, for nobody, with the sound off. Nicole was at the table under it with her anatomy coloring book open to the forearm and a highlighter in her mouth, not watching it. Every few minutes she looked up at it and then back at the forearm, as though somebody had said her name and she had decided not to answer." },
    { t: 'p', text: "Her roommate came in with her laundry and dropped it on the couch and sat on the laundry. “So? Are you seeing him again?”" },
    { t: 'p', text: "Nicole took the highlighter out. Her phone was face down on the table beside the book. She turned it over and looked at it, and turned it back. “He said sure.”" },
    { t: 'p', text: "Jen made a face about the word. It was a small face and it was on her side." },
    { t: 'p', text: "“No,” Nicole said. “The way he said it.”" },
    { t: 'if', cond: "f.s6SureHow === 'look'", then: [
      { t: 'p', text: "“He looked right at me. He didn’t look at anything else the whole time he said it. Guys don’t do that.”" }
    ] },
    { t: 'if', cond: "f.s6SureHow === 'door'", then: [
      { t: 'p', text: "“He was leaving, he had to go. He had his hand on the door. He still said it nice. He could have just said night.”" }
    ] },
    { t: 'if', cond: "f.s6SureHow === 'kiss'", then: [
      { t: 'p', text: "“He kissed me on the forehead, Jen. Before. Who does that? Nobody does that.”" }
    ] },
    { t: 'p', text: "“Okay,” Jen said. She looked at her friend for a moment. “Okay. Then he said sure.”" },
    { t: 'p', text: "“He’s quiet. He doesn’t text, probably. Some guys don’t.” Nicole put the highlighter back in her mouth and bent over the forearm. Up on the screen somebody in gold ran a long way without a sound. She looked up at it. “We’re winning,” she said, around the highlighter, and did not correct herself this time." },
    { t: 'set', fx: { flag: { s6NicoleCutaway: true } } },
    { t: 'card', kind: 'time', text: "5:40 PM · Lambda Nu, the back porch" },
    { t: 'p', text: "Tack had walked him home from the stadium and up three flights, and had stood in the door of the third-floor front with his arms folded until Wes lay down on the bed with his shoes on. Then he had taken the shoes off him, both of them, without a word, and set them side by side under the desk and gone away down the stairs." },
    { t: 'p', text: "Wes had slept like a dropped bag. He woke at five with the window gone orange, and went down and got a cup of Teo’s coffee, and took it out to the back porch, where nobody was. Inside, the house had started winning the game a second time. Somebody had the fight song on a loop." },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'caroline', text: "CORRECTIONS DESK · incoming call", time: 'Sat 5:40 PM' }
    ] },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "“Whitlock. Back porch. Nobody.”" },
    { t: 'p', text: "“Kincaid.” She sounded brisk and rested and entirely herself. Somewhere behind her a hair dryer ran and stopped." },
    { t: 'if', cond: "f.s6AbsentText === 'none'", then: [
      { t: 'p', text: "“I am quite well, before you ask. You did not ask. I noticed that as well, and I am obliged.”" }
    ], else: [
      { t: 'p', text: "“I had your message. I am quite well, thank you.”" }
    ] },
    { t: 'p', text: "That was all she said about it. He did not say anything about it either. It sat on the line for a second between them, and she went on past it in the voice she used for logistics." },
    { t: 'p', text: "“The dinner is at eight, across town, and runs to eleven. I am not required at it. Nine o’clock. The side of the house, not the front. There is a hedge. You know the hedge.”" },
    { t: 'p', text: "“I know the hedge.”" },
    { t: 'p', text: "“Nine, Kincaid.”" },
    { t: 'p', text: "She rang off. The call had lasted a minute and fifty seconds. He sat on the back porch with the coffee going cold in his hand and the fight song coming through the wall for the ninth time, and he looked at the yard, and at the light going out of it, and he did the arithmetic of three hours and twenty minutes, and he did not do any other kind." }
  ],
  next: 'side_yard'
});
