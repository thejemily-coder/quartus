// S4E09 four_seventeen — "A Good Seat" — Whitney — [X] heat 4, fun and sharp; one honest exchange; he does not stay.
// The Columbia Club, a fourth-floor room on the cathedral side. Sun Apr 18, 12:55–2:28 AM. Rejoins c9 (in | valet) inside 300 words:
// on the valet road she lays his valet ticket on the shut planner under the gold pen ("Collateral."); on both roads she hands him the
// ticket at the door. "Paparazzi" (title only) from the white laptop. She names her own reasons first (Mama would faint, with pride;
// Whitney 18 stated on the page; Wes 19). The navy on a hanger: "returned in the condition it was lent" (by whom: never said).
// She keeps score and cheats: "I'm not cheating, sugar, I'm arranging." Fast, standing, then the high bed; "Well, there it is."
// After: "Sugar. I watched you want to. I had the best seat in the house." / "Asking's how people find out you know." The planner
// stays shut; he sees it. c10 s4e9c10_leave (said | thanks | silent): leftWhitney on all. Leaving was the plan since Thursday;
// the call is not why he goes. "Drive careful, Wes." / "Tell your mother I liked the car." Seventh floor thought ONCE, at the
// stairwell door. NEVER: "Caroline"/"Caro" from Whitney; regret; a promise; Whitney hurt; the card; the planner's older column.
// Flags: whitneyNight, whitneyHonest, leftWhitney, s4e9Leave. Stats: whitney.interest +2 (cap 25).
PART('four_seventeen', {
  title: "A Good Seat",
  location: "The Columbia Club · the fourth floor, the cathedral side",
  time: 'Sun Apr 18, 2010 · 12:55 AM',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "Four-seventeen was at the far end of the corridor, past a housekeeping cart somebody had parked for the night with its towels folded into squares. The carpet was red and soft and swallowed their feet. Whitney had the key out before they got there, a real key on a brass tag with the number stamped into it, and she opened the door the way she opened everything, as if it had been expecting her." },
    { t: 'p', text: "It was a narrow room with a very high bed. Somebody a long time ago had decided a bed ought to be climbed into, and nobody since had argued. The window looked out at a wall of stone a few yards off, with a copper gutter running along it gone green, and above the gutter the bottom of one pointed window of the cathedral next door, dark. She had been right. It had no view of anything." },
    { t: 'p', text: "Her white laptop lay open on the dresser. On the little writing desk under the lamp sat the leather planner, shut, with the gold pen laid across it as straight as a ruler." },
    { t: 'if', cond: "f.s4e9Door === 'valet'", then: [
      { t: 'p', text: "Whitney went to the desk first. She reached two fingers down the front of the shell-colored silk, without hurry, took out his valet ticket, and laid it on the cover of the planner. Then she put the gold pen back across it to hold it down." },
      { t: 'p', text: "“Collateral,” she said." }
    ] },
    { t: 'if', cond: "f.s4e9Door !== 'valet'", then: [
      { t: 'p', text: "She dropped her evening bag on the desk beside the planner, and the other earring after it. It rang once on the leather and lay there." }
    ] },
    { t: 'p', text: "She woke the laptop with one finger and clicked something before she had taken off a single other thing. Out of the little speakers, thin and bright and much too small for itself, came “Paparazzi.” She turned it up two notches. Then she backed up to the bed and hitched herself onto the edge of it, which left her feet hanging clear of the carpet as if from a bar stool, and crossed her ankles, and looked at him." },
    { t: 'p', text: "“I’m going to tell you what I’m getting,” Whitney said, “so nobody’s confused.”" },
    { t: 'p', text: "He stood by the door with his hands at his sides and let her." },
    { t: 'p', text: "“I walked into that ballroom tonight with the boy everybody’s talking about. And every woman over forty in it looked at me like it was nineteen fifty-eight and I’d come in on a motorcycle.” She smiled, pleased with that. “And now I’d like to know what the fuss is. That’s all. That’s the whole list. I’m eighteen years old and I’ve got a room at the Columbia Club. Mama would faint. With pride.” She tipped her head. “What are you getting?”" },
    { t: 'p', text: "He thought about lying to her. It did not seem worth the trouble. She would only have filed the lie." },
    { t: 'p', text: "“I’m nineteen,” he said, “and I’m driving to my mother’s at two, like I told you Thursday. And I don’t want to be by myself for the hour before that. Not in general. This one.”" },
    { t: 'p', text: "Whitney considered it, the way she had looked at the menu at dinner. “Well,” she said. “That’s honest. That’ll do.” She held out one hand, palm up, and crooked two fingers. “Come here and let me have the navy.”" },
    { t: 'card', kind: 'time', text: "1:02 AM" },
    { t: 'p', text: "She undressed him the way her mother probably went through an estate sale. She did it in order, item by item, and she had an opinion on everything. The blazer came first. She slid it off his shoulders from where she sat, got down off the bed, took a wooden hanger out of the wardrobe, and hung the navy on it. She buttoned the one button, squared the shoulders, and hooked it on the wardrobe door, where it hung facing the room like a third person." },
    { t: 'p', text: "“I want it returned in the condition it was lent,” she said." },
    { t: 'p', text: "“Lent by who?”" },
    { t: 'p', text: "“Sugar. I’m a *lady.*” She came back and started on his tie. “That’s one to nothing.”" },
    { t: 'p', text: "“For what?”" },
    { t: 'p', text: "“The jacket. I got it off without your noticing. You were looking at the hanger.” The tie came loose in one pull and she dropped it over the lamp. “That’s two.”" },
    { t: 'p', text: "He reached round behind her and found the zipper of the shell-colored dress, a long one, and took it all the way down her back in one run without catching it once. The silk opened over her spine. She felt the air on her skin and her eyebrows went up." },
    { t: 'p', text: "“One for me,” he said." },
    { t: 'p', text: "“Half. Zippers are a half. Everybody knows that.”" },
    { t: 'p', text: "“You just made that up.”" },
    { t: 'p', text: "“I’m not cheating, sugar. I’m *arranging.*” She let the dress drop. It went down her like water and lay round her feet in a pale ring, and she stepped out of it in her stockings and a strapless thing the same color, and stood there letting him look, with her chin up, as sure of herself as a girl with a deed in her hand. She was small and sharp-boned and very white under the lamp. Then she undid his shirt buttons from the top, quickly, four of them, and stopped. “Three and a half to one. You’re losing.”" },
    { t: 'p', text: "He picked her up." },
    { t: 'p', text: "He did it without warning, his hands under her thighs, and lifted her straight up off the carpet, and she laughed. It came out of her before she could arrange it, a high startled whoop, the real one, and she grabbed his shoulders and laughed again into his collar." },
    { t: 'p', text: "“Well, *that* doesn’t count,” she said. “That’s a technicality.”" },
    { t: 'p', text: "“That’s a point.”" },
    { t: 'p', text: "“That’s a point,” she allowed, and kissed him. She kissed the way she talked, quick and certain, with her teeth in it, and the bourbon from the bar was still on her tongue. He walked her back the two steps to the wall by the window and she wrapped her legs round him and pulled the strapless thing down herself and put his hand on her breast. “There. No. Your *thumb.* There.” She arched against the cold wallpaper. “Good. You took direction better at dinner.”" },
    { t: 'p', text: "“At dinner you were telling me which fork.”" },
    { t: 'p', text: "“And you used it.” Her hand went down between them and opened his belt as if she had done it every day of her life. She got his trousers open and her hand round him, and held him, and looked at him while she did it, and her mouth went small and satisfied. “Oh,” she said. “Well, *hello.* Desk. Top drawer. The little silver case.”" },
    { t: 'p', text: "He carried her the two steps to the desk without putting her down and got the drawer open one-handed, with her laughing in his ear that he would never manage it. It was a slim silver case of the kind a woman kept cards in, engraved on the lid in a curly script: *WAB.* Inside, in a neat row, were condoms." },
    { t: 'p', text: "“You monogrammed them,” he said." },
    { t: 'p', text: "“I monogrammed the *case.* I’m not insane.” She took one out, tore it with her teeth, and rolled it down on him herself, fast and exact, with her forehead against his. “That’s four.”" },
    { t: 'p', text: "Then she reached down and got her stockings and the rest out of the way, without bothering to take any of it off, and fitted him to her, and sank. She was wet and hot and very tight, and she came down onto him slowly, all the way, with her breath going out in one long hiss through her teeth. She did not close her eyes. She held his face in both hands, an inch off his, and watched him feel it." },
    { t: 'p', text: "It was fast. Neither of them pretended it would be anything else. He held her up against the wall by the window and took her there, hard, his hands under her, her heels locked in the small of his back, and every time he drove up into her the back of her head bumped the wallpaper and she laughed, breathless, and said, “Don’t you *dare* slow down,” and he did not. She was talking the whole time. She told him where to put his mouth. She told him he was doing very well for a boy from Carmel. She bit his shoulder through the open shirt and then told him she had not." },
    { t: 'p', text: "When his arms began to shake she said, “Bed,” in the voice of a woman hailing a cab, and he carried her the three steps and they went down onto the high bed together. The mattress was a foot higher than he had allowed for, and they landed half on it, and she laughed for the second time, really laughed, with her head thrown back on the white spread. Then she pulled him all the way up and on top of her and dug her heels into the backs of his thighs and put him back inside her with her hand." },
    { t: 'p', text: "“Now,” Whitney said. “Now do the thing you were going to do.”" },
    { t: 'p', text: "He did it. He braced on his forearms and moved in her, deep and steady, and the old bed answered every stroke with a creak from somewhere under the floor of it. She stopped talking. That was how he knew. Her hand came down between her own legs and worked there, fast and practiced, while he moved, and her breathing went short and high, and her face changed. It lost all its arrangement at once, and what was under the arrangement was plainer and fiercer than anything she let a room see. She came with her eyes wide open, looking straight up at him, her heels hard in his legs and her whole body pulling tight round him, and the sound she made was low and surprised, as if she had been told a piece of news." },
    { t: 'p', text: "He followed her a few strokes later, with his face in the pillow beside her head and her hand flat on the back of his neck, holding him there." },
    { t: 'p', text: "For a while there was only the two of them breathing, and the song, which had come round again." },
    { t: 'p', text: "“Well,” Whitney said to the ceiling. “There it is.”" },
    { t: 'p', text: "She said it like a woman closing a ledger she had enjoyed keeping. Then she patted his back twice, briskly, and pushed him off her." },
    { t: 'card', kind: 'time', text: "1:26 AM" },
    { t: 'p', text: "They lay side by side on top of the spread, on their backs, not touching. It was a narrow bed for a high one, and there were about four inches between her shoulder and his. Neither of them did anything about the four inches. On the dresser the laptop had started “Paparazzi” for the third time. She had put it on repeat. He did not know if that was a joke and did not ask." },
    { t: 'p', text: "The radiator knocked. Somewhere above them, a long way off, a toilet flushed in the old pipes." },
    { t: 'p', text: "He did not decide to say it. It was just the next true thing, and she was the one person in the building he could say it to who would not do anything about it." },
    { t: 'p', text: "“I wanted to leave with somebody else tonight,” he said." },
    { t: 'p', text: "Whitney did not turn her head. She lay with her hands folded on her stomach like an effigy on a tomb, and looked at the ceiling, and he could see the side of her mouth go up." },
    { t: 'p', text: "“Sugar,” she said. “I watched you want to. I had the best seat in the house.”" },
    { t: 'p', text: "There was nothing in her voice at all. No hurt, and no pity, and no triumph either. She might have been telling him the weather in Louisville." },
    { t: 'p', text: "“I’m not going to ask you a thing about it,” she said. “Asking’s how people find out you know.” She let that sit. Then, almost kindly: “You should’ve seen your face when that elevator closed. I’d have paid for the ticket.”" },
    { t: 'p', text: "That was all. She did not say a name. She did not say a floor, or a color of dress, or a word that could have been carried down a hall and repeated. He lay there and understood that she had just put something away, neatly, in a place where she would be able to find it again." },
    { t: 'p', text: "Across the room, on the little desk, the planner lay shut with the gold pen across it. She did not look at it. She had not opened it, and nothing had been written yet. He looked at it anyway, once, the way you look at a camera you know is on, and then he looked at the ceiling with her." },
    { t: 'set', fx: { flag: { whitneyNight: true, whitneyHonest: true } } },
    { t: 'if', cond: "(s['whitney.interest'] || 0) <= 23", then: [ { t: 'set', fx: { stat: { 'whitney.interest': 2 } } } ] },
    { t: 'p', text: "At ten past two he sat up and found his shirt." },
    { t: 'p', text: "He had told her on Thursday night that he was driving himself, and that he would not be staying over, and his parents’ house was twenty minutes north. That had been the plan before there was a ballroom, or a dance, or an elevator. It was still the plan. He was not getting up because anything was waiting for him, and he was not getting up to get away from her. He was getting up because he had said he would." },
    { t: 'choice', id: 's4e9c10_leave', style: 'dialogue', prompt: "*She watches him find his shoes.*", options: [
      { tag: 'Plain', text: "“I said I wasn’t staying.”",
        fx: { flag: { leftWhitney: true, s4e9Leave: 'said' }, log: "Sun Apr 18, about 2:15 AM. I told Whitney I'd said I wasn't staying. I didn't." },
        blocks: [
          { t: 'p', text: "“I said I wasn’t staying,” he said." },
          { t: 'p', text: "“You did.” Whitney stretched, all the way, toes to fingertips, like a cat on a sill. “I’d have been insulted otherwise. I don’t share a sink.”" }
        ] },
      { tag: 'Thanks', text: "“Thank you.”",
        fx: { flag: { leftWhitney: true, s4e9Leave: 'thanks' }, log: "Sun Apr 18, about 2:15 AM. I thanked Whitney and didn't stay." },
        blocks: [
          { t: 'p', text: "“Thank you,” he said." },
          { t: 'p', text: "“Oh, don’t thank me.” She made a face at the ceiling. “It sounds like I did you a kindness. I did myself one. You just happened to be standing there.”" }
        ] },
      { tag: 'Say nothing', text: "Dress, and say nothing.",
        fx: { flag: { leftWhitney: true, s4e9Leave: 'silent' }, log: "Sun Apr 18, about 2:15 AM. I dressed and left Whitney's room without a word. I didn't stay." },
        blocks: [
          { t: 'p', text: "He dressed without a word. Shirt, trousers, socks, the shoes he had shined on Isaiah’s bed at four the afternoon before. She watched him the whole time from the pillows, propped on one elbow, with the spread pulled up exactly as far as she wanted it." },
          { t: 'p', text: "“Not even a line,” Whitney said. “Not one.” She shook her head slowly, in admiration. “She really did take them all.”" }
        ] }
    ] },
    { t: 'p', text: "She got up when he was nearly done, and put on the club’s white robe, and went to the wardrobe door herself. She took the navy down off its hanger and held it open for him, and he turned round and put his arms into it like a man being helped into his coat at a good restaurant. She came round the front and brushed the left shoulder with the side of her hand, twice, though there was nothing on it." },
    { t: 'p', text: "“As lent,” she said." },
    { t: 'if', cond: "f.s4e9Door === 'valet'", then: [
      { t: 'p', text: "Then she picked up the gold pen, slid his valet ticket out from under it, and put the pen straight again on the planner. She tucked the ticket into his breast pocket, behind the square. “I said it was going upstairs,” she said. “I never said it was *staying.*”" }
    ] },
    { t: 'if', cond: "f.s4e9Door !== 'valet'", then: [
      { t: 'p', text: "Then she opened her evening bag, took out a small paper ticket, and tucked it into his breast pocket behind the square. He looked down at it. It was his. He had not known it was gone." },
      { t: 'p', text: "“I had it by the salad,” Whitney said. “Insurance. You never felt a thing.”" }
    ] },
    { t: 'p', text: "He laughed. She looked pleased with herself, and opened the door." },
    { t: 'p', text: "“Drive careful, Wes,” she said. And as it was closing, through the last of the gap, pleasantly: “Tell your mother I liked the car.”" },
    { t: 'p', text: "The latch clicked. Behind it, very faintly, “Paparazzi” started again." },
    { t: 'card', kind: 'time', text: "2:28 AM" },
    { t: 'p', text: "The corridor was empty and quiet. The towel cart was where it had been. He walked past the elevator and did not push the button, because the elevator was the elevator, and he did not want to stand in it and watch a number." },
    { t: 'p', text: "At the stairwell door he stopped with his hand flat on the bar. The stairs went up as well as down. Three floors up was the seventh. He knew which way the building’s rooms faced and roughly how many there were to a floor, and he stood there for the length of one breath doing that arithmetic, and then he stopped doing it." },
    { t: 'p', text: "He pushed the bar and went down." }
  ],
  next: 'the_circle'
});
