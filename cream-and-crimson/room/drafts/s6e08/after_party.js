// S6E08 after_party — "The After-Party" (sc 4; Group B; target ~2,400). DECISIONS S6E08-1, S6E08-10; REV-2 (the ten o'clock wind is missed).
// Fri Oct 15, 2010, 10:40 PM – Sat Oct 16, 12:45 AM. Phi Lambda Nu: the front door, the kitchen, the stairs, the porch, the walk.
// The house as a machine (Colin's risk plan, delivered: the binder, wristbands, the list, the sober table, two pledges a door).
// Nicole Ferraro (19, sophomore, Elkhart; says her age once, herself). Two drinks, hers, before he ever spoke to her; she is clear.
// VARIETY (named, per the sheet): WHY HIM: she likes him, earnestly, and mistakes his absence for attention (not rep-curiosity; she has
//   not heard the stories). WHAT SHE WANTS: to see him again. HOW IT ENDS: his "Sure." and silence; she waits.
//   Differs from Immy (fun, a friend, her terms, she turns him away), Piper (more; a yes) and Annika (put off; no sex; her call) on all three.
// c2 s6e08c2_leave (okay | coat | where) -> s6NicoleLeave. m6 s6e08m6_door (behind | binder) -> s6e8Door.
// Fixed: s6Nicole true; s6KasiaSawNicole true; wes.rep +1 (< 30).
// KNOWLEDGE FIXES vs the sheet: (1) Wes IS the risk manager (S6E01 elections; the binder is Colin's authorship, half of it; Colin graduated
//   and is back from Madison as an alumnus), so the plan is run by Wes and "The office did not drink on its own nights" holds: he is SOBER
//   tonight, which the page uses; he hands Dell the clicker when he goes. (2) The Hamilton is a wristwatch: he does not look at it (not "take it out").
// NEVER: cover (nobody from Zeta sees; he is not performing); he does not get her drunk; he tells her nothing, so he lies about nothing;
//   Kasia does not follow, speak or tell; no glamor; no wit from him; no count stated by anyone who could know one; no "friends" joke.
PART('after_party', {
  title: "The After-Party",
  location: "Bloomington · Phi Lambda Nu",
  time: 'Fri Oct 15, 2010 · 10:40 PM',
  pov: 'wes',
  heat: 1,
  blocks: [
    { t: 'p', text: "By twenty to eleven the house was running, and nobody in it had to think about how." },
    { t: 'p', text: "That was the binder. Colin Ambrose had written half of it in green ink before he graduated, and Wes had written the other half in a summer, and tonight was the first night all of it was in use at once. There was a list at the front door, alphabetical, on a clipboard with a pen on a string. There were wristbands in two colors. There was a card table in the dining room with a paper sign that said SOBER in Lincoln’s yardstick capitals, and two sophomores sat behind it with a case of water and the look of men serving a sentence. There were two pledges on each door. Dell had the clicker." },
    { t: 'p', text: "Wes had a cup of ginger ale. The office did not drink on its own nights. Colin had underlined *own*." },
    { t: 'p', text: "Lincoln Zhou and Owen Renner had the front. Lincoln stood at the clipboard as he stood everywhere, with his weight even on both feet. Owen had the wristbands looped over one arm like a man selling them at a fair, and a Droid in his back pocket that he had been told once to leave there." },
    { t: 'p', text: "At ten to eleven a man in a quarter-zip came up the walk with two friends. He was about thirty. He gave Lincoln his name, and Lincoln ran the pen down the page and back up it." },
    { t: 'p', text: "“I’m ’04,” the man said. “I lived in this house. I slept in the room over your head for two years.”" },
    { t: 'p', text: "“Yes, sir,” Lincoln said. “It’s a list.”" },
    { t: 'p', text: "“I don’t think you’re hearing me.”" },
    { t: 'p', text: "“I’m hearing you fine, sir. You’re not on it.”" },
    { t: 'choice', id: 's6e08m6_door', style: 'action', prompt: "An alumnus who is not on the list is explaining to Lincoln who he is.", options: [
      { tag: 'Back him', text: "You stand behind Lincoln and say nothing.",
        fx: { flag: { s6e8Door: 'behind' }, log: "Fri Oct 15. Homecoming, the door. An alumnus argued with Lincoln about the list. I stood behind Lincoln and let him hold it." },
        blocks: [
          { t: 'p', text: "Wes walked over and stood a step behind Lincoln’s right shoulder. He did not say a word. He looked at the clipboard, since the clipboard was the one in charge." },
          { t: 'p', text: "The man in the quarter-zip looked at Wes for help, and did not get any. He looked at Lincoln again. Lincoln had not moved, and had not raised his voice, and had called him sir three times." },
          { t: 'p', text: "“Who do I see,” the man said, at last, in a different tone." },
          { t: 'p', text: "“The president, sir. Drew Lindquist. He’s by the speakers. Owen will walk you.” Lincoln turned the clipboard around and held out the pen on its string. “He’ll initial it, and then you’re on the list.”" },
          { t: 'p', text: "Drew initialed it in about nine seconds. The man came back through the door with a wristband on, and he shook Lincoln’s hand on the way by, hard, as if Lincoln had passed something." }
        ] },
      { tag: 'Delegate', text: "You let Colin and the binder handle it.",
        fx: { flag: { s6e8Door: 'binder' }, log: "Fri Oct 15. Homecoming, the door. An alumnus argued with Lincoln about the list. I let Colin and the binder settle it." },
        blocks: [
          { t: 'p', text: "Wes did not have to do anything. Colin Ambrose was already coming down the hall in a tweed jacket, with the binder under his arm. He had driven up from Madison that afternoon and had asked to see it before he asked to see anybody." },
          { t: 'p', text: "“Mr. Zhou is correct in every particular,” Colin said to the man in the quarter-zip. “I wrote that page. I regret that I wrote it so well. Class of?”" },
          { t: 'p', text: "“’04.”" },
          { t: 'p', text: "“Then you predate the list, and it is not your fault.” He opened the binder on his forearm, found the tab, and read from it without looking down for long. “‘A guest not listed is entered by an officer, in ink, with the officer’s initials.’ Kincaid is an officer. Kincaid, initial the man.”" },
          { t: 'p', text: "Wes initialed the man. Lincoln wrote the name in under the *P*s in capitals and gave him a wristband. He did not look as though he had won anything. He looked as though the page had worked." }
        ] }
    ] },
    { t: 'p', text: "Tack had watched the whole of it from the kitchen doorway, with a mug in his hand. He was drinking coffee at eleven at night, black, out of the LINCOLN mug, which somebody had handed him without knowing whose it was. He looked at the pledge on the door for a while longer." },
    { t: 'p', text: "“That one’s fine,” Tack said, to nobody, and went back in." },
    { t: 'p', text: "The kitchen was where the alumni went, sooner or later, and Tack received them there like a deacon in a church basement. He stood with his back against the counter by the stove. Men five and ten years out came through in good jackets and told him what they did now, and he said, “Is that right,” and they went away feeling that they had reported in. Half of them had never met him. It made no difference." },
    { t: 'p', text: "There was a table of them by the back door with a bottle of their own. One was a big cheerful man in a Kelley fleece who sold something in Carmel. He caught Wes by the sleeve on his way to the ice." },
    { t: 'p', text: "“This is him? This is the one?” He was asking the table. The table said that it was. “Kincaid. They tell me it’s forty. Since *August.* I said that’s not a sophomore, that’s a regional manager.”" },
    { t: 'p', text: "The table laughed. Another man said that he had heard fifty, and that he had heard it on the Zeta porch from a guy who would know. Nobody at the table knew a number. Nobody on the row did. The row had made one up a month ago, and it grew a little every weekend he said nothing." },
    { t: 'p', text: "Wes said nothing. He got his sleeve back and smiled the way the house had taught him to smile at a donor, and filled his cup with ice." },
    { t: 'p', text: "Tack was six feet away with the mug. He had heard the number. Wes knew that he had, because Tack had stopped saying “Is that right” to a man from the class of ’01 for about as long as it took to say *forty.* His face did not do anything. He took a drink of his coffee and looked at the man from ’01 again and said, “Go on.”" },
    { t: 'if', cond: "(s['wes.rep'] || 0) < 30", then: [ { t: 'set', fx: { stat: { 'wes.rep': 1 } } } ] },
    { t: 'p', text: "Corey Dalton from next door had found the keg on the back porch by scent. He lifted a cup at Wes over three people’s heads." },
    { t: 'p', text: "“There he is,” Corey said. He seemed to think that covered it. Wes lifted the ginger ale back." },
    { t: 'p', text: "At twenty past eleven four Kappa Rhos came through the front door in a row and gave Lincoln their names. Kasia Kowalczyk was the second one. She had on a black coat, and the ring was in, and her right hand was clean for once. Bernie Travers was behind her with a tin." },
    { t: 'p', text: "“They’re for the door,” Bernie told Lincoln, of the tin. “The people on the door never get anything.” She saw Wes, and came over, and took a look past him at the front room. “It’s just us. Caroline’s at Zeta. It’s Reid’s Super Bowl.”" },
    { t: 'p', text: "She said it as a person says where the car is parked. Then she went to give Owen a cookie." },
    { t: 'p', text: "Kasia had not come over. She was standing by the foot of the stairs getting her wristband on with her teeth. She looked at Wes across the hall, and he looked at her, and she nodded once. He nodded. It was the first time he had seen her since a basement in the Fine Arts building on Monday, and since Tuesday she had the other half of it from somebody else. All of that was in the nod. It did not take long. She went into the front room after Bernie." },
    { t: 'p', text: "He stood in the hall with his cup." },
    { t: 'p', text: "It was Friday. She was where she was on Fridays. He knew which house, and tonight he knew about how loud it was, because it was Homecoming and Reid Halloran would be standing on something. Six days ago, at a closed overlook, he had told her what the others were for. *I can’t sit in a room by myself knowing that. So I go and find somebody.* He had told her that it had stopped working. He had said it in his ordinary voice, and she had thanked him for not making it prettier." },
    { t: 'p', text: "He knew all of that at half past eleven, standing sober in his own front hall. It did not change one thing about what he did next. He noticed that it didn’t." },
    { t: 'p', text: "There was a girl by the stairs." },
    { t: 'p', text: "She was leaning on the newel post with a cup held in both hands. The girl she had come with stood next to her and kept looking at a phone. She had brown hair down past her shoulders, and a green sweater, and she was watching the front room the way a person watches a pool before getting in. He had passed her twice already. She had not said anything either time. The second time she had looked at him and then at her cup." },
    { t: 'p', text: "He stopped beside her because it was where the wall was." },
    { t: 'p', text: "“Your guy at the door read my ID front and back,” she said, after a minute. She did not say it to complain. “I’m nineteen. It says nineteen. He read the back anyway. I don’t know what he thought was going to be on the back.”" },
    { t: 'p', text: "“Organ donor,” Wes said." },
    { t: 'p', text: "“I am one.” She thought about it. “He probably liked that.”" },
    { t: 'p', text: "She was quiet until she had finished that cup and somebody’s roommate had handed her another. That one was her second. He had not poured either of them. After that she talked, slowly, as if she were setting things out on a table to see whether he wanted any of them." },
    { t: 'p', text: "Her name was Nicole. She was a sophomore, and she was from Elkhart, and people always said *oh, the RVs,* and yes, the RVs, and her uncle built the cabinets that went in them. She was doing the prerequisites for nursing. Anatomy was trying to kill her personally. She had a lab practical on the forearm on Tuesday and she could do the whole thing if nobody rushed her, and they rushed you. Her dad had Notre Dame season tickets from before she was born. She did not care about football. They had Western Michigan tomorrow, and it ought to be all right if the line held up." },
    { t: 'p', text: "“*We,*” she said, catching it. “I said we. God. I don’t even go there.” She laughed at herself, a beat late, and it was a nice laugh. “He’d be so happy. Don’t tell him. You don’t know him. You can’t tell him.”" },
    { t: 'p', text: "She was funny in a slow way. She let a thing sit, and then turned it over. She looked at him while she talked, and each time he did not interrupt she went on a little further. He saw what she was taking it for. She thought he was listening. She thought the quiet was a kind of attention. She liked him. It had nothing to do with anything she had heard, because she had not heard anything. He could tell. She had asked him what year he was." },
    { t: 'p', text: "He stood against the wall beside her for twenty minutes. In twenty minutes he did not ask her one question." },
    { t: 'p', text: "From the front room Drew put on the P!nk song that had been on the radio for ten days, “Raise Your Glass,” and the room went up to meet it. The floor moved under the hall. The roommate put her phone away and said something into Nicole’s ear, and Nicole nodded. The roommate squeezed her arm and went out past Lincoln, toward somebody else’s night." },
    { t: 'p', text: "Nicole watched her go. Then she looked down into her cup. Then she made herself look up, at him, and he saw her do it." },
    { t: 'p', text: "“My roommate just left,” she said. “She’s not coming back tonight. To the room, I mean. She told me that. That’s what she was telling me.”" },
    { t: 'choice', id: 's6e08c2_leave', style: 'dialogue', prompt: "*“She’s not coming back tonight. To the room, I mean.”* She has made herself look at you to say it.", options: [
      { tag: 'Let it happen', text: "“Okay.”",
        fx: { flag: { s6NicoleLeave: 'okay' }, log: "Fri Oct 15, midnight. A girl by the stairs told me her roommate was gone for the night. I said okay." },
        blocks: [
          { t: 'p', text: "“Okay,” Wes said." },
          { t: 'p', text: "It was the word he used for everything. She did not know that. She heard a yes with some thought behind it, and her shoulders came down an inch." },
          { t: 'p', text: "“Okay,” she said back. “Okay. Let me find my coat.”" }
        ] },
      { tag: 'Let it happen', text: "You get her coat off the banister.",
        fx: { flag: { s6NicoleLeave: 'coat' }, log: "Fri Oct 15, midnight. A girl by the stairs told me her roommate was gone for the night. I got her coat off the banister." },
        blocks: [
          { t: 'p', text: "There was a tan coat over the banister behind her. He had seen her put it there. He lifted it off and held it by the collar." },
          { t: 'p', text: "She looked at the coat, and at him. He had not said a word, and she smiled as if he had said a good deal. She turned around and put her arms back into the sleeves, and he settled it on her shoulders. He had good manners. He had been raised with them. They did not cost him anything, and he knew what she took them for." },
          { t: 'p', text: "“Thanks,” she said, to the front of her coat." }
        ] },
      { tag: 'Let it happen', text: "“Where do you live?”",
        fx: { flag: { s6NicoleLeave: 'where' }, log: "Fri Oct 15, midnight. A girl by the stairs told me her roommate was gone for the night. I asked where she lived." },
        blocks: [
          { t: 'p', text: "“Where do you live?” Wes said." },
          { t: 'p', text: "It was the first thing he had asked her all night. He was asking for directions." },
          { t: 'p', text: "“Collins,” she said. She was pleased to be asked. “It’s not far. It’s the one that looks like a church had a dorm. Let me find my coat.”" }
        ] }
    ] },
    { t: 'set', fx: { flag: { s6Nicole: true } } },
    { t: 'p', text: "He found Dell in the front room and put his hand out for the clicker, and read the window, and handed it back. He told Dell the door was his until close. Dell said, “You’re *leaving?*” Then Dell saw the girl in the tan coat by the door, and his whole face rearranged itself around a story for breakfast." },
    { t: 'p', text: "The office was walking out on its own night with an hour and a quarter left to run. That was not in the binder. There was no page for it." },
    { t: 'p', text: "Lincoln held the door. He looked at Wes, and at the girl, and then at the clipboard. “Good night, sir,” he said, to one of them, and it was not clear which." },
    { t: 'p', text: "The porch was cold after the hall. A dozen people stood on it with their cups, for the air. Bernie was at the rail with her back to the walk, telling two Lambda Nu sophomores a story that seemed to need both her hands. Kasia stood beside her, facing the house, with a cup she was not drinking from." },
    { t: 'p', text: "Wes went down the steps with the girl. She had her hands in her coat pockets, and her arm was against his, and she was saying something about how much quieter it was out here. They went down the walk." },
    { t: 'p', text: "At the sidewalk he looked back. He did not decide to." },
    { t: 'p', text: "Kasia was looking at him. She had turned her head to follow them down the walk, and she did not turn it away when he caught her at it. He had been looked at by Kasia Kowalczyk in a number of ways in a year, and most of them had been a warning. This one was not. She was not angry. She looked like a person reading the total at the bottom of a bill that was going to be handed to somebody else." },
    { t: 'p', text: "She did not say anything. She did not lift the cup. Behind her Bernie got to the end of the story and the sophomores laughed, and Bernie never turned around." },
    { t: 'set', fx: { flag: { s6KasiaSawNicole: true } } },
    { t: 'p', text: "He turned north with the girl, toward Tenth." },
    { t: 'p', text: "The watch was on his wrist under his cuff. He had not wound it. At ten o’clock he had been in a tunnel under Assembly Hall in a crowd, with Sully’s hand on his shoulder for the stairs, and he had told himself that he would do it at the house. At the house there had been a door, and a list, and a man from ’04. It was past midnight now. He had wound that watch at ten every night since a barn in November, and he had been late with it once, eight days ago, for a reason he would not have traded." },
    { t: 'p', text: "He was two hours late and he knew it. He could feel it on his wrist. He did not push his cuff back to look." }
  ],
  next: 'collins'
});
