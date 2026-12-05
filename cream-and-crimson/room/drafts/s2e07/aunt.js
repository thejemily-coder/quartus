PART('aunt', {
  title: "Wentworth",
  location: "Chinatown, Wentworth Avenue, Chicago · a restaurant under a red sign",
  time: 'Sat Jan 2, 2010 · 9:35 AM Central',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "They came in under the gate on Wentworth Avenue. On the other side the street was all signs, red and gold, stacked up the buildings in characters Lincoln read under his breath like a list. The gutters were gray and swept. The restaurant had a red sign and a dark window, and the chairs were upside down on the tables." },
    { t: 'p', text: "Lincoln carried the rice cooker up to the door in its carton, in both arms. Before he could knock, the door opened." },
    { t: 'p', text: "She was five feet tall. She had on a quilted vest and a ring of keys the size of a bracelet. She looked at Lincoln for a long time, and then she said something short. Lincoln stood straighter and got smaller, both at once. He set the carton down and bowed." },
    { t: 'p', text: "Then she looked at Wes. She looked at his hands, and at the good coat, and back at his hands, and she spoke." },
    { t: 'p', text: "“She says you are thin,” said Lincoln." },
    { t: 'p', text: "“Everyone says that.”" },
    { t: 'p', text: "“She says it with more authority.”" },
    { t: 'set', fx: { cast: { lincoln_aunt: { name: 'Lincoln’s aunt', role: 'Wentworth Avenue, Chicago', bio: 'Lincoln’s aunt. Wentworth Avenue. She has decided you are too thin and said so in a language you don’t have.' } } } },
    { t: 'p', text: "She took two chairs down and went into the kitchen and came back with two bowls of congee, a fried stick of dough across each like an oar. She set them down and stood with her arms folded. It was not offered. It was simply going to happen." },
    { t: 'p', text: "Wes ate. It was hot and plain and salty, and after four hours of road it was the best thing he had eaten since Christmas. She watched the spoon and talked to Lincoln over it. In the middle of it Wes heard *Indiana,* and then, clearly, *Maytag.*" },
    { t: 'p', text: "“What did you tell her?”" },
    { t: 'p', text: "“The minutes,” said Lincoln. “Abridged.”" },
    { t: 'p', text: "Halfway down the bowl Lincoln undid the button on his breast pocket and took out the card. He put it on the table in front of her, coin side down, and turned it with one finger so it faced her." },
    { t: 'p', text: "She got glasses out of the vest and read it aloud, slowly, in English, the way a person walks on ice. *Lincoln, A. Lived in Indiana.* The dates. *Read everything. Left taller.* Then the second line. She got as far as the dash after *2009,* where there was nothing, and stopped, and looked at the nothing for a while." },
    { t: 'p', text: "She said one sentence. It was not long. Lincoln looked down at his congee." },
    { t: 'p', text: "“What’d she say?”" },
    { t: 'p', text: "“I decline to translate.” He buttoned the card away. “It was about my mother. It was favorable.”" },
    { t: 'p', text: "At the door she put a red net bag of clementines into Wes’s hands and closed his fingers on the neck of it with her own." },
    { t: 'p', text: "“For the road,” said Lincoln. “She says a man who drives another man’s nephew four hours has done something worth an orange.” He cleared his throat. “I told her about the mantel. I may have told her too much.”" },
    { t: 'p', text: "She was waiting. Even Wes could see that. There was a correct way to leave this room, and she was standing in it." },
    { t: 'choice', id: 'e7m8_bow', style: 'action', prompt: "*How a Kincaid takes leave of an aunt.*", options: [
      { tag: 'Bow', text: "Bow back.",
        fx: { stat: { 'lincoln.bond': 1 }, flag: { auntBow: 'bow' }, log: "Wentworth Avenue. He bowed to an aunt." },
        blocks: [
          { t: 'p', text: "He bowed. It was a catcher’s bow, mostly neck. She reached up and put two fingers on his shoulder and pressed, and then two under his chin and lifted, and then stepped back to look at the angle. She nodded once. Lincoln made a small sound in his nose that he would later deny." }
        ] },
      { tag: 'Hand', text: "Shake her hand.",
        fx: { stat: { 'lincoln.bond': 1 }, flag: { auntBow: 'hand' }, log: "Wentworth Avenue. He shook an aunt’s hand." },
        blocks: [
          { t: 'p', text: "He held out his hand. She looked at it as she might have looked at a passport from a country she had heard of. Then she permitted it: one shake, dry, firm, exactly long enough, like a customs officer who has found nothing and is not happy about it." }
        ] },
      { tag: 'Father', text: "“Tell her he reads everything. Tell her that’s from my father.”",
        fx: { stat: { 'lincoln.bond': 1 }, flag: { auntBow: 'father' }, log: "Wentworth Avenue. He sent an aunt a sentence about her nephew." },
        blocks: [
          { t: 'p', text: "“Tell her he reads everything. Tell her that’s from my father.”" },
          { t: 'p', text: "Lincoln looked at him. Then he turned and said it, and it took longer in the other language, or he added something. His aunt listened with her arms folded. When he finished she unfolded them, and looked at her nephew differently, as if somebody had moved a lamp. She put her hand flat on the button of his breast pocket, once, and took it away." }
        ] }
    ] },
    { t: 'p', text: "On the sidewalk the cold came down Wentworth in a long flat sheet." },
    { t: 'p', text: "“The eighth,” he said. “A bus. I have a confirmation in my email and a second rice cooker promised.”" },
    { t: 'p', text: "“Call if it’s late.”" },
    { t: 'p', text: "“It will be late. It is a bus.” He looked down at the Hamilton on Wes’s wrist, which had not been touched since the county line. “It is half past eleven here. I looked up the lions. They are not far.” He turned, and put his hand on the door, and turned back. “They are also not asking.”" }
  ],
  next: 'lions'
});
