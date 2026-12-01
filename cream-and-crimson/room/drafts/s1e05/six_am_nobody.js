PART('six_am_nobody', {
  title: "Four Minutes",
  location: "Briscoe Quad · the third floor",
  time: "Fri Oct 9, 2009 · 5:52 AM",
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He put the phone back in his pocket." },
    { t: 'p', text: "Every name on it belonged to someone who would have come. He knew that, and it was most of the reason. If he called, there would be a person standing on the dock, and the person would need to be told he was all right. He had been handing out jobs since 5:20. He could not think of a single thing he wanted that anybody had." },
    { t: 'p', text: "The ambulance door shut. The rig pulled out of the fire lane, and the siren started when it reached Fee Lane. He watched it to the corner. Then he went in past the bottom step, and past his roommate, and up." },
    { t: 'card', kind: 'location', text: "The third-floor bathroom" },
    { t: 'p', text: "He hung the sweatshirt on the hook of a stall door and turned on the hot tap." },
    { t: 'p', text: "He washed them for four minutes by the watch. They were clean after one. He went on anyway, palms and backs and between the fingers, up the wrists as far as the strap. It was how his father did it." },
    { t: 'p', text: "He looked at the knuckle. It was where it had been for eighteen months, sunk, a few degrees off. This morning that hand had been under a boy’s jaw, and it had not minded." },
    { t: 'p', text: "He thought, in his mother’s voice: *Character is what you do with your worst day.*" },
    { t: 'p', text: "Then, in his own: *It wasn’t my worst day. It was his.*" },
    { t: 'p', text: "He turned off the water. The boy in the mirror looked the way he always did. That was the trouble with the face. He dried his hands and took the sweatshirt down off the hook." },
    { t: 'card', kind: 'location', text: "The landing" },
    { t: 'p', text: "It had not been cleaned yet. Nobody whose job that was had been told." },
    { t: 'p', text: "The wedge was still under the fire door. There was a torn paper wrapper from something sterile, and the cap of a penlight. There was the wet on the linoleum, and beside it a dry place about the size of a folded sweatshirt. The radiator ticked. The window had the lot in it." },
    { t: 'p', text: "He stood in it. Somebody ought to be standing there, and he was the one who was up." },
    { t: 'if', cond: "has('stayedOver')", then: [
      { t: 'p', text: "“Hey.”" },
      { t: 'p', text: "Dani was on the stairs above him, in shoes now, and his gray shirt. She had looked for him on the dock." }
    ], else: [
      { t: 'p', text: "“Hey.”" },
      { t: 'p', text: "Dani was on the stairs above him in the Bears fleece, with her hair not done. The siren had got as far as the fifth floor." }
    ] },
    { t: 'p', text: "She came down to the last step and stopped there. She did not step onto the landing. She looked at what was on the floor, all of it, once. Then she looked at him." },
    { t: 'p', text: "“Who’d you call?”" },
    { t: 'p', text: "“Nobody.”" },
    { t: 'p', text: "“…Carmel.”" },
    { t: 'p', text: "She said it low. She had an argument ready; he could see it behind her teeth. She had never yet let one go unused, and she let this one go." },
    { t: 'p', text: "“You’re right there,” she said. “I’m looking at you. And I still gotta check.”" },
    { t: 'p', text: "She did not push it any further than that. She put it away somewhere. He knew one other person who put things away like that, whole, with the date on them. He saw Dani do it, and he saw that it was new on her." },
    { t: 'p', text: "A shoe scraped on the flight below. Isaiah had come up after him, one stair at a time, with the ball. He was sitting on the fourth step down with his back against the wall, and he had been there long enough to hear all of it." },
    { t: 'p', text: "“That’s the fade,” Isaiah said." },
    { t: 'p', text: "“I seen you do that at dinner. Whole table going, and you go off somewhere with your face still on. Folks think you’re listening.” He turned the ball over once in his hands. “Do it at dinner. Don’t do it in here.”" },
    { t: 'p', text: "Wes looked at the two of them, one above him and one below. They were the two people in the building who had asked him for something this week." },
    { t: 'p', text: "He did not say he was fine. It was the one thing he had to give either of them, and he gave it." },
    { t: 'p', text: "“Okay,” he said." },
    { t: 'p', text: "Nobody told him it was all right. Dani sat down on the last step, where she was. Isaiah stayed where he was. The window stayed black. The sun was not due for two hours." }
  ],
  next: 'floor_morning'
});
