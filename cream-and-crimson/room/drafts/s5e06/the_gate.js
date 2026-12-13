// S5E06 the_gate — "The Gate" — TIER-1 (Wes/Caroline; Rhett). VISIT #4 ends. Sun Aug 8, 2010, 10:15 – 10:50 PM CDT. The Congress Parkway gate.
// b1 goodbyes in a ring: Teo and Yesenia for the South Shore; Sully for the Rock Island ("A hundred seventy-seven. I'm told there was music.",
//    his own Friday line, knowingly). Kasia has Caroline's train with her as far as Clybourn.
// b2 she says goodbye to each properly and to Wes last and shortest: "Kincaid." (the first since Friday: a joke and a mercy) / "Move-in." /
//    "Move-in." No hug. T47: two of her fingers hook through two of his, one second, in the open, and let go. "Good night, Wes." (her "Wes" #6)
// b3 she does not look back; Kasia does, lifts the camera, does not take it.
// b4 Rhett at the rail with a toothpick: "So the Desk's a summer thing now too." (his FIRST noticing aloud; same six words as the tag's text)
// b5 c11 s5e06c11_gate (pass | plain | look) -> s5e6Gate; sets s5RhettNoticed. In all: "I'm not asking, darling. I'm noticing. It's the job."
//    and "I like Halloran. I want that entered." Wes (user addition): "I like him too. He's a good guy. I also hate him." Rhett: both halves entered, same drawer; "That one doesn't go on the thread." (he keeps it private). Rhett does not push; claps Wes on the neck.
// NEVER: Rhett naming the floor; Wes confirming or denying her feelings; Reid told; a hug; the promise.
// Touches out: 47. Flags: s5e6Gate, s5RhettNoticed.
PART('the_gate', {
  title: "The Gate",
  location: "Chicago · Grant Park, the Congress Parkway gate",
  time: 'Sun Aug 8, 2010 · 10:15 PM CDT',
  pov: 'wes',
  heat: 4,
  blocks: [
    { t: 'p', text: "The park emptied out through the gates like a bathtub, slowly and then all at once. At the top of the steps on Congress the six of them and Kasia stood in a ring on the pavement with the crowd going by on both sides, and did the thing nobody likes, which was to work out who was going where." },
    { t: 'p', text: "Teo and Yesenia were for the South Shore, back to the Region. Teo had the train time on the laminated schedule, with the minute underlined. Yesenia hugged everybody, Caroline twice, and said to her, “Come to the next cookout. For real,” and Caroline said, “I should like that very much,” and appeared to mean it, and Yesenia looked at Teo as if she had won something." },
    { t: 'p', text: "Sully was for the Rock Island, home to Beverly. He shook hands all round like a man leaving a wake. To Wes he said, “A hundred seventy-seven. I’m told there was music,” and to Caroline he said nothing at all, only touched the brim of his cap, which from Sully was a speech." },
    { t: 'p', text: "Kasia had Caroline’s train with her as far as Clybourn. She stood a little apart with the camera hanging off her wrist and waited, as if she were holding a door." },
    { t: 'p', text: "Caroline said goodbye to every one of them properly. She told Teo his schedule had been the single most reliable document of the weekend, and Teo turned dark red. She told Rhett that his floor was a credit to the city and that she would never speak of the drain. She came to Wes last." },
    { t: 'p', text: "It was the shortest of them." },
    { t: 'p', text: "“Kincaid,” she said." },
    { t: 'p', text: "It was the first time since Friday she had called him that, plain, with no Mr. in front of it. All of them heard it. It was a joke, and they all heard that it was made for them." },
    { t: 'p', text: "“Move-in,” said Caroline." },
    { t: 'p', text: "“Move-in.”" },
    { t: 'p', text: "There was no hug. There was a moment where a hug would have gone, and they both let it go by. She turned toward Kasia." },
    { t: 'p', text: "As she turned, her hand went past his. Two of her fingers hooked through two of his, in the open, at the top of the steps, under a streetlight, with a hundred people going by and five who knew her watching. It lasted a second. Her fingers were cool and very sure. Then they let go." },
    { t: 'p', text: "“Good night, Wes.”" },
    { t: 'p', text: "She went down the steps with Kasia. She did not look back. It was not a thing she did. Kasia did. Halfway down Kasia turned and lifted the camera to her eye and held it there, on Wes at the top and the place beside him where she had been. Then she lowered it without taking anything, and went on down." },
    { t: 'p', text: "Then it was just Rhett." },
    { t: 'p', text: "They stood at the rail at the top of the steps and looked at the skyline, because it was there. The buildings on Michigan Avenue had all their windows lit, like an advent calendar somebody had opened in one go. Rhett had a toothpick and nothing to light, and seemed content with that. He moved the toothpick from one side of his mouth to the other." },
    { t: 'p', text: "“So,” said Rhett. “The Desk’s a summer thing now too.”" },
    { t: 'p', text: "He said it to the skyline. He did not look at Wes. He said it as he might have read off a seating chart, a fact about where a chair had been put, and then he waited." },
    { t: 'choice', id: 's5e06c11_gate', style: 'dialogue', prompt: "*“So the Desk’s a summer thing now too.”*", options: [
      { tag: 'Deflect', text: "“It was a three-day pass, Strand.”",
        fx: { flag: { s5e6Gate: 'pass', s5RhettNoticed: true }, log: "Sun Aug 8, the gate. Rhett said the Desk was a summer thing now too. I told him it was a three-day pass." },
        blocks: [
          { t: 'p', text: "“It was a three-day pass, Strand.”" },
          { t: 'p', text: "“A three-day pass.” Rhett nodded slowly, as if this were a sound legal position. “Strand counted two of the days. Strand has no questions about the third.”" }
        ] },
      { tag: 'Plain', text: "“She’s my friend. She was here.”",
        fx: { flag: { s5e6Gate: 'plain', s5RhettNoticed: true }, log: "Sun Aug 8, the gate. Rhett said the Desk was a summer thing now too. I told him she's my friend and she was here." },
        blocks: [
          { t: 'p', text: "“She’s my friend. She was here.”" },
          { t: 'p', text: "“Your friend. Mm.” Rhett turned the toothpick over. “Friday she was Halloran’s girl, and Saturday she was your friend, and Strand, who does seating for a living, darling, has never in his life seen a chair move that far overnight.”" }
        ] },
      { tag: 'Silent', text: "Say nothing. Look at him until he laughs.",
        fx: { flag: { s5e6Gate: 'look', s5RhettNoticed: true }, log: "Sun Aug 8, the gate. Rhett said the Desk was a summer thing now too. I didn't say anything. I looked at him until he laughed." },
        blocks: [
          { t: 'p', text: "He did not say anything. He turned his head and looked at Rhett, steadily, the way he had once looked at a batter who had stepped out of the box one time too many." },
          { t: 'p', text: "Rhett lasted about four seconds. Then he laughed, first, down his nose and then all the way, and took the toothpick out to do it properly. “Oh, that’s very good. That’s a catcher. Strand has been *looked at.*”" }
        ] }
    ] },
    { t: 'p', text: "He let the toothpick travel back across his mouth. “I’m not asking, darling,” said Rhett. “I’m noticing. It’s the job.” He put the toothpick back. For a moment he was not doing a voice at all. “I like Halloran. I want that entered.”" },
    { t: 'p', text: "“I like him too,” Wes said. “He’s a good guy.” He looked down at the foot of the rail, where a summer of shoes had worn the paint to the metal. “I also hate him.”" },
    { t: 'p', text: "Rhett took the toothpick out of his mouth altogether. He looked at Wes for a long moment, without the voice, the way he had looked at the nineteenth picture in Kasia’s album on Saturday morning, a little longer than at the others." },
    { t: 'p', text: "“Well,” said Rhett. “There it is.” He turned the toothpick over once in his fingers. “Both halves entered, darling. Strand will file them in the same drawer, since they came in together. In Strand’s experience the ones that come in together go out together, and Strand would like to be standing a good way off when they do.” He put the toothpick back. “That one doesn’t go on the thread.”" },
    { t: 'p', text: "Rhett did not push. He had never once pushed in his life; he had found that if he stood still long enough, people walked into him. He clapped Wes on the back of the neck, once, warm and heavy, the way the house did at the end of a long meeting." },
    { t: 'p', text: "“Your car is on the high side of Sheffield, Kincaid, where you left it. Strand will ride the Red Line up with you and say nothing for nine stops, which you will find is a gift.” He started toward the subway stairs with his hands in his pockets, whistling something that had been played that night, off-key, and did not look to see if he was followed." },
    { t: 'p', text: "Wes stood at the rail a little longer. Two of his fingers were still warm. He put that hand in his pocket and went after Rhett." }
  ],
  next: 'southbound'
});
