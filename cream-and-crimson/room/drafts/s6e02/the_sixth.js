// S6E02 the_sixth — "The Sixth" — TIER-1 ★★ (DECISIONS S6E02-7: filed 4:30 PM with Marisol Tran; left dinner 6:50; tells Wes FIRST on the Wells steps 7:15;
//    the byline SECRET, only Wes; S6E02-4: K5 "after the column news"). Group A. sc 7, target 1,800, cap 1,900.
// Mon Sep 6, 2010 (Labor Day; IU classes meet), 7:10 to 8:05 PM. The Wells Library steps; an upper floor of the east tower stacks (no floor, call number or collection named).
// FIXED, verbatim: "It is called 'A Letter from Downstate.' Every other Thursday. Eight hundred words. E. Reade, filed from the provinces." /
//    "If there's a sixth, it won't be because you asked." (her logged lapse, quoted knowingly) / "There is a sixth. It was not because you asked."
// c3 ★ s6e02c3_steps (good | read | count) -> s6ColumnSteps; sets s6ColumnYes, s6Byline 'wes_only'. fx (fixed, guarded): caroline.bond +1 (<45).
// K5 in the stacks: hers; the first glad one; his hands at her waist over the cardigan and no farther. Seam 6 -> 7: ink on the side of her right hand.
// Seam 7 -> 13: "Wednesday, in pencil, at your house, with the door open." is said on every option.
// NEVER: Wes asking before she tells; Reid knowing; "Corrections"/"Desk" aloud in public; a kiss on the steps; "not yet"; the column's subject; Courtney.
// Budgets: her "Wes" x1 (inside the sixth line); his "Caroline" x0. Caroline exterior only. No E1 dependency in this scene.
// REVISION (S6E02-10): K5 is in an empty aisle of the upper stacks after she checks both ways (as drafted). (S6E02-15): CALL #140, Mon 11:35 PM, an ordinary late
//    call (calls.count +1 -> 140); SHE says at the start that she is where she cannot talk freely (the habit, shown once from her side; his side is careful's #139).
PART('the_sixth', {
  title: "The Sixth",
  location: "Wells Library · the steps; the east tower",
  time: 'Mon Sep 6, 2010 · 7:10 PM',
  pov: 'wes',
  heat: 2,
  blocks: [
    { t: 'p', text: "The university held classes on Labor Day. It always had, and it sent no notice, on the view that anyone who wanted a holiday could go to Purdue. He had K201 at eight with a third of the room missing. At a quarter past eleven he had A201, where a woman with a laser pointer balanced the books of a company that made lawn furniture, and he had them balanced before she did." },
    { t: 'p', text: "He was good at it. He was good at it the way he was good at holding his breath. It was a thing he could do for a long time without liking it, and nobody timed him. In a year at Kelley he had not once been asked whether he liked it. He had waited some months to be asked, and then he had stopped waiting. Stopping had been no trouble, and he did not care for that part." },
    { t: 'p', text: "At two minutes to seven he was at his desk on the third floor with a problem set, and the telephone moved on the wood." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "Wells. The steps. A quarter past seven.", time: 'Mon 6:58 PM' },
      { from: 'wes', text: "ok", time: 'Mon 6:58 PM' }
    ] },
    { t: 'p', text: "It was the sixth of September. She had said nine days, on a Saturday in August, and that she would like him not to ask again. He had not asked in nine days. This was the ninth." },
    { t: 'p', text: "He was on the steps at ten past, sitting, on the third one from the bottom. Wells stood up behind him with its two towers and no windows to speak of. The limestone had the sun on it from the west and had gone the color of a biscuit. Half the bicycle racks were empty. It was a Monday that people had been told was a Monday, and they had not all believed it." },
    { t: 'p', text: "She came across from the north at a quarter past, on foot, and fast. She had the reporter’s notebook under her arm. She was wearing what a house wears to its own dinner, a dark skirt and a cardigan, and the dinner was still on her shoulders: she had the set of a person who has sat up straight for fifty minutes among forty women. There was ink on the side of her right hand, blue-black, from the wrist to the first knuckle of the little finger." },
    { t: 'p', text: "She did not sit. She stopped on the walk at the foot of the steps. Standing there, she had her eyes exactly level with his." },
    { t: 'p', text: "“Kincaid.” She was a little out of breath and did not wait to get it back. “I filed the acceptance with Marisol Tran at half past four. I did it from a terminal in the basement of Ernie Pyle, with a boy beside me laying out the sports agate. Then I went home and sat through soup.”" },
    { t: 'p', text: "He did not say anything. He had both hands on his knees, and he kept them there." },
    { t: 'p', text: "“It is called ‘A Letter from Downstate.’ Every other Thursday. Eight hundred words. E. Reade, filed from the provinces.”" },
    { t: 'p', text: "She shifted the notebook to the other arm. Then she looked straight at him. She said the next thing slowly, and she knew that she was quoting." },
    { t: 'p', text: "“If there’s a sixth, it won’t be because you asked.”" },
    { t: 'p', text: "It had two contractions in it. She had made both of them in August, and she made them again now on purpose, with her eyes on his. She let a moment go by." },
    { t: 'p', text: "“There is a sixth, Wes. It was not because you asked. I wished you to hear that from me before you read it anywhere.”" },
    { t: 'p', text: "A girl with a backpack went up the steps between them and the rail. Caroline waited until the door had taken her." },
    { t: 'p', text: "“Nobody else knows whose it is,” she said, lower. “Not in my house. Not Reid. Marisol has a post-office box and a name that can spell.”" },
    { t: 'p', text: "She said it as she might have given a circulation figure. It was one. Three people knew who E. Reade was, and one of the three was in Chicago and knew only an address. He was the other one. He sat on a library step with that, and it weighed about what he had thought it would." },
    { t: 'choice', id: 's6e02c3_steps', style: 'dialogue', prompt: "She has said it. The library steps, 7:19.", options: [
      { tag: 'Plain', text: "“Good.” And nothing after it.",
        fx: { flag: { s6ColumnSteps: 'good', s6ColumnYes: true, s6Byline: 'wes_only' }, log: "Mon Sep 6. On the library steps she told me she had taken the column. I said good, and stopped." },
        blocks: [
          { t: 'p', text: "“Good,” he said." },
          { t: 'p', text: "She waited for the rest of it. She stood with the notebook against her chest and her eyebrows a little up, ready to be patient. There was no rest of it. He had meant the one word, and he let it stand out there by itself." },
          { t: 'p', text: "“That was the correct length,” she said." }
        ] },
      { tag: 'Ask', text: "“When do I read one.”",
        fx: { flag: { s6ColumnSteps: 'read', s6ColumnYes: true, s6Byline: 'wes_only' }, log: "Mon Sep 6. On the library steps she told me she had taken the column. I asked when I got to read one." },
        blocks: [
          { t: 'p', text: "“When do I read one.”" },
          { t: 'p', text: "“Wednesday, in pencil, at your house, with the door open. Thursday, in print, in the car.” She did not have to think. She had had it ready since soup. “The first runs this week. Those are still the rules. I have added a day to them, since you are now within range of a pencil.”" }
        ] },
      { tag: 'Count', text: "“That’s six, then.”",
        fx: { flag: { s6ColumnSteps: 'count', s6ColumnYes: true, s6Byline: 'wes_only' }, log: "Mon Sep 6. On the library steps she told me she had taken the column. I counted it for her: six." },
        blocks: [
          { t: 'p', text: "“That’s six, then.”" },
          { t: 'p', text: "“It is. And then a seventh, and I have agreed to it in writing, which is not like me.” She looked down at the ink on her hand, as if that were the writing. “I looked at the calendar before I signed. It goes on until Christmas.”" }
        ] }
    ] },
    { t: 'if', cond: "(s['caroline.bond'] || 0) < 45", then: [ { t: 'set', fx: { stat: { 'caroline.bond': 1 } } } ] },
    { t: 'if', cond: "f.s6ColumnSteps === 'read'", then: [
      { t: 'p', text: "“And the rest is as it was,” she said. “You are allowed one note. I am allowed to ignore it. On the telephone we shall discuss commas.”" }
    ], else: [
      { t: 'p', text: "“The rules are as they were,” she said, “with a day added, since you are now within range of a pencil. Wednesday, in pencil, at your house, with the door open. Thursday, in print, in the car. You are allowed one note. I am allowed to ignore it. On the telephone we shall discuss commas.”" }
    ] },
    { t: 'p', text: "“The first one’s this Thursday,” he said." },
    { t: 'p', text: "“The ninth. I have until midnight on Wednesday and four hundred words, of which I like sixty.”" },
    { t: 'p', text: "A boy was locking a bicycle to the rail with a chain as thick as his wrist. She looked at the boy, and at the doors, and at a couple coming along the walk with a pizza box. The steps were public. Whatever she did on them would be seen, and she seemed to have counted that too." },
    { t: 'p', text: "She came up two steps and put her arm through his, and he stood, since the arm required it. It was the arm of Thursday, the one the whole patio had seen. Anybody could look at it. It lay in the bend of his elbow, with the notebook held against her other side." },
    { t: 'p', text: "“Come and look at something,” she said. Anybody could have heard that too." },
    { t: 'p', text: "They went in on it, past the turnstile and a boy asleep on his own arms at the desk. She let his arm go at the elevators. She did not take it again." },
    { t: 'p', text: "She pressed a button high on the panel. The east tower on a holiday night was a great many books with nobody among them. When the doors opened there was only the hum. It came from the lights and from the air, and under those from something farther down, in the building itself. The ranges ran off in both directions, gray steel, eight shelves high, and each aisle had its own switch on a timer. Most of them were dark." },
    { t: 'p', text: "She walked ahead of him. She knew where she was going. She went down the main aisle past a dozen dark ranges and turned into one without putting on its light, and he followed the white of her collar to the end of it. There was a window there, a slot, the width of a hand. The whole of the west was in it, orange. The shelves on both sides were bound periodicals, in runs, in green buckram and red, the same title in gold forty times over." },
    { t: 'p', text: "She set the notebook on a shelf, on top of 1961. She went back to the mouth of the aisle and looked along the cross-aisle, to the left and then to the right. It was the look she had given the parking lot. It was quicker now." },
    { t: 'p', text: "Then she came back down the aisle, and she did not stop walking until she had kissed him." },
    { t: 'p', text: "She was smiling. He knew it before he saw it. He felt it with his mouth, the corners of hers going up and spoiling the kiss, and her not caring that it was spoiled. She had her hands on either side of his face. The one with the ink on it smelled of the basement, of toner and newsprint, and it was cold. The other was warm. She kissed him and laughed through her nose and kissed him again, and the back of her shoulder went against a row of bound volumes and pushed three of them in an inch." },
    { t: 'p', text: "This one was glad. He had not had one from her that was. At the gate she had been answering him, and in the lot she had been settling a thing, and here there was nothing to answer or settle. She had sold eight hundred words every other Thursday to a newspaper in Chicago, and there was one person she could tell." },
    { t: 'p', text: "His hands went to her waist. They found the cardigan there, wool, and under the wool the shape of her, the narrow place above the hip. They held that and went no farther. He could feel her breathe in against his thumbs. She came up a little on her toes." },
    { t: 'p', text: "Somewhere under them a book cart started across a floor. It had a bad wheel, and it rattled, and it sounded a great way down." },
    { t: 'p', text: "She stopped. She took her mouth an inch from his and held still, with her head a little to one side, and listened. He listened too. The cart went on, and turned, and was shut off by a door. It had been two floors below them at the least." },
    { t: 'p', text: "She did not step back. She stayed exactly where she was, against the shelf, with her hands on his face, and looked at him from four inches. She kept her eyes on his. She seemed to be showing him that she was able to. Then she kissed him once more, briefly, with her eyes open, and took her hands down." },
    { t: 'p', text: "“Well,” she said. Her voice was not quite on its usual line. “That is what I had to show you. It is the *Proceedings* of something. I chose it for the window.”" },
    { t: 'p', text: "She straightened his collar. It had not needed it. She did it carefully all the same, the left point and the right, and ran her thumb once down the placket to the second button. Then she took her notebook off 1961 and pushed the three volumes back out flush with the rest." },
    { t: 'p', text: "“I have forty inches of school board,” she said. “You have accounting.”" },
    { t: 'p', text: "“I’ve got a problem set.”" },
    { t: 'p', text: "“Then we are both employed. You will take the stairs at that end. I shall take the elevator, and I shall be out of the building before you are.”" },
    { t: 'p', text: "He took the stairs at that end. It was a long way down, in a concrete well painted yellow, and he went with his hand on the rail and his mouth still wrong." },
    { t: 'p', text: "From the top of the steps he saw her. She was already across the walk and going south and west toward Ernie Pyle, with the notebook under her arm and the last of the sun on her back. She did not look round. She walked quickly, and a little wider than usual. She had been paid. It was a hundred and fifty dollars every other Thursday, to a post-office box, and nobody on that walk knew it, and she was walking as if they all did." },
    { t: 'p', text: "He watched her until a building took her. Then he went home and balanced the lawn furniture again, to be sure." },
    { t: 'card', kind: 'time', text: "11:35 PM" },
    { t: 'phone', app: 'call', owner: 'wes', thread: 'CORRECTIONS DESK', items: [
      { from: 'CORRECTIONS DESK', text: "CORRECTIONS DESK · incoming call", time: 'Mon 11:35 PM' }
    ] },
    { t: 'p', text: "“Kincaid. I am in the upstairs hall. There are two of the house on the floor of it with flash cards, and they do not intend to leave. I cannot say what I should like to say. I am going to read you a sentence about a tax levy instead, and you are going to tell me where the comma goes.”" },
    { t: 'p', text: "“Go ahead.”" },
    { t: 'p', text: "She read it. It had forty-one words in it and a school board. He told her where the comma went. She told him that he was wrong, and why, and then she put it where he had said." },
    { t: 'p', text: "They discussed commas. It took twenty minutes. There was not a word in it about a newspaper in Chicago, or about a window the width of a hand, and he heard both of them the whole time. She read him the levy as she would have carried a full cup across a room. Twice she nearly laughed at nothing, and turned it into a remark about the superintendent." },
    { t: 'p', text: "“Goodnight, Kincaid.”" },
    { t: 'p', text: "“Goodnight.”" },
    { t: 'set', fx: { stat: { 'calls.count': 1 } } },
    { t: 'p', text: "He put the telephone on the desk. She had told him, before anything else, where she was and what she could not say there. He had done the same from a porch on Saturday. Neither of them had proposed it. He found that he liked being told." }
  ],
  next: 'session_two'
});
