// S6E06 just_slept — "Just Slept" — TIER-1 ★ (sc 3; Group B; target ~1,700 canon path). Heat 0.
// Sun Oct 3, 2010, 7:50–8:40 AM. His room (third floor front), the front stairs, the porch.
// S6E06-2: "Huh. We just slept." in her voice, to the ceiling; that is the data she came for; she has NOT answered and says so ("I'm still thinking.").
// c4 s6e06c4_slept -> s6JustSlept (good|ask|dry); m4 s6e06m4_door -> s6e6FrontDoor (porch|stairs), separate versions per choice;
// m5 s6e06m5_report -> s6HannahSlept (true|false). piper.closer +1 (< 20); hannah.bond +1 (< 35) if sent.
// Carried: s6Caution === 'ask' adds one line; "fine" is his word from the car (s6CarTalk both), caught on purpose.
// KNOWLEDGE FIX vs the sheet: "Which knee?" is PIPER's question to Sully (Fri Oct 1, the porch), not Sully's bit, so Sully says "Coffee?".
//   Her "Huh." is her own (Oct 1, "Huh. Okay."); Sully's "Huh." after it is the joke; she claims it.
// Ceiling: a flat hand on his sternum, once. No kiss. "data" twice in the scene at most (once on the non-ask branches).
PART('just_slept', {
  title: "Just Slept",
  location: "Bloomington · Phi Lambda Nu, the third-floor front, the front stairs",
  time: 'Sun Oct 3, 2010 · 7:50 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He knew that he had slept before he knew where he was." },
    { t: 'p', text: "It was in his arms and legs, a heaviness he associated with being eleven. The light was coming in the front window over the porch roof, and it was well up the wall. He looked for his watch and remembered that it was on the sill. He worked it out from the light. He had been out seven hours, straight through, in his clothes. He had not done that since some time in August." },
    { t: 'p', text: "Piper was awake." },
    { t: 'p', text: "She had not moved from where she had gone down. She lay on her back on top of the covers by the wall, in the quarter-zip, with her hands folded on her stomach, and she was looking at the ceiling with her whole attention. He had seen her look like that at the station once, with the headphones on. She looked like somebody listening to a playback." },
    { t: 'p', text: "Nothing had happened. He went over it once to be sure, like a man patting his pockets. He had not kissed her, and she had not kissed him. At some point in the night he had turned onto his side, toward her, and that was all the ground anybody had taken. He was nineteen. He had gone to bed with a girl he had been going to bed with since April, and they had only slept, and what he mainly felt about it, lying there, was rested." },
    { t: 'p', text: "He did not say good morning. He had the idea that a take was running." },
    { t: 'p', text: "“Huh,” Piper said, to the ceiling." },
    { t: 'p', text: "The radiator knocked once. A door shut somewhere below them." },
    { t: 'p', text: "“We just slept.”" },
    { t: 'p', text: "Then she turned her head on the pillow and looked at him, from about ten inches, to see what his face did." },
    { t: 'choice', id: 's6e06c4_slept', style: 'dialogue', prompt: "*“Huh. We just slept.”*", options: [
      { tag: 'Truth', text: "“I slept. I don’t, usually.”",
        fx: { flag: { s6JustSlept: 'good' }, log: "Sun Oct 3. Piper woke up beside me and said, \"Huh. We just slept.\" I told her I'd slept, and that I usually don't." },
        blocks: [
          { t: 'p', text: "“I slept,” Wes said. His voice had the night still in it. “I don’t, usually.”" },
          { t: 'p', text: "“I know you don’t. You text at four.”" },
          { t: 'p', text: "He had not known that she kept track of the hours on his texts. He should have. She kept track of everything that had a time on it." },
          { t: 'p', text: "“Seven hours,” he said." },
          { t: 'p', text: "“I had you at seven and change. You went down about four minutes after I did, which I can’t prove.” She looked at the ceiling again. “So that’s the data. I’m not saying what it says.”" }
        ] },
      { tag: 'Ask', text: "“Is that the data?”",
        fx: { flag: { s6JustSlept: 'ask' }, log: "Sun Oct 3. Piper woke up beside me and said, \"Huh. We just slept.\" I asked if that was the data." },
        blocks: [
          { t: 'p', text: "“Is that the data?” Wes said." },
          { t: 'p', text: "“That’s the data.” She said it at once. Then she lifted one finger off her stomach, a small flag. “I didn’t say what it says.”" },
          { t: 'p', text: "“I didn’t ask what it says.”" },
          { t: 'p', text: "“You were about to. You leaned.” She put the finger back down. “You get one. That was it.”" }
        ] },
      { tag: 'Joke', text: "“You talked through the second quarter of your own sentence.”",
        fx: { flag: { s6JustSlept: 'dry' }, log: "Sun Oct 3. Piper woke up beside me and said, \"Huh. We just slept.\" I told her she'd fallen asleep in the middle of her own sentence." },
        blocks: [
          { t: 'p', text: "“You talked through the second quarter of your own sentence,” Wes said. “You were on your grandmother. You got as far as *allow*.”" },
          { t: 'p', text: "“I was allowed. It was my caution.” She was not embarrassed. She seemed interested, as though he had read her a lap time she had not known she had. “*Allow.* Huh. I never go out mid-word. I go out mid-argument, with a guy, on a couch, with the TV on.” She looked at the ceiling again. “So that’s the data. I’m not saying what it says.”" }
        ] }
    ] },
    { t: 'p', text: "She sat up. She did it in one motion, like somebody who had been awake for a while and had only been waiting for him to be a witness. On the way up she put her hand flat on his chest, on the breastbone, and pushed off it. It was the first time since the hall that she had touched him on purpose. The hand was warm, and it was there for one second. Then she was sitting on the edge of his bed with her back to him, hunting for her shoes with her feet." },
    { t: 'p', text: "He stayed where he was. His chest had the print of her hand on it and he let it fade by itself." },
    { t: 'p', text: "She got one shoe and bent over it. She talked while she tied it. She said things best when her hands had a job." },
    { t: 'p', text: "“I came to find out if there’s a you-and-me when that’s not on the schedule,” Piper said. “Okay? That’s all last night was. We’ve done this a dozen times, and I couldn’t have told you if you snore. You don’t. I didn’t know you had a desk.” She pulled the lace tight. “There’s something. I don’t know what it weighs.”" },
    { t: 'if', cond: "f.s6Caution === 'ask'", then: [
      { t: 'p', text: "She glanced back over her shoulder. “You asked what I was looking for. In the hall. That.”" }
    ] },
    { t: 'p', text: "“It was—” he began." },
    { t: 'p', text: "“And don’t tell me it was *fine*.” She did not turn around. “You used that one up. You told me in the car what you do with that word. I was listening.”" },
    { t: 'p', text: "He shut his mouth. He had in fact been going to say *good*. He did not think that would have done any better." },
    { t: 'p', text: "She found the other shoe under the desk chair and sat down on the chair, the right way around this time, to put it on. From there she could see him, and she looked at him squarely, with her elbows on her knees and the laces in her fingers." },
    { t: 'p', text: "“This isn’t my answer, Lambda,” she said. “Don’t write it down as one. You asked me a thing on Eighth Street, more or less, and I said I was thinking, and then I came over and ate pretzels with your whole house and fell asleep in your bed in my jeans. I know what that looks like. It looks like a yes with its shoes off. It isn’t one. It isn’t a no either. I’m still thinking.”" },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "“You’re good at that. *Okay.* You don’t push. Some of that’s manners, and some of it is you don’t need me to hurry, because of the other thing.” She said it without any heat. She said it like a tire pressure. “I know which is which about half the time. That’s part of what I’m thinking about.”" },
    { t: 'p', text: "She tied the shoe. He sat up against the headboard and found that there was nothing in what she had said for him to correct." },
    { t: 'if', cond: "(s['piper.closer'] || 0) < 20", then: [ { t: 'set', fx: { stat: { 'piper.closer': 1 } } } ] },
    { t: 'p', text: "She stood, and pulled the quarter-zip straight, and looked once more around the room in daylight: the nail, the photograph, the watch ticking on the sill. Then she looked at the door." },
    { t: 'p', text: "“You don’t have to walk me,” she said. “Head of the stairs is plenty. I know where the door is. I used it.”" },
    { t: 'choice', id: 's6e06m4_door', style: 'action', prompt: "She says the head of the stairs is plenty.", options: [
      { tag: 'Walk her down', text: "Walk her down the front stairs to the door anyway.",
        fx: { flag: { s6e6FrontDoor: 'porch' }, log: "Sun Oct 3. I walked Piper down the front stairs and out onto the porch at ten past eight." },
        blocks: [
          { t: 'p', text: "He got up and put his shoes on." },
          { t: 'p', text: "“I said plenty,” Piper said." },
          { t: 'p', text: "“I heard you. I’m going down for coffee. You happen to be on the way.”" },
          { t: 'p', text: "“That’s a pass under yellow,” she said, but she held the door for him." },
          { t: 'p', text: "They went down the front stairs together, three flights, in yesterday’s clothes. The house smelled of the fries, cold, and of somebody’s toast. On the second floor a shower was running. Nobody was on the stairs." },
          { t: 'p', text: "Sully was in the front hall. He had been up since five, and he stood by the mail table in a bathrobe the color of an old towel, with a mug in his hand and his bad knee locked. He looked at the two of them. They were fully dressed, at ten past eight on a Sunday morning, coming down the front of the house, and one of them had last been seen calling the Oregon game in the television room. He took all of it in. He looked for a long moment at Wes’s shirt, which had every button it had started with." },
          { t: 'p', text: "He said only, to her, “Coffee?”" },
          { t: 'p', text: "“No,” Piper said. “I slept.”" },
          { t: 'p', text: "Sully considered that. He lifted the mug an inch." },
          { t: 'p', text: "“Huh,” said Sully." },
          { t: 'p', text: "She pointed at him, with her whole arm, like an official. “That’s mine. I said it first.”" },
          { t: 'p', text: "“Said what?”" },
          { t: 'p', text: "“Ask him,” said Piper, and opened the front door herself." },
          { t: 'p', text: "The porch was cold and bright. The swing hung still. Jordan Avenue was empty from one end to the other, except for a man two houses up who was hosing something off a sidewalk. She stopped at the top of the steps and zipped the quarter-zip to her chin." },
          { t: 'p', text: "“I’ve got Kansas on at the house this afternoon,” she said. “Come by or don’t. It’s four hundred miles of left turns and I’ll be yelling.”" },
          { t: 'p', text: "“I’ve got calls. Sundays. My mother at two, and a guy at four who’ll know if I’m somewhere loud.”" },
          { t: 'p', text: "“Then don’t.” She was not put out. She seemed, if anything, to approve of a man with a schedule. “Monday I’m at the station. I’ll be around.”" },
          { t: 'p', text: "She went down the steps and down the front walk in full daylight, in front of the whole street, with her hands in her pockets. She did not hurry. She did not look back to see who had seen. He stood on the porch in his socks and looked up and down Jordan on her behalf. Nobody had seen. It was Sunday. The man with the hose did not raise his head." }
        ] },
      { tag: 'As she asks', text: "Stop at the head of the stairs, as she asks.",
        fx: { flag: { s6e6FrontDoor: 'stairs' }, log: "Sun Oct 3. I walked Piper to the head of the front stairs, as she asked, and she let herself out the front door." },
        blocks: [
          { t: 'p', text: "He walked her to the head of the stairs in his socks, and stopped there." },
          { t: 'p', text: "She noticed that he had stopped. She gave him the inch of chin. She put her hand on the banister where she had put it last night." },
          { t: 'p', text: "“I’ve got Kansas on at the house this afternoon,” she said. “Come by or don’t. It’s four hundred miles of left turns and I’ll be yelling.”" },
          { t: 'p', text: "“I’ve got calls. Sundays. My mother at two, and a guy at four who’ll know if I’m somewhere loud.”" },
          { t: 'p', text: "“Then don’t.” She was not put out. She seemed, if anything, to approve of a man with a schedule. “Monday I’m at the station. I’ll be around.”" },
          { t: 'p', text: "She went down. He stood at the rail and listened to the Chucks on the treads, three flights, unhurried. The house smelled of the fries, cold, and of somebody’s toast. Then her feet stopped in the front hall, and Sully’s voice came up the stairwell. Sully had been up since five. Wes knew without seeing it that he was standing by the mail table in the bathrobe the color of an old towel, with a mug, taking in a girl who was fully dressed at ten past eight on a Sunday and coming down the front of the house." },
          { t: 'p', text: "“Coffee?” Sully said." },
          { t: 'p', text: "“No. I slept.”" },
          { t: 'p', text: "There was a pause long enough to lift a mug in." },
          { t: 'p', text: "“Huh,” said Sully." },
          { t: 'p', text: "“That’s mine,” Piper said. “I said it first. Ask him.”" },
          { t: 'p', text: "The front door opened and shut. Wes went back into his room and stood at the window over the porch roof. She came out from under the roof and went down the front walk in full daylight, in front of the whole street, with her hands in her pockets. She did not hurry. She did not look back or up. He looked along Jordan on her behalf. A man two houses up was hosing something off a sidewalk, and he did not raise his head. Nobody had seen. It was Sunday." }
        ] }
    ] },
    { t: 'p', text: "He stood a while after she had turned the corner. He had brought girls out of this house in the dark by the trash cans, and that had felt like something to answer for. This one had gone out the front in the sun, and that had been nothing at all. It was the nothing that he could not get used to." },
    { t: 'p', text: "There was one person who got a sentence from him the morning after, plainly put, and who answered it or did not. He got the phone out and looked at Hannah’s thread. There was not much to report." },
    { t: 'choice', id: 's6e06m5_report', style: 'phone', app: 'sms', thread: 'hannah', time: 'Sun 8:36 AM', prompt: "Hannah gets a sentence the morning after. This morning there is not much of a sentence.", options: [
      { tag: 'Send it', text: "*speedway stayed over. we watched tv with the house and slept. that’s the whole report.*", sms: "speedway stayed over. we watched tv with the house and slept. that's the whole report.",
        fx: { flag: { s6HannahSlept: true }, log: "Sun Oct 3. I sent Hannah the report: Piper stayed over, we watched TV with the house and slept." },
        blocks: [
          { t: 'if', cond: "(s['hannah.bond'] || 0) < 35", then: [ { t: 'set', fx: { stat: { 'hannah.bond': 1 } } } ] },
          { t: 'p', text: "He read it over once before he sent it. It was the shortest one he had ever written her, and the only one he had not had to phrase. He sent it and went down for the coffee." }
        ] },
      { tag: 'Skip it', text: "Nothing happened. Send nothing.", noSend: true,
        fx: { flag: { s6HannahSlept: false }, log: "Sun Oct 3. I didn't send Hannah a report. Piper stayed over and we slept, and I kept that one." },
        blocks: [
          { t: 'p', text: "He typed four words of it and took them out. The reports were for nights when something had happened that she had a right to know. He had no form for a night when nothing had. He put the phone in his pocket. It was a strange one to keep." }
        ] }
    ] },
    { t: 'p', text: "The bed still had the two dents in it, side by side, on top of the covers. He left it like that. He put the Hamilton back on his wrist and it was still running." }
  ],
  next: 'watch_check'
});
