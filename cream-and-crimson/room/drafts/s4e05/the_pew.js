// S4E05 the_pew — "There He Is" — TIER-1 (Group C; Kelsey). Easter Sun Apr 4, 7:10 AM (prelude) / 10:30 – 11:40 AM.
// Franklin: the den floor (one line); the laundry room, Pam's ironing board; the red-brick Methodist church, the Arnett row (third
// pew on the left). Three hours of sleep; the white shirt from February, ironed by Ellen, ironed again by him at Pam's board at eight.
// Mamaw Jean turns his cuff at the door, then lays her hand flat on his back before they sit: "Cold water. You listened." (pays s3e06
// "I'll look at it next time"). Lilies on the altar; the bulletin: "given by Ellen Kincaid, Carmel" (Pam phoned it in Wednesday).
// Pew: Rick (aisle), Pam, Mamaw Jean, Wes, Kelsey, Lindsay, the space; Travis, Amber, Brody, Kenzie, Cody behind. c10 s4e5c10_hymn
// ("Christ the Lord Is Risen Today", title only; SING canon: Mamaw "There he is." Rick does not sing; Pam's eyes close / MOUTH: "You're
// not saying anything, honey. I can see." he sings the last verse). Tyler arrives in the second verse and stays through the postlude
// this time (one clause). The sermon: the stone rolled away; hand to wrist. m12 s4e5m12_pew: Lindsay reaches past Kelsey, squeezes her
// hand, then his (SQUEEZE canon: she lets go first, eyes front / NOD: she nods once, eyes front); nobody speaks. Not used: Pam's
// "thirty years", K.M.A. hymnal, Mamaw's "Well, that's not nice." No stats.
PART('the_pew', {
  title: "There He Is",
  location: "Franklin · the Arnetts’ church, the third pew on the left",
  time: 'Sun Apr 4, 2010 · 10:30 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He woke on the floor of the den at ten past seven, under the quilt, with his phone on its short white cord beside his head and Rick Arnett stepping over him in his socks on the way to the coffee. Rick did not say anything. In that house a man on a floor was a man on a floor." },
    { t: 'p', text: "Three hours. He had done more on less. He had not done it on Easter." },
    { t: 'p', text: "The shirt was the white one. His mother had ironed it Saturday morning in Carmel and hung it on the hook in the back of the Accord, and between Carmel and Franklin the Accord had done to it what Accords do. At eight he stood at Pam’s board in the laundry room and did it again, collar first, the way he had been taught by a woman who graded essays last page first. Pam came to the doorway with her coffee and watched him do a sleeve, and did not offer to take it, and went away looking pleased." },
    { t: 'p', text: "It was the same shirt he had worn to this church in February. In February it had gone home with mascara on the cuff and a good deal else, and an old woman had turned the cuff to the porch light and told him cold water, not hot, and that she would look at it next time. He had stood at the sink on Briscoe four that night with the tap running cold through that cuff for longer than he would ever tell anyone." },
    { t: 'card', kind: 'time', text: "10:30 AM" },
    { t: 'p', text: "The church was the red-brick one on the corner with the white steeple, and on Easter the lot behind it was all trucks and the overflow was on the grass. Every pew was full. There were folding chairs up the side aisles. The altar rail, where in February the youth group had stacked their cans, was banked with Easter lilies three deep, white and gold and enormous, so that the whole front of the church smelled the way the Arnetts’ kitchen had smelled all night." },
    { t: 'p', text: "Ellen’s was among them. Pam had carried it in herself and handed it to a woman in a pink suit who knew where it went. And in the bulletin, on the back, in the list of lilies, between a Mr. and Mrs. Somebody and the Johnson County 4-H, it said: *given by Ellen Kincaid, Carmel.* Pam had phoned the church office on Wednesday, before there was any lily to speak of, on Ellen’s word alone. Wes read it twice." },
    { t: 'p', text: "Mamaw Jean was waiting for him inside the door." },
    { t: 'p', text: "She did not say good morning. She took his right wrist in her small dry hand, the way she would have taken a rail, and turned it over, and looked at the cuff, and turned the cuff toward the light from the tall clear windows. It was white. It was white all the way round. She looked at it for some time. Then she let go of it and took his elbow and walked him up the side aisle to the third pew on the left, where Rick already had the aisle, and Pam was next to Rick, and the place beside Pam was hers, and the place beside hers was his. She had arranged that. He had been told so in March: an honor, and also a test." },
    { t: 'p', text: "Before she sat, Mamaw Jean put her hand flat on his back, between the shoulder blades, and held it there. It was the way she checked a back. It was how she told if you had sense." },
    { t: 'p', text: "“Cold water,” she said. “You listened.”" },
    { t: 'p', text: "Then she sat, and he sat, and Kelsey sat on his other side in a green dress he had not seen with her yellow scarf over it anyway, and thanked the usher for the bulletin, and Lindsay sat beyond her, and beyond Lindsay there was a space that nobody remarked on. In the pew behind them Travis and Amber had the baby and Brody, and Cody was on the end in his good shirt, and within a minute Brody had found the back of Wes’s pew with both feet and was keeping time on it." },
    { t: 'p', text: "The organ started. Everybody stood." },
    { t: 'p', text: "He knew the hymn before he found it. Everybody knew this one; they sang it at Mass in Carmel too, and probably on the moon. “Christ the Lord Is Risen Today.” Kelsey had the book open between them before he had his hands on it, her finger under the first line, a little ahead, the way she did it so a person who was lost could find the place." },
    { t: 'choice', id: 's4e5c10_hymn', style: 'action', prompt: "*The first verse.*", options: [
      { tag: 'Sing', text: "Sing.",
        fx: { flag: { s4e5Hymn: 'sing' }, log: "Easter, the Arnett pew. Sang the hymn." },
        blocks: [
          { t: 'p', text: "He sang." },
          { t: 'p', text: "He could not sing; that had not changed since a music teacher in the fourth grade had kindly asked him not to. He kept it low and near the tune, and when it went up he waited for it underneath, the way he had in February. Kelsey sang it as an alto sings it, all the way, with her chin up. Her shoulder came against his arm and stayed." },
          { t: 'p', text: "On his other side, without turning her head, without looking at him at all, Mamaw Jean said, under the organ, “There he is.”" },
          { t: 'p', text: "Somebody else had said that to him a week ago on Jordan Avenue, and meant something else by it. He sang through it." },
          { t: 'p', text: "Down the pew, Rick did not sing. Rick stood with the hymnal shut in his big hand and his eyes on the cross, a man at attention. Beside him Pam sang the first line and then stopped singing and stood with her eyes closed, holding the open book against her chest, while the whole church went on around her." }
        ] },
      { tag: 'Mouth it', text: "Mouth it.",
        fx: { flag: { s4e5Hymn: 'mouth' }, log: "Easter, the Arnett pew. Mouthed the hymn. Mamaw Jean could tell. Sang the last verse." },
        blocks: [
          { t: 'p', text: "He moved his mouth. It was a big church, and a loud one, and there was an organ, and nobody would know." },
          { t: 'p', text: "Mamaw Jean did not turn her head. She did not need to. She had been reading lips in this church since Eisenhower." },
          { t: 'p', text: "“You’re not saying anything, honey,” she said, low, under the organ. “I can see.”" },
          { t: 'p', text: "Kelsey heard it. She did not look at him, but her mouth went tight at one corner, and her finger went on along the line, a little ahead." },
          { t: 'p', text: "He sang the last verse. He kept it low and near the tune, and when the tune went up he waited for it underneath; and Mamaw Jean, who could see, nodded once at the front of the church, not at anybody." }
        ] }
    ] },
    { t: 'p', text: "In the middle of the second verse a large young man in a Franklin College letter jacket came up the side aisle with his hair wet and stepped into the space past Lindsay without looking at anybody. In February Tyler had left before the postlude. This time he stayed through all of it, to the last chord, with his hands in his jacket pockets, which in Tyler was a speech." },
    { t: 'p', text: "They sat. A girl from the youth group read the lesson. Then the minister went up, the tall patient one with the glasses pushed up on his head, and preached on the stone." },
    { t: 'p', text: "It was about the women who went to the tomb in the morning, early, with the spices, worrying the whole way about how they would move the stone; and how when they got there it had already been moved. Rolled away. Nobody had asked them. The thing they had been dreading the whole road was just not there anymore, and what was inside was gone, and the dark was open to the morning, and they ran." },
    { t: 'p', text: "Wes heard every word of it. He sat in the third pew in his white shirt with the clean cuffs between a girl who loved him and a woman who had checked his back and found sense there, and listened to a man tell three hundred people that the stone had been moved, and none of it applied to him in a way he could stand." },
    { t: 'p', text: "His right hand went to his left wrist. The Hamilton was there this morning. His fingers found it and held it, and the minister went on about the morning, and the women running." },
    { t: 'p', text: "They bowed their heads for the prayers." },
    { t: 'p', text: "*She’s gonna hold my hand in church. Watch.* Kelsey had said it into his T-shirt at half past one in the morning, going under. *She does it when she’s happy and she thinks nobody can see.*" },
    { t: 'p', text: "He watched. He watched with his head down and his eyes open on the hymnal rack." },
    { t: 'p', text: "In the middle of the prayer for the sick, Lindsay’s hand came across. It came across low, below the line of the pew back, where nobody could see, and found Kelsey’s hand in Kelsey’s lap and took it, and squeezed it, once, hard, and held it. Kelsey squeezed back. Neither of them looked. Neither of them lifted her head." },
    { t: 'p', text: "Then Lindsay let go of her sister’s hand, and reached further. Past Kelsey, across her, across the green of the dress, her arm along Kelsey’s lap, until her hand found his, on his knee, by his wrist." },
    { t: 'p', text: "She squeezed it. Once. Hard. The hand that had cut his hair in her kitchen, that had held the long silver scissors to the back of his neck and said *Sit.* The hand of the person who had been told his sentence on Tuesday and had said *okay* to it like a verdict." },
    { t: 'choice', id: 's4e5m12_pew', style: 'action', prompt: "*Lindsay’s hand on his.*", options: [
      { tag: 'Squeeze back', text: "Squeeze back.",
        fx: { flag: { s4e5Pew: 'squeeze' }, log: "Easter, the Arnett pew. Lindsay squeezed my hand. I squeezed back." },
        blocks: [
          { t: 'p', text: "He turned his hand over under hers and squeezed back." },
          { t: 'p', text: "She let go first. She took her arm back across her sister the way it had come, low, and folded her hands in her own lap, and kept her eyes front, on the back of the pew ahead, and her face did not do anything at all." }
        ] },
      { tag: 'Nod', text: "A nod. Eyes down.",
        fx: { flag: { s4e5Pew: 'nod' }, log: "Easter, the Arnett pew. Lindsay squeezed my hand. I nodded." },
        blocks: [
          { t: 'p', text: "He did not move his hand. He nodded, once, at the hymnal rack, small enough that only somebody watching for it would have seen." },
          { t: 'p', text: "Lindsay was watching for it. She nodded back, once, eyes front, and took her arm back across her sister the way it had come, low, and folded her hands in her own lap." }
        ] }
    ] },
    { t: 'p', text: "Nobody said anything. Kelsey did not lift her head, but he felt her lean, a quarter inch, all the way down his arm, and stay leaning; and he knew without looking that she was smiling at the floor, because she had told him this would happen, and it had, and she had been right." },
    { t: 'p', text: "The minister said *Amen*. The church said it back." },
    { t: 'p', text: "He sat with Lindsay’s squeeze still in his hand like a coin somebody had pressed on him, and did not know where to put it down." },
    { t: 'p', text: "At the end the organ broke into the postlude, loud and gold, and the whole church started talking at once and nobody moved. Tyler stood with his hands in his pockets and listened to every bar of it. Brody climbed over the back of the pew into Wes’s arms without asking. Pam was already turned round, talking to three people at once about a ham." },
    { t: 'p', text: "Mamaw Jean took his elbow for the walk out, like a rail." }
  ],
  next: 'the_ham'
});
