// S6E12 track_closed — "The Track's Closed" — TIER-1 (sc 13; Group B; target ~2,300). DECISIONS S6E12-3; PIPER'S ENDING REWORKED;
// PIPER IS THE LAST TRY; THE CHEATING RULE (stated ONCE, plainly, under the water). Sun Nov 7, 2010, 10:50 – 11:40 AM. Lambda Nu, third floor front.
// She comes by unannounced with two coffees; one goes on the clean place on the desk. He is just out of the shower. SHE SEES IT FIRST
//   (back of the left shoulder, per too_pleased). "Put a shirt on." m11. THE PRIVATE SPEECH, quoted lines near-verbatim, stress on *one*.
// He starts ONE denial; she stops it before it is a sentence. He never denies, never confirms a name, never says a name. Neither does she.
// She is MAD, not heartbroken; never a villain; she deduces all of it and keeps it PERMANENTLY. The public story is hers and amicable.
// "the track's closed, Lambda." is the last thing she says. After: the second one, on his ribs; Teo in the doorway; the Hamilton set right.
// m11 s6e12m11_shirt (mirror | shirt) -> s6Hickey. c11 s6e12c11_one (silent | wrong | cant) -> s6NotDenied.
// c12 s6e12c12_door (thanks | sorry | nothing) -> s6PiperEnd. Fixed: s6PiperEnded, s6PiperKnows, s6PublicStory, s6TrackClosed.
// Reads s6PorchGoodnight, s6SecondChoice, s6ThisDumb. EVERY SENTENCE WES SAYS TO PIPER IS TRUE.
// NEVER: Caroline's name; a lie; tears, pleading, shouting; "cheated", "random girl"; a threat to tell; Wes asking her to keep it; a speech from Wes.
PART('track_closed', {
  title: "The Track’s Closed",
  location: "Lambda Nu · third floor front",
  time: 'Sun Nov 7, 2010 · 10:50 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He woke at ten to twelve. The Hamilton said so, from the desk, where he had no memory of putting it. Then he found the phone in the blanket, and the phone said ten-fifty. The clocks had gone back in the night. Nobody had told his grandfather’s watch." },
    { t: 'p', text: "There was a text under the time. It had been there for an hour." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "coffee? you owe me a result.", time: 'Sun 9:41 AM' }
    ] },
    { t: 'if', cond: "f.s6PorchGoodnight === 'tomorrow'", then: [
      { t: 'p', text: "He had told her on the porch that he was buying. He had slept through it. He would answer when he could see straight." }
    ], else: [
      { t: 'p', text: "He had slept through it. He would answer when he could see straight." }
    ] },
    { t: 'p', text: "He left the phone beside the watch and took a towel down the hall." },
    { t: 'p', text: "The water was hot, and the house was quiet around it. He stood under it with his hand flat on the tile, and the night came back to him in order. He did not try to stop it. He had been happy for every minute of it. And he made himself say the rest plainly, once. What he had done last night he had done to Piper. It was not only Reid. He had done it to her twelve hours after the best night she had ever given him, and two hours after he had kissed her on his own porch, and he had not thought of her once after the stairs. That was cheating on her. There was no other name for it, and he did not go looking for one." },
    { t: 'p', text: "He did not get to the end of the thought. He turned the water off." },
    { t: 'p', text: "His door was open. He had shut it." },
    { t: 'p', text: "Piper was standing at his desk in the red jacket with her back to him. There was a cardboard carrier on the desk with one coffee still in it. The other cup she had already set down, squarely, on the clean place in the dust where a pie plate used to be. She was looking up at Nora’s print." },
    { t: 'p', text: "He got the rest of it afterward, from Teo. She had come through the kitchen at eleven with the carrier and said, “He owes me a result,” and Teo had not been able to think of a reason fast enough. Sully had met her on the stairs. He had gone white, and said, “Morning, Piper,” and flattened himself against the wall to let her by." },
    { t: 'p', text: "“Your watch was an hour fast,” Piper said, without turning. “It’s fall back. I fixed him.” Then she turned around, smiling, to a man in a towel. “Who won your thing?”" },
    { t: 'if', cond: "f.s6PorchGoodnight === 'tomorrow'", then: [
      { t: 'p', text: "“Hey,” Wes said. “I slept through your text.”" },
      { t: 'p', text: "“I know you did. You said you were buying. I got tired of waiting, so now you owe me two-fifty and a result.”" }
    ], else: [
      { t: 'p', text: "“Hey,” Wes said. “I slept through your text.”" },
      { t: 'p', text: "“I know you did. So I walked it over.” She lifted the carrier an inch. “You still owe me a result.”" }
    ] },
    { t: 'p', text: "He did not have an answer to that which he could say. He turned to the dresser for a shirt." },
    { t: 'p', text: "Behind him the room stopped. He heard it stop. She had been about to say something else, and the breath for it went in and did not come out. He stood with the drawer open and his back to her. He counted four." },
    { t: 'p', text: "“Put a shirt on,” Piper said." },
    { t: 'choice', id: 's6e12m11_shirt', style: 'action', prompt: "*“Put a shirt on.”* Her voice has nothing in it.", options: [
      { tag: 'Look', text: "Look first. The mirror on the closet door.",
        fx: { flag: { s6Hickey: 'mirror' }, log: "Sun Nov 7. Piper told me to put a shirt on. I looked in the mirror first, and saw what she had seen." },
        blocks: [
          { t: 'p', text: "The closet door had a mirror on it. He turned his head and looked over his own shoulder into it." },
          { t: 'p', text: "It was high on the back of his left shoulder. It was new, and dark, and about the size of a mouth. He had never seen it before in his life. The room went a few degrees off level and stayed there." },
          { t: 'p', text: "Her face was in the mirror too, past his arm. The smile was still on it. It had not fallen. It had only stopped, the way a clock does." },
          { t: 'p', text: "He took out a shirt and put it on." }
        ] },
      { tag: 'Obey', text: "Put the shirt on. Don’t look.",
        fx: { flag: { s6Hickey: 'shirt' }, log: "Sun Nov 7. Piper told me to put a shirt on. I put it on and didn't look. She told me where it was." },
        blocks: [
          { t: 'p', text: "He took out a shirt and put it on. He did not look in the mirror on the closet door. He knew then, from her voice, what kind of thing it would be, and he did not want to see it with her standing there." },
          { t: 'p', text: "“Left shoulder,” Piper said. “Back. High up. About the size of a mouth. In case you want to know where to not look.”" },
          { t: 'p', text: "When he turned around the smile was still on her face. It had not fallen. It had only stopped, the way a clock does." }
        ] }
    ] },
    { t: 'p', text: "She did not sit down. She took her own coffee back out of the carrier and held it in both hands. Her hands wanted a job." },
    { t: 'p', text: "“*In love with somebody you can’t be with,*” Piper said. It was his sentence. He had said it to her at her car, in the cold, on the first of October, and she had it word for word. “I assumed you meant *at all.* Not just officially.”" },
    { t: 'p', text: "“Piper, it’s not—”" },
    { t: 'p', text: "“Don’t.” She did not raise her voice. She said it quickly, like a hand put out. “You’ve been honest so far, which I appreciate. Don’t wreck it in a towel.”" },
    { t: 'p', text: "He shut his mouth. He did not know what the rest of that sentence would have been. He knew that she had just kept him from finding out." },
    { t: 'p', text: "“I’ve been standing here doing arithmetic,” she said. “It doesn’t take long. There hasn’t been anything going around with you lately. I’d have heard. I live on this row, and for three weeks every girl on it has told me everything you ever did, as a courtesy.” She was level, and quick, and exact. It was not the booth. It was the voice she used to read a lap chart back. “And you *paraded* girls around. That was the whole brand. You never did that with me. You didn’t mind being seen with me. You held my hat. But you didn’t parade me, which is the right amount, and I liked that. So you know how to do both. You know how to be seen and you know how to not be.”" },
    { t: 'p', text: "She looked at his shoulder, where the shirt was." },
    { t: 'p', text: "“Only *one* person makes sense for secret.”" },
    { t: 'choice', id: 's6e12c11_one', style: 'dialogue', prompt: "*“Only* one *person makes sense for secret.”* You will not lie to her. You cannot say the name.", options: [
      { tag: 'Silent', text: "Say nothing. Don’t look away.",
        fx: { flag: { s6NotDenied: 'silent' }, log: "Sun Nov 7. Piper said only one person makes sense for secret. I said nothing, and I didn't look away." },
        blocks: [
          { t: 'p', text: "He said nothing. He kept his eyes on hers. It was all he had to give her that was not a lie, and he gave her that." },
          { t: 'p', text: "“Yeah,” Piper said, after a while. “That’s what I thought it’d look like.”" }
        ] },
      { tag: 'Truth', text: "“I’m not going to tell you you’re wrong.”",
        fx: { flag: { s6NotDenied: 'wrong' }, log: "Sun Nov 7. Piper said only one person makes sense for secret. I told her I wasn't going to tell her she was wrong." },
        blocks: [
          { t: 'p', text: "“I’m not going to tell you you’re wrong,” Wes said." },
          { t: 'p', text: "“No. You’re not.” She nodded once. “That’s the letter of it. I said I’d hold you to the letter.”" }
        ] },
      { tag: 'Truth', text: "“I can’t say it. You know why I can’t.”",
        fx: { flag: { s6NotDenied: 'cant' }, log: "Sun Nov 7. Piper said only one person makes sense for secret. I told her I couldn't say it, and that she knew why." },
        blocks: [
          { t: 'p', text: "“I can’t say it,” Wes said. “You know why I can’t.”" },
          { t: 'p', text: "“I know why. It’s not only yours.” She nodded once. “I’m not asking you to say it. I never asked you that.”" }
        ] }
    ] },
    { t: 'p', text: "“I’m not going to say it either,” she said. “Rule two. No names. I made that one up in June. Turns out it was for this.”" },
    { t: 'set', fx: { flag: { s6PiperKnows: true } } },
    { t: 'p', text: "She walked to the window and back. It was three steps each way. He stayed by the dresser, barefoot, with the towel still on under the shirt. Nothing he could think of doing with his body was right." },
    { t: 'p', text: "“You told me everything,” Piper said. “That’s what I can’t get over. I’m going back through it, and it’s all there. A cup, on Halloween. She held it out sideways and you took it.” She counted it off on the lid of the coffee with one finger. “Until two, on election night. You gave me that one straight, with the name in the middle. A dinner I asked out of. I said it was three people pretending, and it was. I just had what they were pretending about wrong.”" },
    { t: 'if', cond: "f.s6ThisDumb === 'names'", then: [
      { t: 'p', text: "“You put my name in writing on Monday. *Isn’t dumb.* I kept it. I’m still keeping it, that one was true. And an hour later you went up a street for a different name.”" }
    ], else: [
      { t: 'p', text: "“You put my name in writing on Monday. I kept it. I’m still keeping it, that one was true. And an hour later you went up a street for a different name.”" }
    ] },
    { t: 'p', text: "She shook her head, slowly. “You told me every one of those. I just had them in the wrong column. I had them under *sad.* They go under *busy.*”" },
    { t: 'if', cond: "f.s6SecondChoice === 'sorry'", then: [
      { t: 'p', text: "He opened his mouth. She saw what was coming. “No. You said sorry on the steps, about the cup, and I took that one. Keep this one. I don’t have a place to put it.”" }
    ], else: [
      { t: 'p', text: "He opened his mouth. She saw what was coming. “No. Whatever that is, keep it. I don’t have a place to put it.”" }
    ] },
    { t: 'p', text: "Then she stopped walking. She looked down into her cup. For the only time that morning her voice moved, a little, to one side." },
    { t: 'p', text: "“I held a door for her on Friday.”" },
    { t: 'p', text: "She let that stand in the room by itself. Then she got her voice back and went on, harder." },
    { t: 'p', text: "“I’m mad. I want you to have that right, so you don’t go around thinking I’m something else. I’m not hurt. Not much. You told me at my car what the standings were, and I looked at the board, and I’ve been checking myself every week since. I knew I was a two.” She set the cup down on his dresser. “And I’m not mad that there’s somebody. I’d have been fine. Casual, not exclusive, whatever. I had rules. I’d have been *great* at it.”" },
    { t: 'p', text: "“You would have,” Wes said. It was true. It was all he said." },
    { t: 'p', text: "“I asked for the word. I know I did. I sat on a fire escape in my socks and asked. But you didn’t have to go and *do* it. You could’ve said yes and been a guy on Tuesdays with a title. You drove a pudding to my grandmother. You stood in my dad’s shop and let him look at your hands. You sat in my booth with a pencil and passed me a number without me asking.” Her eyebrow with the scar in it had gone white. “You’re the one who made it more than that. You built it. I watched you. And then you broke the one you made.”" },
    { t: 'p', text: "He did not answer. There was nothing in it to correct." },
    { t: 'p', text: "“And you never lied. I checked that too, just now, standing here. Not once. You did this with the letter in your pocket the whole time.” She breathed out through her nose. “That’s the part I’m going to be mad about for a while.”" },
    { t: 'p', text: "She picked the cup back up. When she spoke again she had slowed down. She had gotten to a part that she had decided on, and she wanted him to hear that it was decided." },
    { t: 'p', text: "“You warned me,” Piper said. “Before anything. You didn’t have to, and nobody ever has. For that I’ll keep the real reason to myself.”" },
    { t: 'p', text: "He looked at her." },
    { t: 'p', text: "“Not for a while. I mean I keep it. Jo doesn’t get it. My dad doesn’t get it. Nobody gets it at a wedding in ten years when I’ve had three beers. It’s not mine to hand around, and I’m not that girl.” She said it flatly, like a house rule. “So here’s what the row gets. I’m giving it to you word for word, because I’m the one who’s going to say it, and you shouldn’t have to hear it from Gabe. You wanted something more serious than I did. I ended it. Friendly. So you could go find somebody who wants what you want.”" },
    { t: 'p', text: "“That’s—”" },
    { t: 'p', text: "“It’s close enough to true that I can say it with my whole face. You did want something more serious. Just not from me.” The corner of her mouth went up, and it was not a smile. “And I’m not going to be anybody’s evidence. Not your house’s, and not theirs. The first Tau who tries to make me Exhibit A is getting called on the air.”" },
    { t: 'set', fx: { flag: { s6PublicStory: true } } },
    { t: 'p', text: "She zipped the red jacket to the collarbone. She looked once more at the print over the desk." },
    { t: 'p', text: "“I liked your sister,” Piper said. “That part was real, so don’t file it with the rest. I’m still sending her the Anderson tape.”" },
    { t: 'p', text: "“You should,” Wes said. “She’ll keep it.”" },
    { t: 'p', text: "“I know she will. That’s why she gets it.”" },
    { t: 'p', text: "She left the second coffee where it was, on the clean place on the desk. She did not look at it again. She went to the door and stood with her hand on the edge of it. Half a paper plate was taped there, at the height of her eyes, in carpenter’s pencil. She had read it once before, on a Thursday, and liked the man who wrote it." },
    { t: 'choice', id: 's6e12c12_door', style: 'dialogue', prompt: "She has the door open. Whatever you say now is the last of it.", options: [
      { tag: 'Thanks', text: "“Thank you. For this month. All of it.”",
        fx: { flag: { s6PiperEnd: 'thanks' }, log: "Sun Nov 7. Piper ended it at my door. I thanked her for the month, all of it." },
        blocks: [
          { t: 'p', text: "“Thank you,” Wes said. “For this month. All of it.”" },
          { t: 'p', text: "She took it. He saw her take it, and decide that it was hers, and that she owed him nothing back for it." }
        ] },
      { tag: 'Sorry', text: "“I’m sorry. Not for the warning. For the rest.”",
        fx: { flag: { s6PiperEnd: 'sorry' }, log: "Sun Nov 7. Piper ended it at my door. I told her I was sorry: not for the warning, for the rest." },
        blocks: [
          { t: 'p', text: "“I’m sorry,” Wes said. “Not for the warning. For the rest.”" },
          { t: 'p', text: "She looked at him a moment. She had told him to keep it, and he had said it anyway, and she let him. She did not say that it was all right. It was not, and she did not lie either." }
        ] },
      { tag: 'Nothing', text: "Say nothing. Nothing you have is good enough.",
        fx: { flag: { s6PiperEnd: 'nothing' }, log: "Sun Nov 7. Piper ended it at my door. I had nothing good enough to say, and I didn't say it." },
        blocks: [
          { t: 'p', text: "He went through what he had. There was a *thank you* in it, and a *sorry,* and neither was good enough to hand to her. He said nothing." },
          { t: 'p', text: "Piper nodded, once, as if that had been the right call." }
        ] }
    ] },
    { t: 'p', text: "“You warned me,” she said again, to the paper plate, checking that it still held. It held. Then she looked at him. It was the booth voice, just a thread of it, so that it would not sound like anything else." },
    { t: 'p', text: "“But the track’s closed, Lambda.”" },
    { t: 'p', text: "She went out. She did not shut the door, and she did not leave it wide. He heard her on the stairs, even, not fast, all the way down the three flights, and the kitchen door, and then he did not hear her." },
    { t: 'set', fx: { flag: { s6PiperEnded: true, s6TrackClosed: true } } },
    { t: 'p', text: "The room was the same room. The coffee stood on the clean place on the desk with a little steam coming out of the lid. She had gotten it right. He could tell from the smell." },
    { t: 'p', text: "He took the shirt back off. He turned his back to the closet door and looked at the shoulder for as long as he could stand to. Then, because he was looking, he found the other one. It was lower, on his side, where the ribs ended, the same dark color. Nobody had told him about that one. He found it by himself." },
    { t: 'p', text: "He sat down on the edge of the bed with the shirt in his hands." },
    { t: 'p', text: "Three minutes later Teo was in the doorway. He did not come in. He had a dish towel over his shoulder, and he looked at the doorframe and not at Wes." },
    { t: 'p', text: "“She says it’s friendly,” Teo said. “She said it to me in my kitchen, like a person reading a card. She thanked me for the potatoes.” He was quiet a moment. “I’m not asking.”" },
    { t: 'p', text: "He went down." },
    { t: 'p', text: "On the desk, beside her coffee, the Hamilton lay face up. It said twenty to twelve. It was right." }
  ],
  next: 'out_of_contention'
});
