PART('stairwell', {
  title: "The Third-Floor Landing",
  location: "Briscoe Quad · the north stairs, the landing at three; the dock",
  time: "Fri Oct 9, 2009 · 5:12 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'if', cond: "has('stayedOver')", then: [
      { t: 'set', fx: { flag: { daniWrittenUp: true } } },
      { t: 'p', text: "He woke to his name." },
      { t: 'p', text: "It was not loud. It came up a stairwell and through a fire door, and it was in a voice he had never heard Isaiah Booker use. Isaiah had a voice for the pulpit and one for the press. There was no one in this one but Wes." },
      { t: 'p', text: "“WES.”" },
      { t: 'p', text: "Then it came again, and with it the flat of a hand slamming a door, two floors down." },
      { t: 'p', text: "He was on the wall side. He went over her. He had the jeans on before he was awake, and his boots in his hand, not on his feet, and the watch said eighteen past five. Six minutes ago a man with a basketball had started down the north stairs without him. Dani was up on an elbow in the dark, with her hair over one eye. “What—”" },
      { t: 'p', text: "He was through the door. The fifth-floor hall, barefoot. Kristen’s door opened as he passed it, and he did not turn his head. The stairwell was colder than the hall, and the steps had grit on them. He took the flights the way he used to block the plate, low and all at once." },
      { t: 'p', text: "Isaiah was on the landing at four. He was bent over with one hand on the rail, and the other hand was pointing down the well. He was gray at the mouth. He had come *up* a flight to shout, because his roommate was not on the stairs." },
      { t: 'p', text: "“Three. He’s on three. I didn’t— I don’t know how to—”" },
      { t: 'p', text: "“Don’t run,” Wes said, going by him. “Wake Naveen. He’ll know which door they come to. Walk.”" },
      { t: 'p', text: "Dani was behind him, in his gray shirt, before he reached the turn. Below them a basketball sat against the radiator, where Isaiah had put it down." }
    ], else: [
      { t: 'p', text: "“Three mornings,” Isaiah said." },
      { t: 'p', text: "He said it on the fourth-floor landing, the way other people say grace. He had the ball in his left hand, and their breath was showing. They were late. Wes had slept through the 5:10, which had never happened, and Isaiah had let him have six minutes before he knocked twice on the rail of the bunk. Wes had come down the ladder in the jeans he went up it in. Nobody had waited on him in twenty-five mornings. He had not known what to do with it, and so he had said nothing and found his boots." },
      { t: 'p', text: "The door eased shut on its closer. One tap of the ball on the turn between four and three. Isaiah did not look at the rail there. Wes watched the back of his neck, and his color, and hated that he knew what good looked like. It was good. Through the window on the turn he could see the lot under its lights, and the Accord in its space, and nobody." },
      { t: 'p', text: "Isaiah was a half-flight ahead. Six steps above the landing at three he stopped." },
      { t: 'p', text: "Wes looked at his hand first. It was not on the rail. He was not gray. He was only looking down, at something past the last stair, and he did not say anything. Isaiah Booker had a word for every occasion. Wes had never seen him without one." },
      { t: 'p', text: "He bent and put the ball down on the step, with care, as you put a thing down in a church. It did not stay. It went down six stairs by itself, one at a time, and rolled across the linoleum and stopped against the radiator." },
      { t: 'p', text: "That was the sound." },
      { t: 'p', text: "He went past Isaiah without touching him." }
    ] },

    { t: 'p', text: "A boy lay on his side on the linoleum, under the window." },
    { t: 'p', text: "*Somebody put him like this.*" },
    { t: 'p', text: "Wes saw that before he saw who it was. The top knee was bent. The chin was tipped. Under the head there was a navy sweatshirt, inside out, folded. It was how you left a person you intended to live." },
    { t: 'p', text: "Then the rest of it. A white shirt, and a green tie with no knot left in it. Freckles. It was the kid from the laundry room: Owen Renner, Batesville, whose door was forty feet away, with QUARANTINE on the whiteboard. He was gray in the face. His lips were the wrong color. There was blood in the hair above his ear, dried dark, hours old, and vomit down the white shirt. He was breathing. Each breath had a wet catch in it, and after it there was a gap, and the gaps were long." },
    { t: 'p', text: "Wes was on his knees. His hands knew what to do, because Hannah Reyes had taught them. She was sixteen then, on the carpet in her parents’ basement, with a Red Cross card on the line, and she had bossed him through it nine times. *Stay with him. Don’t let go of the head. Make the call.*" },
    { t: 'p', text: "She had set his hands herself, that night, with her own. One went behind the skull and the other along the jaw. They went there now." },
    { t: 'p', text: "The phone was already at his ear, held there with a shoulder. He had not chosen to do it. His thumb had done it." },
    { t: 'p', text: "He put two fingers under the jaw. A pulse, fast and thin. He turned his left wrist over. On Tuesday a lawn had laughed at that watch. It was his grandfather’s, and it had a second hand, and it said 5:20." },
    { t: 'p', text: "He counted breaths against it, once around. Six. One of the gaps ran eleven seconds. He counted that too. He kept the head. The linoleum was cold through the knees of his jeans. Under everything else, the boy smelled of dryer sheets." },
    { t: 'p', text: "“Briscoe Quad, north tower, the stairwell, third-floor landing. Male, eighteen, unconscious, breathing, six a minute. He’s vomited. There’s a head wound and it’s old.” A question. “I don’t know. I found him.” Another. “Yes, ma’am. I’m not moving him.” Another. “Kincaid.”" },
    { t: 'p', text: "She was calm, and she did not hurry him. He would have done anything she said. What she said was to stay on the line, and to tell her each time the boy took a breath." },
    { t: 'p', text: "“Now,” Wes said. He waited. “…Now.”" },
    { t: 'if', cond: "has('stayedOver')", then: [
      { t: 'p', text: "“Dani. The fire doors. All three floors. Prop them.”" },
      { t: 'p', text: "She went without a word, fast, in bare feet. She was the desk girl; she knew what a stair chair needed. He heard the wedges go in below him, one floor and then the next. Then Naveen came down past the landing in a Threadless shirt and did not stop. He had been a townie eighteen years." }
    ], else: [
      { t: 'p', text: "“Isaiah. Don’t run. Go up to four and wake Naveen. He’ll know which door they come to.”" },
      { t: 'p', text: "It was a job. It was the one thing he was good at handing out, and it was all that was holding him. Isaiah went up, walking. Ninety seconds later Naveen came down past the landing in a Threadless shirt, kicking the wedge under the fire door on three as he went. He did not stop. He had been a townie eighteen years." }
    ] },
    { t: 'p', text: "“North dock,” Naveen said, from the flight below. “They always go to the wrong door at Briscoe.”" },
    { t: 'p', text: "Owen’s right hand lay open on the floor. There was writing in the palm, in black Sharpie that had run a little." },
    { t: 'beat', text: "XIV" },
    { t: 'p', text: "Fourteen. His father’s number. *That’s a thing they do for legacies. I think it’s nice.*" },
    { t: 'if', cond: "f.owen === 'quit'", then: [
      { t: 'p', text: "*You know you can quit. Any day.* He heard his own sentence, there on the landing, and then the answer to it. *It’s the one thing of his I get to do.*" }
    ] },
    { t: 'if', cond: "f.owen === 'joke'", then: [
      { t: 'p', text: "He remembered the laugh. It had been high, and not embarrassed, and there had been a sock on one hand." }
    ] },
    { t: 'choice', id: 'e5m6_owen', style: 'dialogue', prompt: "*He can’t hear it.*", options: [
      { tag: 'Name', text: "Say his name. Keep saying it.",
        fx: { stat: { 'owen.trust': 1 }, log: "Said his name on the landing." },
        blocks: [
          { t: 'p', text: "“Owen. Owen. It’s Wes. From the laundry room. Owen.”" },
          { t: 'p', text: "Nothing in the face answered. He said it again. He said it on the breaths and he said it through the gaps, so that there was a name in the air each time one of them ended." }
        ] },
      { tag: 'Count', text: "Count out loud, so there’s a voice.",
        fx: { log: "Counted out loud on the landing." },
        blocks: [
          { t: 'p', text: "“…four. Five. Come on. Six.”" },
          { t: 'p', text: "He counted the breaths as they came, and he counted the seconds between them. He had no reason to think that numbers were worse than a name. It was a voice, and it was in the stairwell with him." }
        ] },
      { tag: 'Truth', text: "Tell him the truth.",
        fx: { log: "Told him the truth on the landing." },
        blocks: [
          { t: 'p', text: "“They’re coming. I called. I’m not letting go of your head.”" },
          { t: 'p', text: "It was everything he knew for certain. He said it twice more, in the same order, like a statement being read back." }
        ] }
    ] },
    { t: 'p', text: "The fire door on three stood open now. Six feet beyond it the door of the lounge was propped as well, and the television in its cage was on. It was on all night on every floor, to nobody. A woman at a desk was speaking." },
    { t: 'p', text: "*…the Norwegian Nobel Committee, in Oslo, in a decision that has stunned… to President Barack Obama, for what the committee called his extraordinary efforts…*" },
    { t: 'p', text: "The light from it went blue, then white, then blue on the linoleum. Nobody was in the room. Wes heard it as you hear a neighbor’s radio. He was counting." },
    { t: 'p', text: "He counted another minute. Seven. Then one with five in it. The radiator ticked. The window had the lot in it, and it was as dark as it had been at midnight. He said *now* into the phone each time, and each time she said, “Good. I’ve got you.”" },
    { t: 'p', text: "A campus officer came up the stairs first, one hand on his radio. He stood back from the boy and asked Wes his name, and nothing else." },
    { t: 'p', text: "A siren on Fee Lane, and then under the window." },
    { t: 'card', kind: 'time', text: "5:31 AM" },
    { t: 'p', text: "There were two paramedics and a stair chair. They were quick, and they were not in a hurry. One of them took the head from him. His hands did not want to give it up, and he had to tell them to." },
    { t: 'p', text: "“How long’s he been down?”" },
    { t: 'p', text: "“I don’t know.”" },
    { t: 'p', text: "“Who put him on his side?”" },
    { t: 'p', text: "“He was like that.”" },
    { t: 'p', text: "One medic looked at the other. A gloved thumb parted the hair above the ear. “That’s not new.” A penlight went into one eye, and then the other, and back to the first. The two of them said three words to each other that Wes did not have. Then there was a collar around the neck, and it had taken about as long as a shoe." },
    { t: 'p', text: "They turned out his pockets for a name. There was a student ID. There was a bid card, gone soft, in green ink in a large hand: *Tell Julie we’ve got him.*" },
    { t: 'if', cond: "f.owen === 'room'", then: [
      { t: 'p', text: "And there was a square of cardboard, torn from the top of a dryer-sheet box. *KINCAID, 4 North. If anything.* The medic read it, and looked up at the name he had just been given." },
      { t: 'p', text: "Wes took it back out of the man’s hand. It was his own handwriting. It had been downstairs the whole time. He did not know where to put it." }
    ] },
    { t: 'p', text: "They put a mask on him and one of them worked the bag. They strapped him in the chair and carried him down three flights, because there was a sign on the elevator." },
    { t: 'p', text: "In the doorway on three stood Sully, in lineup shorts, back from somewhere, and Teo. Teo had put his back to the wall, to be out of the way of the chair. Lincoln was there too. The Nikon hung on its strap against his chest, and both his hands were at his sides. He did not lift it." },
    { t: 'if', cond: "has('stayedOver')", then: [
      { t: 'p', text: "Dani had stood at the head of the flight the whole time, where he could see her feet. She had not said his name once." }
    ] },
    { t: 'card', kind: 'location', text: "The north dock" },
    { t: 'p', text: "They had him in the back of the ambulance, under its light, and it did not leave. One door stood open. It was full dark and thirty-eight degrees, and Naveen stood in the fire lane in a T-shirt with his arms still half up. Lincoln said, to no one, “I did not take a picture. I want this known.” It wasn’t a bit. Nobody answered him." },
    { t: 'if', cond: "has('stayedOver')", then: [
      { t: 'p', text: "Wes had his boots on. There was a Bears fleece around his shoulders, and he had not felt either arrive." }
    ] },
    { t: 'p', text: "He had a stranger’s vomit on the thighs of his jeans. He had a navy sweatshirt in his hands, and he did not remember picking it up." },
    { t: 'if', cond: "has('stayedOver')", then: [
      { t: 'p', text: "Isaiah was inside the door, on the bottom step of the north stairs. He had not run. He had climbed one flight, to shout. The ball was beside him. He had one hand on the rail." }
    ], else: [
      { t: 'p', text: "Isaiah was inside the door, on the bottom step of the north stairs. He had not run. He had walked up a flight and down four, as told. The ball was beside him. He had one hand on the rail." }
    ] },
    { t: 'p', text: "He was gray at the mouth. His lips were moving. *One. Two. Three.*" },
    { t: 'p', text: "He looked up, and he saw Wes see it. In September, on these stairs, he had put up a palm and said *don’t.* He didn’t say it now. He just looked." },
    { t: 'choice', id: 'e5c6_isaiah', style: 'action', prompt: "*{{ f['isaiah.heart'] === 'asked' ? 'On Sunday you asked him what he wanted.' : 'You have never asked him what he wants.' }}*", options: [
      { tag: 'Keep the deal', text: "Sit down next to him. Count it with him. Out loud.",
        fx: { stat: { 'isaiah.bond': 2, 'wes.temperFloor': 1 }, flag: { isaiahFri: 'counted' }, log: "Friday, 5:20 a.m. The north stairs." },
        blocks: [
          { t: 'p', text: "Wes sat down on the step. He put the sweatshirt on his knee and looked at the watch, because it was what he had." },
          { t: 'p', text: "“One,” he said." },
          { t: 'p', text: "Isaiah’s mouth had been going without any sound. Now there was sound in it. “Two.”" },
          { t: 'p', text: "“Three.”" },
          { t: 'p', text: "They did it again. On the third time through, the color came back into his mouth from the corners, slowly, and the hand on the rail opened." },
          { t: 'p', text: "“Monday,” Isaiah said, to the stairs." },
          { t: 'p', text: "“Tuesday at ten,” Wes said." },
          { t: 'p', text: "“…Yeah.”" },
          { t: 'p', text: "He did not go shoot. It was the first morning since September fourteenth." }
        ] },
      { tag: 'Stop', text: "“Stop.” Only that.",
        fx: { stat: { 'wes.asks': 1 }, flag: { isaiahFri: 'stop' }, log: "Friday, 5:20 a.m. The north stairs." },
        blocks: [
          { t: 'p', text: "“Stop,” Wes said." },
          { t: 'if', cond: "f['isaiah.heart'] === 'asked'", then: [
            { t: 'p', text: "It was the word they had agreed on, Sunday, over a shoe. He said only that." },
            { t: 'p', text: "Isaiah shut his eyes. “I heard it.” A long breath went in and came out. “I said I’d hear it. I’m hearing it. I ain’t shooting today. That’s what you get.”" },
            { t: 'p', text: "It was enough. It was what had been promised. They both knew it was a word that could be used once." }
          ], else: [
            { t: 'p', text: "They had never agreed on a word. He said that one, and only that." },
            { t: 'p', text: "Isaiah shut his eyes. “I heard it.” A long breath went in and came out. “I ain’t shooting today. That’s what you get. Don’t ask me for Monday.”" },
            { t: 'p', text: "It was enough. They both knew it was a word that could be used once." }
          ] }
        ] },
      { tag: 'Carry', text: "Say nothing. Take the ball off the stairs and carry it up for him.",
        fx: { stat: { 'isaiah.bond': -1, 'wes.want': -1 }, flag: { isaiahFri: 'carried' }, log: "Friday, 5:20 a.m. The north stairs." },
        blocks: [
          { t: 'p', text: "Wes picked the ball up off the step. He got it under the arm with the sweatshirt and put a foot on the stair." },
          { t: 'p', text: "“Don’t do that.”" },
          { t: 'p', text: "He stopped." },
          { t: 'if', cond: "f['isaiah.heart'] === 'asked'", then: [
            { t: 'p', text: "“Don’t *carry* it. You asked me Sunday. Ask me now.”" }
          ], else: [
            { t: 'p', text: "“Don’t *carry* it. You want to know a thing, you ask me.”" }
          ] },
          { t: 'p', text: "He had been useful since 5:20. It had got into his hands, and they had gone on with it. Isaiah had seen where they were going, and he had said so." },
          { t: 'p', text: "Wes put the ball back on the step. He did not have the question. Isaiah watched him not have it, with the count still going in his mouth, until it stopped." }
        ] }
    ] },
    { t: 'p', text: "The dock again. It was 5:52. He had the phone in his hand, and he did not know how long it had been there." },
    { t: 'if', cond: "has('hasDesk')", then: [
      { t: 'if', cond: "has('stayedOver')", then: [
        { t: 'p', text: "On it, from 11:57, was the desk. *The desk is sitting up with a friend. It will close when she does.* He had been asleep on the fifth floor when it came in." }
      ], else: [
        { t: 'p', text: "On it, from 11:57, was the desk, which had been sitting up with a friend. He had read that twice already, on the other side of the night." }
      ] }
    ] },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'nora', items: [
      { from: 'nora', text: "teddy says tell isaiah monday. he made a sign.", time: 'Thu 11:12 PM' }
    ] },
    { t: 'p', text: "He did not answer either one. Below them was the list. Dani. Hannah. Dad." },
    { t: 'choice', id: 'e5c7_call', style: 'phone', prompt: "*It’s ten to six. His thumb is over a name.*", options: [
      { tag: 'Hannah', text: "Hannah.",
        fx: { stat: { 'hannah.bond': 2 }, flag: { sixAM: 'hannah' }, log: "Ten to six. Made a phone call." },
        goto: 'six_am_hannah' },
      { tag: 'First call', text: "CORRECTIONS DESK. Not a text.",
        cond: "has('hasDesk')",
        fx: { stat: { 'caroline.trust': 2 }, flag: { sixAM: 'caroline', firstCall: 'wes', carolineHeardLibrary: true }, log: "Ten to six. Made a phone call." },
        goto: 'six_am_caroline' },
      { tag: 'The surgeon', text: "Dad.",
        fx: { stat: { 'fatherSon': 1 }, flag: { sixAM: 'jim' }, log: "Ten to six. Made a phone call." },
        goto: 'six_am_jim' },
      { tag: 'Alone', text: "Put the phone back in his pocket.",
        fx: { stat: { 'wes.want': -2, 'wes.temperFloor': 1 }, flag: { sixAM: 'nobody' }, log: "Ten to six. Put the phone away." },
        goto: 'six_am_nobody' }
    ] }
  ]
});
