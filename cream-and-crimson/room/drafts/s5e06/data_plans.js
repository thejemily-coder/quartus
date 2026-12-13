// S5E06 data_plans — TIER-1 (Piper) — cap 2,000. Group B.
// Fri Jul 30, 2010, 7:30 – 9:50 PM EDT. Speedway: the Stroud drive, kitchen and den. Mick is at the team's shop until late (ruling 8);
//   Wes has never met him and does not here. Piper 18, Wes 19.
// The phone: BLACK iPhone 4 (white did not ship in 2010), mail order from Scottsdale, arrived Tue Jul 27 on Renee's plan; the number ported;
//   thread stays "Doug". A second card signed R. (the June card had two sentences; Wes saw it Jun 19).
// VERBATIM, SPENT HERE: "That's how she says sorry. In data plans."
// Callbacks used (CALLBACK PLAN rows only): "She said July. She didn't say which." (answered: July came on the 27th, in a box); the June
//   card signed R.; the car going by (her flip phone's ringtone since S4E08, re-made on purpose); Renee's stopwatch and the half second
//   (Wes asked "Was your dad right?" in June and does NOT ask again); the Hamilton (C1).
// m2 s5e06m2_ring (again | doug | listen) -> s5e6Ring. No fx.
// c3 * s5e06c3_watch (guess | count | hold) -> s5e6Watch (S6 reads it). piper.closer +1 fixed (5 -> 6; cap 10).
//   DEVIATION (knowledge): the sheet's *count* line ends "I've never told anybody the number." He told Ruth Ann "Twenty turns. Nights."
//   in S1E05, Tack counted him, Caroline guessed it. Tuned to "I don't hand out the number." so nothing on the page is false.
// No E5 dependency in this scene (her P4 callback is a_quiet_one's).
// NEVER: Caroline, Hannah, Chicago by name; "north" (held for a_quiet_one's one logistic line); the Bloomington question (E7's);
//   why Frank's watch came to Wes [SEALED]; a promise; consolation in either direction; a white iPhone; Mick on the page.
// Flags: s5e6Ring, s5e6Watch, s5PiperPhone.
PART('data_plans', {
  title: "Data Plans",
  location: "Speedway · the Strouds’ drive, kitchen and den",
  time: 'Fri Jul 30, 2010 · 7:30 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "He put the Accord at the curb two doors down, out of habit, and for once the habit was not needed. The drive had no truck in it. It had Piper in it, in cutoffs and a gray shop shirt with the sleeves cut off, standing dead center on the concrete and holding a black telephone out in front of her by two corners, the way you carry a pan that has not finished being hot." },
    { t: 'p', text: "“Don’t say it’s nice,” she said. “It’s nice. I’ve had it since Tuesday. I know exactly how nice it is.”" },
    { t: 'p', text: "It was the new one, glass on both faces with a steel band round the edge. Half the country was on a list for it and the other half was arguing about how you were supposed to hold it. She was holding it by the two corners nobody had complained about." },
    { t: 'p', text: "“Mail order. From Scottsdale. A box in a box, and a card.” She had the card in her other hand and turned it round for him between two fingers. A saguaro, with no hat on it this time. Inside there was one slanting letter and a period. *R.* “That’s the whole card. In June I got two sentences. I’ve been cut to an initial.”" },
    { t: 'p', text: "“She said July.”" },
    { t: 'p', text: "“She said July, and July came on the twenty-seventh, in a box. Four days left on the clock. I have to give her that. Renee doesn’t miss a number.” She looked down at the black glass, and he could see the porch light in it, and her own chin. “It’s on her account. Two years of it. I looked it up, and it’s the big plan, the one with no bottom. I’m on a plan with a man who has a boat.”" },
    { t: 'p', text: "“That’s how she says sorry. In data plans.”" },
    { t: 'p', text: "“Are you mad at it?”" },
    { t: 'p', text: "“I’ve been deciding since Tuesday. It went back in the box twice. I had Nana Lou score it, and she said it’s a telephone and you answer a telephone, and then she asked where the cord was.” Piper put the card in her back pocket. “No. I’m going to use it. I’m going to use it till the glass wears off. Come and eat first. He’s at the shop till the car’s right or it’s midnight, and the car is never right.”" },
    { t: 'p', text: "The kitchen was as he had seen it once, in the dark: a man’s order, one cup upside down on the drain board. The schedule under the spark-plug magnet had lost two more weekends to the pencil, and ***MID-OHIO*** was circled. She had Nana Lou’s ham on the table, cut thick, and a plate of tomatoes sliced and salted, and a loaf still in its bag. They ate it standing up at the counter with their fingers." },
    { t: 'p', text: "“The number came over Wednesday,” she said, with her mouth full. “The flip phone’s in the drawer with its face shut. It’s taking it hard. This one hasn’t rung yet. I won’t let it. You know what it does if you let it? It plays a *marimba.* I’m not going to be marimba’d in my father’s house.”" },
    { t: 'card', kind: 'time', text: "8:05 PM · the end of the drive" },
    { t: 'p', text: "So the first thing she did with it, in front of him, was to walk it down to the end of the drive and hold it out over the curb at the full length of her arm, as if Sixteenth Street were a guest and she meant to get a word from it. It was a Friday in the last of the light, and the street had traffic. She put her thumb on the red dot and waited, without turning her head, with her weight on one leg." },
    { t: 'p', text: "A minivan went by. “No,” Piper said, and wiped it. A pickup went by with its tailgate down and a ladder banging. “That’s a ladder. I’m not being called by a ladder.”" },
    { t: 'choice', id: 's5e06m2_ring', style: 'dialogue', prompt: "*She is recording a car going by. It is going to be how her phone rings.*", options: [
      { tag: 'Color', text: "“Do it again. Slower car.”",
        fx: { flag: { s5e6Ring: 'again' }, log: "Fri Jul 30, Speedway. Piper recorded a car going by for her new ringtone. I told her to wait for a slower one." },
        blocks: [
          { t: 'p', text: "“Do it again,” Wes said. “Slower car.”" },
          { t: 'p', text: "“*Slower?*”" },
          { t: 'p', text: "“The old one went by too fast. It was gone before anybody could get to it.”" },
          { t: 'p', text: "She looked at him over her own shoulder for a second. “That’s color,” she said. “That’s real color. Who’s been coaching you?” She let two good ones go. The one she took was a long old Buick doing twenty-five with every window down and a ball game on, driven by a man with his elbow out who was in no hurry to be anywhere but his own car. She got all of it, coming and going. It took four whole seconds." },
          { t: 'p', text: "“Four seconds,” Piper said, and saved it. “I’m going to have so much time to pick up. People are going to think I’m gracious.”" }
        ] },
      { tag: 'Joke', text: "“Does Doug get one?”",
        fx: { flag: { s5e6Ring: 'doug' }, log: "Fri Jul 30, Speedway. Piper recorded a car going by for her new ringtone. I asked whether Doug got one of his own." },
        blocks: [
          { t: 'p', text: "“Does Doug get one?” Wes said." },
          { t: 'p', text: "“Doug doesn’t *get* a ring. Doug is the ring.” She did not turn round. “Doug’s on the outgoing side of this operation. You don’t ask the tower what its ringtone is. The tower rings *you,* and you find out what you’re made of.”" },
          { t: 'p', text: "A motorcycle came up from the west, opened out past the drive and shut down again at the light. She got it all, the rise and the tearing middle and the drop. She saved it and played it back with the phone against her ear and her eyes shut." },
          { t: 'p', text: "“That one,” Piper said. “That’s somebody who’s going to be late and doesn’t care. That’s how I want to come in.”" }
        ] },
      { tag: 'Quiet', text: "Just listen.",
        fx: { flag: { s5e6Ring: 'listen' }, log: "Fri Jul 30, Speedway. Piper recorded a car going by for her new ringtone. I stood there and listened." },
        blocks: [
          { t: 'p', text: "He stood on the grass with his hands in his pockets and listened to Sixteenth Street. He had driven down it a dozen times since May and had not once listened to it. A sedan went by, and then a delivery truck. Then something low came through with a bad muffler and somewhere to be. It came up out of the west like a zipper and went past her arm and was gone down toward the track, and it left a hole in the air behind it." },
          { t: 'p', text: "She took her thumb off the dot. She looked back at him, once, to see whether he was going to say anything about it. He wasn’t." },
          { t: 'p', text: "“Okay,” Piper said, pleased, and saved it." }
        ] }
    ] },
    { t: 'p', text: "She made it the ringtone at the kitchen table, on her father’s old laptop, with her tongue in the chip in her tooth. It took her eleven minutes, a cable, and one word of her father’s. Then she carried it out to the step and said, “Call me,” and he called her from six feet away. In her hand a car went by on Sixteenth Street, a car that was by now well into the next county, and the glass lit up and said ***LAMBDA.*** She let it go by twice before she killed it." },
    { t: 'p', text: "“That’s mine,” she said. “That one doesn’t come from Arizona.” She held out her hand, palm up, and he understood and gave her his own phone, and she thumbed down through it to the D’s. *Doug.* She gave it back. “Good. New phone, same Doug. Don’t promote him.”" },
    { t: 'set', fx: { flag: { s5PiperPhone: true } } },
    { t: 'card', kind: 'time', text: "8:40 PM · the den" },
    { t: 'p', text: "He had been in the kitchen and the hall and the front room, on one night, in the dark. The den was a door off the back of the hall that he had gone past without knowing it was a door. She put the lamp on. There was paneling the color of tea, and a console television with a smaller television standing on top of it, and a recliner with electrical tape on one arm. The whole of one wall was photographs in frames." },
    { t: 'p', text: "Nobody had dusted them in years, except in one band. The frames at about the height of a man’s eyes were clean." },
    { t: 'p', text: "She put her finger on the glass of one of the clean ones. A pit lane in hard sunlight, and a man of twenty-five or so bent to a front corner with a headset shoved down round his neck and both his hands gone to the wrists inside a wheel well. He had looked up for the picture. He was looking at the camera the way you look at somebody who has walked in on you counting." },
    { t: 'p', text: "“Eighty-seven,” Piper said. “That’s Mick. He’d want you to know he was right about the bearing.”" },
    { t: 'p', text: "It was the nearest Wes had come to the man. Mick Stroud had Piper’s forearms, and her way of not being finished with a thing." },
    { t: 'p', text: "The next frame was the same day and the same lane, from farther back: the wall, and the crew along it in matching shirts, squinting. At the edge of it, nearly off the print, stood a woman of about twenty-two in a man’s white shirt with the cuffs turned back. She had a stopwatch in her right hand. She was the only one in the photograph who had not turned for the camera. She was looking up the track." },
    { t: 'p', text: "Piper did not say who it was. She moved her finger over. “Look at her thumb.”" },
    { t: 'p', text: "He looked. The thumb was on the crown of the watch. It was not pressing and it was not resting either. It was down as far as a thumb could go and still not be down. Something was coming out of the last turn, out of frame, and she was not going to be early for it or late." },
    { t: 'p', text: "He had asked his one question about that half second on a porch in June, and he did not ask it again. He kept looking at the thumb." },
    { t: 'p', text: "“And *there* she is on the wall, folks, the best watch in the—” Piper stopped. He saw her put the voice down, like something she had picked up by mistake in another person’s house. “No. I’m just going to say it.”" },
    { t: 'p', text: "She said it to the photograph, plainly, at about half her usual speed." },
    { t: 'p', text: "“I got the voice off her. You know that. I got the clock off her, too. I can feel a second go by in my teeth, and that’s hers. And I got the other thing. The purse already on the shoulder.” She tapped the glass once, beside the woman, not on her. “I hang up first. I get up first. I’m out of a room before anybody can be done with me in it. I thought I made that up. I thought that was the one part that was mine. It’s right there. She’s twenty-two and she’s already not looking at the camera.”" },
    { t: 'p', text: "“And I use the phone. I liked it by Wednesday. That doesn’t mean anything’s forgiven, and it doesn’t mean it isn’t, and I am so tired of people needing those to be the same thing. Nana Lou needs it. My dad needs it, and he’d swallow a lug nut before he said so. If I keep the phone I’ve let her off. If I send it back I’m holding on. It’s a *phone.* She’s my mother. That’s two facts. I’ve got two hands.”" },
    { t: 'p', text: "He did not tell her he was sorry, and he did not hand her anything. He had learned that on the porch. He stood beside her and looked at a woman’s thumb in 1987, and after a moment Piper let her breath go and shook out her shoulders like a swimmer." },
    { t: 'p', text: "“Okay. That was a lot of laps.” She turned round and put her back against the paneling under her father. “Your turn. Something off the wrist.”" },
    { t: 'p', text: "She meant it the way the booth means it: anything, unprepared, go. He looked at his wrist anyway. The Hamilton said ten to nine, with the scratch across the crystal that had been there before he was. She had seen it on his arm since April and had never once asked about it, and he saw that she was not asking now. She had only left the lane open." },
    { t: 'choice', id: 's5e06c3_watch', style: 'dialogue', prompt: "*Something off the wrist. A true one. She has just given him hers.*", options: [
      { tag: 'Truth', text: "“He died when I was thirteen. I got the watch and nobody told me what Frank meant by it. I’ve been guessing for six years.”",
        fx: { flag: { s5e6Watch: 'guess' }, log: "Fri Jul 30, the Strouds’ den. I told Piper that nobody ever said what my grandfather’s watch was for, and that I’ve been guessing for six years." },
        blocks: [
          { t: 'p', text: "“It was my grandfather’s,” Wes said. “He died when I was thirteen. I got the watch, and nobody told me what Frank meant by it. No note. My dad put it in my hand and that was the ceremony. Later he told me why he gave it, and that was his reason, not Frank’s. I’ve been guessing for six years.”" },
          { t: 'p', text: "He had never said that to anyone. He had not known it was a sentence until it was out in a paneled room in Speedway with a lamp humming over it." },
          { t: 'p', text: "Piper looked at the watch. She did not touch it. She looked at it the way she had looked at the bearing." },
          { t: 'p', text: "“It’s for telling time, Lambda,” she said. “He left you a thing that works. That’s all the note there is.”" },
          { t: 'p', text: "It was not kind, exactly, and it was not unkind. It was a reading. He found he had been carrying the question so long, and so carefully, that it had not occurred to him somebody might just answer it." }
        ] },
      { tag: 'The count', text: "“Twenty turns. Every night. I don’t hand out the number.”",
        fx: { flag: { s5e6Watch: 'count' }, log: "Fri Jul 30, the Strouds’ den. I told Piper the count on my grandfather’s watch: twenty turns, every night." },
        blocks: [
          { t: 'p', text: "“It was my grandfather’s,” Wes said. “You wind it. Twenty turns. Every night, whatever kind of night it was. I don’t hand out the number.”" },
          { t: 'p', text: "The number had got out before, sideways. He had said it once, his first fall, to a girl who asked, as a fact about a watch; one man had counted it off him across a room, and one girl had guessed it. He had never put it into anybody’s hands as a thing they could have." },
          { t: 'p', text: "“Twenty,” Piper said." },
          { t: 'p', text: "She did not ask to do it. He had been braced for that, and it did not come. She looked at the crown, and at his thumb, and seemed to time something in her teeth." },
          { t: 'p', text: "“I’m not going to remember that on purpose,” she said. “I’m going to remember it anyway.”" }
        ] },
      { tag: 'Guarded', text: "“Two people have ever held it for me. I know where both of them are right now.”",
        fx: { flag: { s5e6Watch: 'hold' }, log: "Fri Jul 30, the Strouds’ den. I told Piper that two people have ever held my grandfather’s watch for me, and that I know where both of them are." },
        blocks: [
          { t: 'p', text: "“It was my grandfather’s,” Wes said. “It doesn’t come off much. Two people have ever held it for me. I know where both of them are right now. I always know. I didn’t notice I did that till just now.”" },
          { t: 'p', text: "He had never said it to anyone, and neither of the two had ever been told that they were a list. One was on a porch in Tennessee with a child asleep behind him. He knew to the street where the other was." },
          { t: 'p', text: "“Two’s a good number,” Piper said. “I’m not asking who.”" },
          { t: 'p', text: "She wasn’t. He watched her not ask. There was nothing held back behind it, no door being politely shut. She had been told there were two and she had taken two, like a lap count off somebody else’s board." }
        ] }
    ] },
    { t: 'set', fx: { stat: { 'piper.closer': 1 } } },
    { t: 'p', text: "Then neither of them said anything, and it was all right. She had not consoled him. He had not needed it, and he had not consoled her either, and he saw her see all of that in the same second that he did. It went across her face like a car she had not expected to like." },
    { t: 'p', text: "“Huh,” Piper said." },
    { t: 'p', text: "She turned and put one finger on the corner of her father’s frame, and pushed it a quarter of an inch, until it hung dead square. It had been square before. Now it was square in a different place." },
    { t: 'p', text: "“He’ll know it moved,” she said. “That’s fine. He’ll know I showed somebody.”" },
    { t: 'p', text: "She put out the lamp with the phone still in her other hand, and looked at it, and left it face down on the arm of the recliner with the tape on it. “It can call somebody else,” Piper said. “Come on. Outside stair.”" }
  ],
  next: 'a_quiet_one'
});
