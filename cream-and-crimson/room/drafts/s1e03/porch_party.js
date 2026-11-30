PART('porch_party', {
  title: "Nobody’s Watching",
  location: "The Phi Lambda Nu porch · North Jordan Avenue",
  time: "Sat Sep 19, 2009 · 10:55 PM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Rhett Strand’s rush party was the only one on North Jordan where nobody was checking a list. There were Christmas lights on the porch in September and a keg in a canoe on the lawn. Herman B was wearing a bow tie, and bearing it. Out of the open windows came MGMT, the one with the kids in it." },
    { t: 'p', text: "Wes had been there since ten, as a rushee, at the rail, with a post at his back. From the rail you could see Zeta: the portico, the floodlights on their timer, the porch swing. At 10:55 he saw an arm on that swing change what it was doing. He saw two people stand. He saw the arm begin to steer, and he saw a girl’s hand come out, in no hurry, and find the porch rail." },
    { t: 'p', text: "He looked away. He had agreed to a rule about that. It was a rule about asking, and he applied it to looking, and Sully was handing him a cup." },
    { t: 'p', text: "“Drink that,” Sully said. “You look like a guy they hired to guard the porch.”" },
    { t: 'p', text: "Dani came up the walk at 11:12, off a desk shift, in the track shirt and his lanyard, with long sleeves under the shirt on a warm night. She caught him noticing the sleeves. She gave him one look, which said *yes, and shut up*, and that was the whole conversation." },
    { t: 'if', cond: "f.warsaw === 'quiet'", then: [
      { t: 'p', text: "It was their first Saturday since the lobby. She had been done being mad since eight o’clock Monday. She still checked his face on the way up the steps, to see which boy she was walking toward." }
    ], else: [
      { t: 'if', cond: "f.warsaw === 'ray'", then: [
        { t: 'p', text: "Her father had told her about the loading dock on Sunday, by phone. She had not hit Wes for it yet. He understood that it was scheduled." }
      ], else: [
        { t: 'p', text: "She came up the steps like a girl with a claim. Since a lobby, and one word in it, she had arrived at him that way." }
      ] }
    ] },
    { t: 'p', text: "Then she met Lambda Nu, and won it in four minutes. She beat Drew at flip cup and told him it was a fiduciary thing. She called Colin “Professor,” and Colin, who had waited four years for somebody to, looked at Wes with open gratitude. She told Brick his whistle was a cry for help. Brick laughed until he had to hold on to the canoe." },
    { t: 'p', text: "Tack was on the rail with his seeds, watching her work. “That one says what she means,” he said. “You’ll want to hang on to that sound.”" },
    { t: 'p', text: "Tack had gone back to his seeds." },
    { t: 'if', cond: "f.daniDefined === 'yes'", then: [
      { t: 'p', text: "“This is Dani,” Wes told the house. “My girlfriend.”" },
      { t: 'p', text: "He had never said it out loud. It came out level. She elbowed him under the ribs, hard, pleased. “He’s on the desk schedule,” she told Colin. “I own his Saturdays.”" }
    ], else: [
      { t: 'if', cond: "f.daniDefined === 'asked'", then: [
        { t: 'p', text: "“This is Dani,” Wes told the house." },
        { t: 'p', text: "“I’m his till it isn’t fun,” Dani said, and shook Colin’s hand like a woman closing on a property. “So far it’s fun.”" }
      ], else: [
        { t: 'if', cond: "f.daniDefined === 'honest'", then: [
          { t: 'p', text: "“This is Dani,” Wes told the house. *I don’t know yet,* he did not say. He had said it to her, once, and once was the deal." },
          { t: 'p', text: "“Dani. Desk. Still deciding,” Dani said, and shook Colin’s hand like a woman reading a lease." }
        ], else: [
          { t: 'p', text: "“This is Dani,” Wes told the house." },
          { t: 'p', text: "She waited half a beat, in case there was more of the sentence. There wasn’t. She finished it herself. “From the desk.”" }
        ] }
      ] }
    ] },
    { t: 'p', text: "He had been careful not to watch the far curb, where a wax jacket and three girls had stood in conference since about a quarter past. At 11:20 Caroline Whitlock came up the walk with them. Bernie, in the Forest Park hoodie, with the face of someone who had Mass at nine. Ruth Ann, to whom a stranger had handed a Mike’s Hard Lemonade, carrying it like a specimen. And one he didn’t know, in Doc Martens, with a bleach stripe and a ring through her nose, grinning like a prisoner on a day pass." },
    { t: 'p', text: "Caroline had the wax jacket on, and a cream sweater, and the pearls." },
    { t: 'p', text: "“Lake Forest!” Rhett stood on the top step with his arms out and champagne in a Solo cup. “You came to the only good house.”" },
    { t: 'p', text: "She gave him the silver smile. Then Wes watched her look for someone on the porch, and find him, and not come over. It took less than a second. Rhett’s eyebrows did what they had done on Dunn Meadow. He looked at Wes; he looked into his cup; he drank, which in Rhett was a vow of silence." },
    { t: 'p', text: "The two quickest people on the porch found each other inside a minute, at the canoe. Phoenix was on. Wes had known it would happen the way you know about weather." },
    { t: 'p', text: "“Hostage video,” Dani said." },
    { t: 'p', text: "“Miss Castellano.” It was real delight; he could tell the difference now. “I’ve been using it. With attribution.”" },
    { t: 'p', text: "“You better.”" },
    { t: 'p', text: "“I say ‘a source at the front desk.’”" },
    { t: 'p', text: "“I *am* the front desk.”" },
    { t: 'p', text: "Then Caroline asked three questions, three deep: Merrillville; mock trial; what, precisely, a second chair does. Dani answered all three, with exhibits. And then, because nobody interviews Dani Castellano:" },
    { t: 'p', text: "“You do that to everybody? The thing where I talk and you nod and I leave knowing nothing?”" },
    { t: 'p', text: "The cheek. “Most people don’t notice until the car.”" },
    { t: 'p', text: "“I work a desk. I watch people sign their names all day. You sign like you’re checking in somewhere you own.”" },
    { t: 'p', text: "Caroline laughed, the silver one, with something real under the plate. Caroline liked her. It was the best conversation either of them had had with another woman all month, and Wes stood next to it with a cup in his hand and nothing to carry." },
    { t: 'p', text: "Then Dani hooked two fingers through his belt loop, without looking, the way you hold on to a cart at Kroger. Caroline’s eyes went to the fingers, and to the lanyard, and came up." },
    { t: 'p', text: "“It’s lovely to see you both,” she said." },
    { t: 'p', text: "It was the first sentence all night that sounded like a hostage video. Dani heard it. She did not let go of the cart." },
    { t: 'p', text: "“You too,” Dani said. “No, I mean it. That’s what’s weird. I actually mean it.”" },
    { t: 'p', text: "Caroline knew it. He watched her know it, and incline her head, as you do to a better hand." },
    { t: 'p', text: "Ruth Ann had taken one sip." },
    { t: 'p', text: "“It tastes like a cleaning product that’s lying to me.” She considered the bottle. “I was given one at a football game. I thought I might have been unfair to it. I wasn’t.”" },
    { t: 'p', text: "He took it out of her hand and got her a Coke from Tack’s cooler. When he came back he stood where he happened to be, which was between her and the steps down to the dark lawn, and did not make it a thing." },
    { t: 'if', cond: "has('askedRuthAnn')", then: [
      { t: 'p', text: "“You asked me on a lawn what I’d rather,” Ruth Ann said. “Nobody asks me that. I’m still a little afraid of you. I thought you should have a current reading.”" }
    ], else: [
      { t: 'p', text: "“I’m still a little afraid of you,” Ruth Ann said. “I thought you should have a current reading.”" }
    ] },
    { t: 'p', text: "“Thank you.”" },
    { t: 'p', text: "“It’s less than it was. You fetched a Coke.”" },
    { t: 'p', text: "Tack had watched all of it from the rail. He gave Wes one nod, about the size of a seed." },
    { t: 'set', fx: { stat: { 'ruthann.bond': 1, 'tack.bond': 1 } } },
    { t: 'p', text: "Inside, the girl in the Docs had found the grand piano that nobody in the house could play, and could play it. Four bars of something Polish and sad. Then “Paparazzi,” as a polka. Rhett put his hand on his heart. “*Who* are you?” “Kasia. Kokomo.” “Marry me, Kokomo. It would be a scandal on both sides.”" },
    { t: 'p', text: "Bernie was on the rail with her hood up, as expressive as a mailbox. “I had a whole speech about your microwave,” she said. “Then I remembered I’m scared of you. Then I remembered I’m more scared of the microwave on three.”" },
    { t: 'p', text: "Sully laughed. It came half a beat late again, like sound across a lake. Nobody else had a watch on it." },
    { t: 'p', text: "At 12:31 Dani was inside destroying Drew a second time, and Caroline was at the far end of the porch, down on her heels, with Herman B’s ears in her hands. He went along the boards to her. Zeta’s floodlights were behind her head." },
    { t: 'p', text: "“Whitlock.”" },
    { t: 'p', text: "“Kincaid.” She didn’t get up. She was addressing the dog. “So this is the dog house. He’s wearing a tie.”" },
    { t: 'p', text: "“It’s a rush event.”" },
    { t: 'p', text: "“He’s better dressed than anyone on my side of the street.”" },
    { t: 'p', text: "“Which fraternity?”" },
    { t: 'p', text: "“I haven’t decided.”" },
    { t: 'p', text: "“You came across the street.”" },
    { t: 'if', cond: "has('pokerNight')", then: [
      { t: 'p', text: "“I was sent. Reid says you owe him a rematch.”" }
    ], else: [
      { t: 'p', text: "“I was sent. Reid says you owe him a Wednesday.”" }
    ] },
    { t: 'p', text: "She delivered it like a parcel left with a neighbor. He signed for it and asked nothing. He was getting good at rule four. He did not enjoy being good at it." },
    { t: 'p', text: "“She’s very quick,” Caroline told the ears. “I said so in a parking lot. I’d like it noted that I said it first.”" },
    { t: 'p', text: "“It’s noted.”" },
    { t: 'p', text: "“You note things now.”" },
    { t: 'p', text: "“I had a teacher.”" },
    { t: 'p', text: "That got the corner of her mouth, and she took it back at once, like a hand off a stove." },
    { t: 'p', text: "“I barely saw her tonight.” And then, bright, and exact: “She arrived at eleven-twelve. She’s had a hand on you since eleven-sixteen. I only mention it because I wasn’t looking.”" },
    { t: 'p', text: "He knew her tells by now. The cheek. The minute. She had just given him two of the second, and the cheek was in so far it changed the shape of her mouth. He looked at her, and she looked up from the dog and watched him know." },
    { t: 'p', text: "Neither of them said anything about it. There were thirty inches of porch between them, and a basset-lab in a bow tie, who had the only clean conscience at that end of the house." },
    { t: 'p', text: "“It’s night,” he said." },
    { t: 'p', text: "It was the line that opened the game. She had built the thing it opened, and in three and a half weeks she had never once failed to have a question." },
    { t: 'p', text: "“I find I have nothing to ask you,” Caroline said. The cheek, deep." },
    { t: 'choice', id: 'e3m7_withheld', style: 'dialogue', prompt: "“I find I have nothing to ask you.”", options: [
      { tag: 'Call it', text: "“You always have a question.”",
        fx: { stat: { 'caroline.tension': 1, 'caroline.trust': -1 }, flag: { withheld: 'called' }, log: "Told Caroline she always had a question." },
        blocks: [
          { t: 'p', text: "“You always have a question.”" },
          { t: 'p', text: "“Then I have one I’m not asking. That’s allowed. I checked the rules. I wrote them.”" },
          { t: 'p', text: "“Is that what happened to the file? It got updated?”" },
          { t: 'p', text: "Her chin came up. “That was clerical.”" },
          { t: 'p', text: "“It said *which was his.*”" },
          { t: 'p', text: "A pause, about the width of a semicolon." },
          { t: 'p', text: "“…Clerical,” said Caroline Whitlock, to a dog." }
        ] },
      { tag: 'Surrender', text: "“Okay.”",
        fx: { stat: { 'caroline.trust': 1 }, flag: { withheld: 'okay' }, log: "Let Caroline keep her question." },
        blocks: [
          { t: 'p', text: "“Okay.”" },
          { t: 'if', cond: "f.leak === 'passed'", then: [
            { t: 'p', text: "The surrender one. That made twice in a week. Her face did something complicated." }
          ], else: [
            { t: 'p', text: "It was the surrender one. She had not heard it from him before. Her face did something complicated." }
          ] },
          { t: 'p', text: "“Stop being *decent* at me, Kincaid, I’m trying to—”" },
          { t: 'p', text: "She stopped. She let go of the dog’s ears, one and then the other, as if they had been evidence." },
          { t: 'p', text: "“Good night,” she said, although she stayed another nineteen minutes." }
        ] },
      { tag: 'Bank it', text: "“Then I’ll hold yours. You’re owed one.”",
        fx: { stat: { 'caroline.bond': 1 }, flag: { withheld: 'banked', owedQuestion: true }, log: "Banked a question for Caroline." },
        blocks: [
          { t: 'p', text: "“Then I’ll hold yours. You’re owed one.”" },
          { t: 'p', text: "“That isn’t in the rules.”" },
          { t: 'p', text: "“You’d have left loopholes.”" },
          { t: 'p', text: "It was her own line, off a lawn in August, handed back with the tag on. She almost honked. He watched it get as far as her shoulders, and he watched her decline to give him that tonight." },
          { t: 'p', text: "“…One. Banked.” She turned an ear inside out and put it right again. “It accrues nothing.”" }
        ] }
    ] },
    { t: 'if', cond: "s['caroline.tension'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.tension': 10 } } } ] },
    { t: 'if', cond: "s['caroline.trust'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.trust': 10 } } } ] },
    { t: 'if', cond: "s['caroline.bond'] > 10", then: [ { t: 'set', fx: { setStat: { 'caroline.bond': 10 } } } ] },
    { t: 'p', text: "She left at 12:50, with Bernie and Ruth Ann; Kokomo stayed with the piano. Robyn was on by then, the one about every heartbeat. From the top step, at public width:" },
    { t: 'p', text: "“Kincaid.”" },
    { t: 'p', text: "He tapped the porch post twice. “Whitlock.”" },
    { t: 'p', text: "Dani came out with a cup and a victory, and watched the three of them go down the walk." },
    { t: 'p', text: "“Your friend left.”" },
    { t: 'p', text: "“Yeah.”" },
    { t: 'p', text: "“She says goodbye to you like she’s hanging up a phone.”" },
    { t: 'p', text: "She gave him a long look. She did not say *observant.* She had said it once, and Dani Castellano did not repeat herself for free. She put her cup of ice in his hand and went back in." },
    { t: 'p', text: "Across Jordan, under Zeta’s floodlight, a platinum head was turned this way. Wes did not see it. He was looking at the ice." }
  ],
  next: 'tea_one'
});
