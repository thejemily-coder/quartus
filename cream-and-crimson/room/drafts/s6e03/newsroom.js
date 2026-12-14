// S6E03 newsroom — "Fifty Minutes" — TIER-1 ★ (DECISIONS S6E03-1, -4, -5, -9). Group A. sc 2, target 1,700.
// Sat Sep 11, 2010, 2:22 to 3:12 PM. Ernie Pyle Hall, the IDS newsroom, empty; one wall set muted on the anniversary coverage.
// c1 s6e03c1_stretch (meet | say | hold) -> s6Eleventh. No stat effects (bond/trust/tension unchanged here). K9.
// RUNG: rail-bed level, over the blouse, nothing unbuttoned; what is new is the temper. Her "Wes" x1 (not soft). She is NOT cold (S6E03-1).
// She repeats "I have been given the butterflies." knowingly (call #141); "Reid is at seven." = the "where I am" habit said in person.
// NEVER: her interior; "I love you"; a rule; the word "cover"; Kendra's name in her mouth; "You kissed me back" (that line is saab's).
// Reconciliation with the S6E02 page: in the car she first called it vanity; here SHE says she thinks she knew before he said it and
//    chose the smaller word. Said by her, not narrated.
PART('newsroom', {
  title: "Fifty Minutes",
  location: "Ernie Pyle Hall · the Daily Student newsroom",
  time: 'Sat Sep 11, 2010 · 2:22 PM',
  pov: 'wes',
  heat: 3,
  blocks: [
    { t: 'p', text: "The Daily Student had its newsroom at the end of a ground-floor corridor in Ernie Pyle Hall, behind a door with wired glass in it. On a Saturday the corridor lights were off. He went down it by the daylight from the far end. The door was shut. He tried the handle, and it turned." },
    { t: 'p', text: "He had never seen the room with nobody in it. It was long, with the desks pushed together in fours, and on every desk a terminal was asleep with one small light going at the corner. There was a whiteboard on the end wall with Monday’s paper ruled out on it in three different hands. Halfway down, in blue marker, it said *ANNIV / WHITLOCK / 30 IN.* A television hung on a bracket above the sports desk. Somebody had turned the sound off and left the picture on. It was the same picture the Union had. The words went along the bottom of it from right to left." },
    { t: 'p', text: "Her bag stood upright on a desk by the window. It was the desk she had on Tuesdays and Thursdays. She was standing beside it with one hand on the back of the chair." },
    { t: 'p', text: "He shut the door behind him. There was a thumb latch under the handle. She had not used it, and he noticed that she had not. A locked door would have had to be explained to anybody who tried it. A shut one was a reporter in on a Saturday." },
    { t: 'p', text: "She did not sit down. She did not ask him to." },
    { t: 'p', text: "“I have fifty minutes,” she said. “I am going to be angry for all of them, and I did not want to do that by telephone.”" },
    { t: 'p', text: "There was no heat in her voice. She spoke as she read copy aloud, at an even rate, with the stops put in. He stood by the city desk and waited." },
    { t: 'p', text: "“Thursday is not finished. I was civil last night, and you may have drawn a conclusion from it. You are not to. I was civil because Mr. Sullivan was on your porch.”" },
    { t: 'p', text: "She looked at the back of the chair, and then at him." },
    { t: 'p', text: "“I have gone over it since. I think that I knew what that was for before you said it. I called it vanity, in the car, because vanity was the smaller thing and I wished it to be that. Then you told me. You told me in your own voice, with the reasons in their order. I had supposed that hearing it would be no worse than working it out.” She breathed. “It was a great deal worse. It is worse today.”" },
    { t: 'p', text: "She did not say the girl’s name. She said *that*, as she might have spoken of something left on a step." },
    { t: 'p', text: "“I am not asking you for anything. I should like that understood. I have nothing to ask you for. I did not bring you down a dark corridor to be given a promise.”" },
    { t: 'p', text: "He had one thing to say. He had had it since Thursday night, and it was not a defense." },
    { t: 'p', text: "“It was a lousy thing to do to her,” he said. “I had all of it figured out but her.”" },
    { t: 'p', text: "“I know. I have known since Thursday. It does not help.”" },
    { t: 'p', text: "Then she came across the room." },
    { t: 'p', text: "She came round the end of the desks, and she did not hurry. It was her doing, as it had been on Thursday. She did not look at the door, or at the window. She put her hand into his collar at the side of his neck and closed it. The gold watch lay against his skin. It was cold from the air conditioning. He could feel the twist of black wire that held the band; it had pulled a thread out of his shirt on Thursday, and now it was under his ear. She kissed him." },
    { t: 'p', text: "It was not gentle. She kissed like somebody finishing an argument, who has the last point and intends to make it. Her eyes were open at the start." },
    { t: 'choice', id: 's6e03c1_stretch', style: 'action', prompt: "An empty newsroom. The names on a muted set. She is kissing him, and she is furious.", options: [
      { tag: 'Meet', text: "Give it back as hard as she gives it.",
        fx: { flag: { s6Eleventh: 'meet' }, log: "Sat Sep 11. In the empty newsroom she kissed me, still angry. I gave it back as hard as it came." },
        blocks: [
          { t: 'p', text: "He gave it back at the same weight. He had done that at the corner of Tenth, with a car door half open, and he did it now. He took the back of her head in his hand and kissed her as hard as she was kissing him." },
          { t: 'p', text: "She made a sound. He had not heard it from her before. It was lower than the one from the gate, and rougher, and there was surprise in it." },
          { t: 'p', text: "“Yes,” she said, against his mouth. “Like that. Do not be careful with me today.”" }
        ] },
      { tag: 'Say it', text: "“You’re still angry.”",
        fx: { flag: { s6Eleventh: 'say' }, log: "Sat Sep 11. In the empty newsroom she kissed me, still angry. I said so." },
        blocks: [
          { t: 'p', text: "“You’re still angry,” he said. He said it into an inch of air." },
          { t: 'p', text: "“I am. Come here.”" },
          { t: 'p', text: "She had not stopped being angry in order to say it. It was in both sentences, and it was in her hand, which had not let go of his collar. He came." }
        ] },
      { tag: 'Hold', text: "Take it. Keep his hands open at his sides.",
        fx: { flag: { s6Eleventh: 'hold' }, log: "Sat Sep 11. In the empty newsroom she kissed me, still angry. I kept my hands open and took it." },
        blocks: [
          { t: 'p', text: "He kept his hands open at his sides, and took it. He did not think that he had earned more than that." },
          { t: 'p', text: "She stopped. She stayed an inch from his mouth and looked at him, and then down at his hands." },
          { t: 'p', text: "“No,” she said. “I did not come down here to be managed.”" },
          { t: 'p', text: "She took his wrists, one and then the other. She put his hands on her waist herself, and held them there until they stayed." }
        ] }
    ] },
    { t: 'p', text: "She walked backward and brought him with her by the collar. The edge of a desk stopped her at the back of her legs. Something went over on it, a cup of pencils, and neither of them looked. He had her by the waist. His hands went round to the small of her back, over the blouse, and up between her shoulder blades, and he held her in against him. She was warm through the cotton. She had both hands in his collar now." },
    { t: 'p', text: "On the rail bed she had kissed him slowly, as though there were no clock. There was a clock here. She kissed him in short hard pieces that kept beginning again. Once her teeth closed on his lip, and held, and let go." },
    { t: 'p', text: "He put his mouth to her throat, once, under the jaw. She let him. Her head went back an inch and her breath came out of her. Then she took his face in her hand and brought it up again, as if he had wandered from the point." },
    { t: 'p', text: "Nothing was undone. Her collar was buttoned, and it stayed buttoned. His hands were on the outside of her blouse, and they stayed on the outside. It went exactly as far as it had gone on Wednesday beside a steel box. He would not have called it the same thing." },
    { t: 'p', text: "“Wes,” she said. It was not soft. “I am so angry with you I cannot see.”" },
    { t: 'p', text: "She kissed him again." },
    { t: 'p', text: "He believed her. He believed the other thing as well, the one her hands were telling him, and he could find no seam between the two. She had both of them at once, at full strength. She was not keeping either one back to spare him. She had come down a dark corridor on a Saturday to let him have the pair. He did not know anybody else who would have done it." },
    { t: 'p', text: "Over her shoulder the television went on without its sound. He had not meant to look. A woman at a railing held up a photograph in a plastic sleeve. A man in a kilt stood waiting with the pipes under his arm. The words went by along the bottom, and among them there was a number. Everybody knew that number. He did not want to read it, and he read it." },
    { t: 'p', text: "He had been ten years old. He was nineteen now, and he had his hands on a girl’s back, and it was that day. He was ashamed. It was a short, exact shame, and it was about where his hands were." },
    { t: 'p', text: "She felt him stop. She turned her head and saw the set, and what was on it." },
    { t: 'p', text: "“I know what day it is,” she said. “I have been writing about it since Monday.”" },
    { t: 'p', text: "She did not stop. She turned back from the screen and took hold of his collar again, and it went on. Her name was on the whiteboard behind him with thirty inches against it. She had spent five days in that room with those pictures, and she had asked him into it anyway." },
    { t: 'p', text: "She ended it by the clock. There was one on the wall over the whiteboard, a round one, as in a schoolroom. At ten past three she looked at it past his ear, and took her hands out of his collar. That was all the ending it had. She stood up off the desk. She set her own collar with two fingers, one point and then the other. She looked at the gold watch to see whether it agreed with the wall. She stood the cup up again and put the pencils back into it." },
    { t: 'p', text: "“I am painting children at four,” she said. “I have been given the butterflies.”" },
    { t: 'p', text: "She had told him that on the telephone the night before. She said it again now because it was the next thing in her day." },
    { t: 'p', text: "“Reid is at seven.”" },
    { t: 'p', text: "There was no apology in it, and nothing unkind either. It was where she would be. For a week she had told him where she was at the start of every call. Now she told him from four feet away, on a carpet, with her mouth still red." },
    { t: 'p', text: "She picked up her bag. At the door she stopped, with her hand on it." },
    { t: 'p', text: "“I am not finished being angry. I should rather you knew that than wondered.”" },
    { t: 'p', text: "“I’d rather know.”" },
    { t: 'p', text: "“Then you do.” She opened the door. She looked down the corridor and listened to it. “Go out the Seventh Street side. I shall go the other way.”" },
    { t: 'p', text: "He went out the Seventh Street side. The door was heavy, and it let him out into the full glare. It had not rained in weeks. The grass along the walk had gone the color of a paper bag, and the cars at the meters had dust on them. Across the street a flag hung at half staff, and nothing moved it." },
    { t: 'p', text: "He stood on the curb. His shirt was half out at the back. His lip was sore in one place. No part of him had settled." },
    { t: 'p', text: "He had spent Friday getting ready for her to be cold. He could have stood that. He had a whole plan for standing it. It would have been easier if she had been cold." }
  ],
  next: 'butterflies'
});
