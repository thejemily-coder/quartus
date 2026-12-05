PART('monon_four', {
  title: "In Daylight",
  location: "The Monon at 116th, Carmel",
  time: 'Mon Jan 4, 2010 · 6:00 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "It was six, and dark, and cold enough that the trail squeaked. The frost on the asphalt gave under each shoe with a small dry complaint, hers and then his, hers and then his, like two people wiping a blackboard with their sleeves." },
    { t: 'p', text: "Hannah had been on the mat under the lot light when he pulled in, with her wrist up and the Garmin hunting. She had looked at his face and said, “You slept. Huh,” as a finding, and gone. She ran half a stride ahead of him. She had run there all December, on purpose. It was not a lead. It was where she put a person she wanted to hear from." },
    { t: 'p', text: "He did not wait to be asked. Somewhere in the last two weeks the rule had stopped needing her to work it." },
    { t: 'if', cond: "f.nine2 === 'counsel'", then: [
      { t: 'p', text: "“The Ohio letter. The lawyer’s answering it. Two lines, on his paper. It goes tomorrow.”" }
    ], else: [
      { t: 'if', cond: "f.nine2 === 'withdraw'", then: [
        { t: 'p', text: "“The Ohio letter. I’m not answering it. I’m sending the pin back to the house. One paragraph. It goes tomorrow.”" }
      ], else: [
        { t: 'p', text: "“The Ohio letter. I answered it. Me, by hand. Four sentences. It goes tomorrow.”" }
      ] }
    ] },
    { t: 'p', text: "“Okay.” Her ponytail kept its count, side to side. “That’s the letter. That’s not all of it.”" },
    { t: 'p', text: "“I asked my sister first. Whether I could answer at all.” The air went in cold and came out white. “She said, *you.* Not my mom. Not a lawyer. Me.”" },
    { t: 'p', text: "“Nora said that.”" },
    { t: 'p', text: "“In the darkroom.”" },
    { t: 'p', text: "Hannah ran four strides on it. She had been handled by that girl, and had handled her, and knew what a sentence cost her." },
    { t: 'p', text: "“Good for Nora.”" },
    { t: 'if', cond: "f.nine2 === 'counsel'", then: [
      { t: 'p', text: "“And I gave it to the lawyer anyway.”" },
      { t: 'p', text: "“I heard the first part.” She did not turn her head. “At least you said both.”" }
    ] },
    { t: 'if', cond: "f.nine2 === 'withdraw'", then: [
      { t: 'p', text: "“And I’m mailing a pin instead.”" },
      { t: 'p', text: "“I heard the first part.” She did not turn her head. “At least you said both.”" }
    ] },
    { t: 'p', text: "That was all she did with it. A quarter mile went by under the frost. The backs of the houses were dark, and one kitchen was lit, with a man in it standing over a coffee maker as if it owed him money." },
    { t: 'p', text: "“Ask me my week,” she said." },
    { t: 'p', text: "“How’s your week?”" },
    { t: 'p', text: "“The review’s Monday. The eleventh. Three people and a table.”" },
    { t: 'p', text: "“You scared of it?”" },
    { t: 'p', text: "“I’m not scared of it. I called 911 for a girl who was blue. If that’s a violation I’d like to hear them say the sentence.” She breathed twice. “Out loud. With their mouths. To me.”" },
    { t: 'p', text: "“And the class.”" },
    { t: 'p', text: "“Tuesday at eight. I get a dummy named Dwayne.”" },
    { t: 'p', text: "“You *get* him.”" },
    { t: 'p', text: "“I’m on airway. He’s mine from the neck up. Somebody else has his chest, I don’t know her yet, I hope she’s serious.”" },
    { t: 'p', text: "He laughed, and it cost him a breath he needed, and she heard that and did not slow down for it." },
    { t: 'p', text: "The bridge at 126th came up out of the dark with frost on its rail. Their feet changed note on the boards. She said it there, to the trail ahead of her, in the voice she used for room numbers." },
    { t: 'p', text: "“Forest opens Friday. My roommate’s not back till Sunday.”" },
    { t: 'p', text: "He counted ten strides. They were not hard to count. Every one of them squeaked." },
    { t: 'p', text: "“That was me saying a thing,” Hannah said." },
    { t: 'p', text: "“I heard it.”" },
    { t: 'p', text: "“I don’t know if it’s a good idea. I’d like to find out in daylight.”" },
    { t: 'p', text: "It had been a basement, every time, and a gravel drive, and a house with a clock in it. She had not said any of that. She had said *daylight,* and left him the rest to add up." },
    { t: 'p', text: "“Okay.”" },
    { t: 'p', text: "“Bring nothing. Sign the book like a person.”" },
    { t: 'p', text: "“There’s a book.”" },
    { t: 'p', text: "“There’s a book, Wes. It’s a dorm. Guests sign.” She tapped the Garmin twice with one finger, and they turned where they turned every morning, and she was half a stride ahead of him going home too." },
    { t: 'beat', text: "7:05." },
    { t: 'p', text: "His mother was at the kitchen window when he came up the drive. She had the lid of a Tupperware in her hand, the blue one, and no Tupperware. She looked at the Accord, and at the piece of street behind the Accord where there was no Camry. She went on standing there with the lid, like a woman who has come into a room for something." },
    { t: 'p', text: "The Camry was in the drive that night, and again on Wednesday. After Monday his mother stopped coming to the window. Nobody in the house asked him anything. Nora knew it was not Hannah and never had been, and she set the table, and let them be wrong." }
  ],
  next: 'post_offices'
});
