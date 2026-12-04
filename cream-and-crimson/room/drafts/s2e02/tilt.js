PART('tilt', {
  title: "Minute Fourteen",
  location: "The Accord · then the hospital on Second Street, a procedure room and its hallway",
  time: 'Tue Dec 8, 2009 · 6:40 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "“Two eggs,” Isaiah said. “Over medium. And I don’t mean medium like the dining hall means it.”" },
    { t: 'p', text: "It was twenty to seven and still dark. The Accord was going west on Second Street with the blower loud. Isaiah had eaten nothing since midnight, as instructed. He had been at this since Briscoe." },
    { t: 'p', text: "“Grits. Butter in the middle, in a little pond.”" },
    { t: 'p', text: "“Don’t narrate,” Wes said. It was Isaiah’s own rule. He had made it in this car in October." },
    { t: 'p', text: "“I ain’t narrating. I’m testifying.”" },
    { t: 'if', cond: "f.line === 'straight'", then: [
      { t: 'p', text: "At the light Wes said it again, as he had been told to. He said it slower. “You asked. You’re going. That’s the opposite of the form.”" },
      { t: 'p', text: "“Mm.” Isaiah had his eyes shut. “One more time at the next light. I was thinking about the grits.”" }
    ] },
    { t: 'card', kind: 'time', text: "7:10 AM" },
    { t: 'p', text: "For the first minute Wes saw the room through the window in its door, which had wire in the glass. Then the door opened. Isaiah had asked the tech whether his roommate could sit. She had said that people usually brought a mother, and that he was to stay in the chair whatever happened." },
    { t: 'p', text: "Wes sat in the chair. There was a padded table with a footboard and two wide straps. There was a cuff on Isaiah’s arm, and wires went from under the gown to a screen that Wes could not see. Then a motor ran, and the whole table stood up with him on it, until he was very nearly upright, facing the far wall." },
    { t: 'p', text: "After that nothing happened, and it went on happening. The cuff filled by itself every so often and let go. Isaiah stood on the footboard in his socks, strapped at the chest and the knees." },
    { t: 'p', text: "“This is the worst ride at the fair,” he told the ceiling." },
    { t: 'p', text: "Wes had the watch, and had not meant to time it. Four minutes went, and then nine. The tech asked how he was feeling, and Isaiah said hungry. At eleven he said it again, with less in it." },
    { t: 'p', text: "At fourteen the color went out of his face. It went all at once, from the top down, like a shade being drawn. He said, “Oh, that’s—” and did not say what it was. The screen made a different sound. The tech’s hand was already on the control. The table was coming down flat, and Isaiah’s head had gone over to one side." },
    { t: 'choice', id: 'e2m2_table', style: 'action', prompt: "*Three seconds. She told you to stay in the chair.*", options: [
      { tag: 'As told', text: "Stay in the chair.",
        fx: { flag: { table: 'chair' } },
        blocks: [
          { t: 'p', text: "He stayed in the chair. He had been told to, by someone who did this every day. He held on to the seat with both hands, which nobody had asked him to do." },
          { t: 'p', text: "It was the hardest sitting he had done all year, and that included a plastic chair at Student Health. Sitting down was the one thing in the room he was any use for." }
        ] },
      { tag: 'Up', text: "Be on your feet.",
        fx: { flag: { table: 'feet' } },
        blocks: [
          { t: 'p', text: "He was on his feet. He had not decided to be. The chair went back against the wall behind him." },
          { t: 'p', text: "“Stay there for me,” the tech said, without turning around. It was the voice of a woman who had said it to a great many mothers. He stayed there. He was six feet from the table with his hands open, and he had nothing to do with them." }
        ] },
      { tag: 'His name', text: "Say his name. Once.",
        fx: { flag: { table: 'name' } },
        blocks: [
          { t: 'p', text: "“Isaiah.”" },
          { t: 'p', text: "He said it once, from the chair, at the volume you would use across a room. It was not a question. He had seen men put a name out like that for someone to walk toward." },
          { t: 'p', text: "The tech looked round at him, and decided it was allowed." }
        ] }
    ] },
    { t: 'p', text: "The table was level. Isaiah’s eyes opened before Wes had finished breathing in. He looked at the ceiling tiles, and then at the tech, and then at Wes, and he was annoyed." },
    { t: 'p', text: "“Did I go?”" },
    { t: 'p', text: "“You went,” Wes said." },
    { t: 'p', text: "“*Good.*”" },
    { t: 'p', text: "He shut his eyes again, like a man who has finally been handed his receipt." },
    { t: 'p', text: "The cardiologist was young, and kind, and in a hurry. She talked with one hand on the door. It was the common faint, she said. The word for it was *vasovagal.* It was a drop in pressure, and not a problem with how he was built. The echo had already said that, and so had the monitor and the treadmill. This test was the one that said why. He should drink water and eat salt and not lock his knees, and when he felt it coming he should sit down, on the floor if that was what there was. She would call the team physician herself. “I’d expect to hear this week,” she said. Then she was gone." },
    { t: 'p', text: "In the hallway Isaiah had his shoes on and a carton of orange juice in his hand. He was saying it." },
    { t: 'p', text: "“Vasovagal. Vaso. *Vagal.*” He had stopped at the fish tank. The angelfish was still the only one in there. “That’s a reason, Wes. A reason ain’t a lie. A lie is when there’s not one.”" },
    { t: 'p', text: "His phone was dead. There was a beige one on the wall by the elevators. He dialed a number he did not have to look up. Wes stood by the fish and heard one side of it." },
    { t: 'p', text: "“It’s me. No. No, I’m standing up. I’m standing up *right now.*” Isaiah had his forehead against the wall. “They got a name for it. No, Daddy. It’s the *regular* kind.” He listened for a long time. “You’re on your route. Don’t you pull that bus over. Daddy. Do not pull that bus over.”" },
    { t: 'p', text: "Somewhere on the east side of Indianapolis a number eight bus was probably stopped at a curb with its flashers on. The driver was not going to mention that to his son." },
    { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } },
    { t: 'p', text: "Isaiah hung up, and kept his hand on the receiver for a second." },
    { t: 'p', text: "“Now,” he said. “Two eggs.”" }
  ],
  next: 'wells_nine'
});
