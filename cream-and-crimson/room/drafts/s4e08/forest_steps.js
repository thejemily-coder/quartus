// S4E08 forest_steps — "The Number" — Hannah; the house (Group C). Mon Apr 12. 7:52 AM *monday.* unanswered (he was on the dock);
// 12:00 Hannah calls from the Forest steps (Wes on the top bunk, 4N-12, unslept: quieter's call #74 has "One to five. This
// afternoon." / "Before that was you.", so he has NOT slept at noon). Her exchange VERBATIM: "Are you going to be honest with me this
// week?" "Yeah." "Then I don't need the details. I'll want the number." She waives it (hannahWaived). One line on the Kincaids: Ellen
// not told yet; Linda Reyes will hear. m5 s4e8m5_hannah (monday | thanks). 12:40 Formspring #3 (Sig Theta / February mixer: NOT on the
// page, so he has no idea what it means). c6 s4e8c6_formspring (answer: exposure +1 | ignore). 1-5 PM asleep. LAMBDA NU ~6:15: the
// glider empty (he notices he noticed); Sully "Fifty-nine. You look like forty."; Owen passes the bread; Teo sits him down (rice and
// chicken; quieter pays it); Tack "You good?" m6 s4e8m6_tack (no | getting | friday) -> "Watch check." "On." "Then you're good enough,
// Catcher."; Friday's seat is paid ("Bring a human being.": multi_causal pays it). Rhett down alone: the Tau saw the letters and left;
// one beat too long at Wes. Teo reports the campaign (the word once, flat); the PUBLIC LINE, first use, to Teo; Rhett: "That's
// generous." NEVER: Kelsey on page; Caroline at the house; the compensation drink; "as friends do".
// Flags: hannahWaived, s4e8Hannah, s4e8Fs3, s4e8Tack, publicLine (set again in i_tried; harmless). Stats: wes.exposure +1 on c6 answer.
PART('forest_steps', {
  title: "The Number",
  location: "Briscoe 4N-12; the Phi Lambda Nu house",
  time: 'Mon Apr 12, 2010 · 12:00 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He did not sleep. He lay on the top bunk with his shoes off and his eyes open and the ceiling twenty-eight inches away, the way he had lain there the night of the steps in March, and the room filled up with daylight around him like water coming into a boat. Isaiah had gone to class at nine and put a Gatorade on the corner of the desk on his way out, the blue kind, without a word." },
    { t: 'p', text: "His phone had a text on it from 7:52 that he had not answered, because at 7:52 he had been sitting on a dock with cinnamon in his throat." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "monday.", time: 'Mon 7:52 AM' }
    ] },
    { t: 'p', text: "At noon it rang. She never called on a Monday. Mondays were a number and a word and that was the deal, and the deal had held since January, and it rang anyway." },
    { t: 'p', text: "“Hi,” Hannah said. He could hear where she was: the steps of Forest, a bus braking on the street, a boy yelling at another boy about a frisbee, the wind going across the phone. “I didn’t get a number. You always send a number. Even zero. You sent me zero once.”" },
    { t: 'p', text: "“I know.”" },
    { t: 'p', text: "“So I figured it was a phone-call week.” A pause in which a bus pulled away. “Tell me the outline. Not the details. The outline.”" },
    { t: 'p', text: "He told her the outline. Kelsey’s formal on Friday, and Saturday, and that he had left in the middle of a thing to go get a friend who needed getting, and Sunday morning in the Briscoe lot, and *done.* He did not say whose friend or which thing, and Hannah did not ask, and he could hear her not asking, the way you can hear somebody hold a door. It took about a minute. It should have taken longer. It was a short story once you took the furniture out." },
    { t: 'p', text: "She was quiet. Then:" },
    { t: 'p', text: "“Are you going to be honest with me this week?”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“Then I don’t need the details,” Hannah said. “I’ll want the number.”" },
    { t: 'p', text: "He opened his mouth to give her one and there was nothing in it. He lay there with the phone on his ear and looked for a number in himself, any number, the way you pat your pockets for keys, and came up empty, and she heard him come up empty." },
    { t: 'p', text: "“No,” she said. “Not this week. You don’t have one yet. I can hear it. You’re looking for it like it’s in a drawer.” Her voice was the voice she used for the dummy in her EMT class, he thought, and for her little brother, and for a girl on a bathroom floor in October. “I’ll take it next Monday. You owe me two. I’ll collect.”" },
    { t: 'set', fx: { flag: { hannahWaived: true } } },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“You eating?”" },
    { t: 'p', text: "“Somebody made me a coffee.”" },
    { t: 'p', text: "“A coffee is not a meal. A coffee is a verb.” Somebody on her end laughed at something, far off. “Does your mom know?”" },
    { t: 'p', text: "“No.”" },
    { t: 'p', text: "“Okay. You should know my mom’s going to know by Wednesday, because your mom’s friends know everything by Wednesday, and then my mom’s going to call me with her labor-and-delivery voice and ask if I knew.” A beat. “Call her before Linda Reyes does. That’s not advice. That’s a schedule.”" },
    { t: 'p', text: "“I will.”" },
    { t: 'p', text: "“I know you think you will.” Eleven minutes, by the screen, when she said she had a lab at twelve-thirty and had to go be a person about it. She did not say anything nice at the end. She said “Okay,” the way she always said it, like a nurse closing a chart, and hung up first." },
    { t: 'choice', id: 's4e8m5_hannah', style: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', time: 'Mon 12:12 PM', prompt: "*The call has ended.*", options: [
      { tag: 'Monday', text: "*monday.*", sms: "monday.",
        fx: { flag: { s4e8Hannah: 'monday' }, log: "Mon Apr 12. Hannah called instead of asking for a number. I texted her monday." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "monday.", time: 'Mon 12:13 PM' }
          ] },
          { t: 'p', text: "Her word back, the same one. It was not a reply. It was a receipt." }
        ] },
      { tag: 'Thanks', text: "*thank you.*", sms: "thank you.",
        fx: { flag: { s4e8Hannah: 'thanks' }, log: "Mon Apr 12. Hannah called instead of asking for a number. I texted her thank you." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
            { from: 'hannah', text: "don't. eat a thing with a fork. monday.", time: 'Mon 12:14 PM' }
          ] },
          { t: 'p', text: "He looked at *with a fork* for a while. It was the most specific instruction anyone had given him in two days." }
        ] }
    ] },
    { t: 'card', kind: 'time', text: "12:40 PM" },
    { t: 'p', text: "The phone buzzed on his chest with an email from Formspring, which meant that somebody, somewhere, had typed into the box on the page Kelsey had made for him in March, the one he had never once looked at on purpose. There had been two questions on it in a month. This was the third." },
    { t: 'phone', app: 'news', owner: 'wes', thread: 'formspring.me/weskincaid', items: [
      { from: 'anonymous', text: "is it true u turned down the hottest girl in sig theta at a mixer in feb bc of a K-Rho", time: 'Mon 12:38 PM' }
    ] },
    { t: 'p', text: "He read it twice. He had no idea what it meant. He could not remember a mixer with Sig Theta in February; he could not remember a girl in February who was not Kelsey; he could not, at the moment, remember February. It was the row talking to itself through his page, the way the row did, a voice with no face asking him to confirm a thing that had happened to somebody else. *bc of a K-Rho.* Everything was because of a K-Rho now. That was the weather." },
    { t: 'choice', id: 's4e8c6_formspring', style: 'action', prompt: "*Question #3.*", options: [
      { tag: 'Answer', text: "Answer it: *I don’t remember being asked.*",
        fx: { flag: { s4e8Fs3: 'answered' }, log: "Mon Apr 12. An anonymous Formspring question about a Sig Theta in February. I answered: I don't remember being asked." },
        blocks: [
          { t: 'phone', app: 'news', owner: 'wes', thread: 'formspring.me/weskincaid', items: [
            { from: 'wes', text: "I don't remember being asked.", time: 'Mon 12:41 PM' }
          ] },
          { t: 'p', text: "It was true. It went up on the page with his name over it, public, for anyone who looked, and he put the phone face down on the mattress and knew, the second it was gone, that true and smart were not the same thing on the internet." },
          { t: 'if', cond: "(s['wes.exposure'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'wes.exposure': 1 } } } ] }
        ] },
      { tag: 'Ignore', text: "Leave it.",
        fx: { flag: { s4e8Fs3: 'ignored' }, log: "Mon Apr 12. An anonymous Formspring question about a Sig Theta in February. I left it." },
        blocks: [
          { t: 'p', text: "He left it. It sat on his page in its gray box with *0 answers* under it, like a coat on a hook that nobody would claim. He did not know who had written it. He turned the phone face down and did not think about the hottest girl in Sig Theta, because he did not know who that was either." }
        ] }
    ] },
    { t: 'p', text: "Sometime after one he closed his eyes to rest them and the room went away." },
    { t: 'card', kind: 'location', text: "Phi Lambda Nu · Monday dinner · 6:15 PM" },
    { t: 'p', text: "The glider on the porch was empty. He saw it coming up the walk, the green slat-backed thing at the end by the rail where she sat when she came, with her coat folded beside her, and then he saw himself see it, and he went in." },
    { t: 'p', text: "Sully was sitting on the inside rail of the front-room stairs with a Coke with a lime in it, the way he sat before dinner now, where he could see the whole room and the door." },
    { t: 'p', text: "“Fifty-nine,” Sully said. He looked Wes up and down. “You look like forty.”" },
    { t: 'p', text: "“Thanks.”" },
    { t: 'p', text: "“Forty was a bad day, man. I’m just saying. I remember it.”" },
    { t: 'p', text: "Teo met him at the kitchen door with a plate already made: rice, chicken thighs, the green beans in their own corner where nothing could get at them. He did not ask Wes whether he was hungry. He walked him to the long table and put the plate down and pulled out the chair and sat down across from him, with his own plate, and did not start his own." },
    { t: 'p', text: "“Eat,” Teo said." },
    { t: 'p', text: "Wes ate. Teo watched every forkful. When Wes slowed down with a third of the rice left, Teo looked at the rice and then at him, and that was all, and Wes finished the rice." },
    { t: 'p', text: "Owen Renner was at the far end of the table where somebody had put him, in a Batesville hoodie, eating very neatly. He did not say anything to Wes. When the bread came down the table he took the basket from Dell and reached all the way across Gabe to set it by Wes’s plate, and looked at him for a second, and went back to his chicken. That was Owen saying something. Wes had known him long enough to read it: *I see you. I am not going to make you talk.*" },
    { t: 'p', text: "Tack came in from the back with his plate and his cap on backward and stood at the end of the table a moment before he sat. He looked at Wes over everybody. The table did not go quiet, exactly. It got quieter at that end." },
    { t: 'p', text: "“You good?” Tack said." },
    { t: 'choice', id: 's4e8m6_tack', style: 'dialogue', prompt: "*“You good?”*", options: [
      { tag: 'Truth', text: "“No.”",
        fx: { flag: { s4e8Tack: 'no' }, log: "Mon Apr 12. Tack asked if I was good. I said no." },
        blocks: [
          { t: 'p', text: "“No.”" },
          { t: 'p', text: "Tack nodded once, slow, like a man who has asked a question on a range and got the right answer. “Huh.”" }
        ] },
      { tag: 'Getting there', text: "“Getting there.”",
        fx: { flag: { s4e8Tack: 'getting' }, log: "Mon Apr 12. Tack asked if I was good. I said I was getting there." },
        blocks: [
          { t: 'p', text: "“Getting there.”" },
          { t: 'p', text: "Tack looked at him for one more second than he needed to, which was how he called a thing a lie without the trouble of saying so, and let it go." }
        ] },
      { tag: 'Deflect', text: "“Ask me Friday.”",
        fx: { flag: { s4e8Tack: 'friday' }, log: "Mon Apr 12. Tack asked if I was good. I said to ask me Friday." },
        blocks: [
          { t: 'p', text: "“Ask me Friday.”" },
          { t: 'p', text: "“Friday you’ll be on a bus,” Tack said. “I’ll ask you on the bus.”" }
        ] }
    ] },
    { t: 'p', text: "He sat down, across and one over. He shelled nothing; there were no seeds at the table, that was a porch thing. He picked up his fork and put it down." },
    { t: 'p', text: "“Watch check.”" },
    { t: 'p', text: "Wes turned his left wrist over on the table. The Hamilton was there, where it always was, going." },
    { t: 'p', text: "“On.”" },
    { t: 'p', text: "“Then you’re good enough, Catcher.” Tack started eating. After a bite, to his plate: “Bus is three o’clock Friday. Your seat’s paid for. I paid it in March and I ain’t askin’ for it back.” Another bite. “Bring a human being.”" },
    { t: 'p', text: "Wes had not thought about Friday. Friday had been a bus to Brown County and a cabin and a girl who was going to be loud in it. He sat with that for a second, the seat with no one in it, and then Rhett came down the stairs." },
    { t: 'p', text: "He came down alone, which was not how he had gone up. Twenty minutes before, the whole front room had watched him go up those stairs with a girl in a black fleece who laughed at everything he said, a girl from the Kilroy’s crowd, an A-D-Tau. Now he came down by himself in his socks, with his hair still perfect, and stood at the end of the long table with one hand on the back of a chair." },
    { t: 'p', text: "“She left,” Rhett said. He said it to the table, conversationally, the way he gave a party a seven. “We got as far as the landing. Where the letters are. She looked up at the letters on the wall, gentlemen, and she said, *Oh. Oh, no. This is* his *house.*” He let go of the chair. “And then she went back down the stairs and out the front door at a pace I would describe as Olympic.”" },
    { t: 'p', text: "Nobody laughed. Gabe looked at his plate. Sully looked at the ceiling. Rhett was not angry yet; Wes could see that he was not angry yet, and could see where the anger was, a little way off, getting its coat. He looked at Wes for a beat. Then one more beat than that, which was one too many, and then he went into the kitchen for a plate." },
    { t: 'p', text: "Teo had a legal pad by his elbow. Teo always had something by his elbow. He looked at it and then at Wes, and Wes knew from the way he squared it on the table that he had been carrying something since lunch and had decided to set it down here, at dinner, in front of everybody, because a thing everybody needed to know should not be told in a hallway." },
    { t: 'p', text: "“Okay,” Teo said. “So you should have this. I’m just going to say what’s going around. I’m not saying it’s right.”" },
    { t: 'p', text: "He read it off the pad, flat, in order, like a secretary reading the minutes of a meeting he had not wanted to attend." },
    { t: 'p', text: "“By noon, Kappa Rho and Zeta were both saying the same thing. That the Taus are calling a Kappa Rho a slut, and lying about it.” He did not lower his voice for the word and he did not raise it. He said it once, like a figure. Across the table Wes’s fork stopped an inch over the plate and stayed there. “A-D-Tau had a mixer Thursday with a house on Jordan. The house canceled it this morning. Called it a scheduling thing. Our exchange with them on the twenty-second is—” he checked the pad “—*under review.* Drew told me that at three. I asked what under review means. He said it means dead.” Teo put the pad down. “That’s what I got. That’s all of it.”" },
    { t: 'p', text: "The table was looking at Wes now. Not hard. Just looking, the way you look at the one person in a room who was in the car." },
    { t: 'p', text: "He put the fork down." },
    { t: 'p', text: "“Kelsey told the truth about what she saw,” he said. “She just didn’t understand it.”" },
    { t: 'p', text: "Teo did not write it down. He looked at it for a second, as if it were a number he would check again in the dark, and then he picked up his own fork for the first time and started to eat." },
    { t: 'p', text: "“That’s generous,” Rhett said, from the kitchen door, with a plate." },
    { t: 'p', text: "It was not generous. Wes knew exactly what it cost and who it charged: he would not say that she was right, because of who it would convict if he did, and he had found a sentence that let him not say it and sound kind." },
    { t: 'set', fx: { flag: { publicLine: true } } },
    { t: 'p', text: "Sully, from the stairs, said nothing at all. Owen passed him the bread again, though he had not finished the first piece." }
  ],
  next: 'streisand'
});
