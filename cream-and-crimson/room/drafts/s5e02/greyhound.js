// S5E02 greyhound — "Incomplete" — Sat May 22, 10:50 AM–4:30 PM, downtown Indianapolis (the Greyhound at Union Station),
// the Accord east, the Booker house in Warren Township. Pole Day on the radio. pov wes. Heat 0.
// Isaiah off the Bloomington bus (Simone's car in the shop: "the noise"). DOUG 11:40 AM booth voice (m5 s5e02m5_pole).
// "Who's Doug." / "A jacket." The porch: he sits first now (managed vasovagal; fluids, salt, sitting down first; never a scare).
// c3 s5e02c3_isaiah: outline in order / the river only / the fact and stop. Every road: the porch and the talk in outline, never the words.
// "You didn't narrate." (his own rule returned; knowing count: E1 "twice", S4E12 "worse"); "Incomplete" (coined here; pays E1's "grade back").
// "She know you ain't sittin' by yourself?" / "She asked not to know who." / "That's a person tryin' to be fair with no money."
// Banneker June 1; Simone's chart in red; two hundred in the carport, the count his. NEVER: words on the step; names; fainting as a scare.
// Flags s5e2Isaiah, s5IsaiahTold, s5e2Pole. fx isaiah.bond +1 (cap 25).
PART('greyhound', {
  title: "Incomplete",
  location: "Indianapolis · the Greyhound, then the east side",
  time: 'Sat May 22, 2010 · 10:50 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "The Greyhound came in under the old train shed at ten-fifty with BLOOMINGTON still lit over the windshield, and it was hot already, the kind of late-May heat that sat on downtown Indianapolis like a lid on a pot. Wes stood in the shade by the doors with the Accord’s keys in his fist. He had slept until nine. He had not slept until nine since April. His hands did not want to close all the way and he let them not close." },
    { t: 'p', text: "Isaiah came down the bus steps fifth, ducking for the door the way he ducked for every door, with a gym bag over one shoulder and a basketball in a mesh net hanging from the other hand like a ham. He was already looking for shade. He found Wes in it, and nodded once, and walked straight into it beside him as if the shade had been reserved." },
    { t: 'p', text: "“Booker.”" },
    { t: 'p', text: "“Kincaid.” He looked Wes up and down. “You got sunburned on the back of your neck in one line. Like somebody drew it.”" },
    { t: 'p', text: "“Collar.”" },
    { t: 'p', text: "“Uh-huh.” He looked at Wes’s hands, moleskin on two fingers, a blood blister gone black at the base of one thumb, and did not say anything about them, which was its own sentence. “Simone’s car’s in the shop. It has a noise. She described the noise to me for eleven minutes on the phone last night. I know the noise now. I could pick it out of a lineup.”" },
    { t: 'p', text: "“What’s it sound like?”" },
    { t: 'p', text: "“Like a dog in a dryer. On low. She did it for me. Twice.” He hitched the bag. “Bus was a man next to me eatin’ a whole rotisserie chicken out of the bag with his hands. Where’d you park?”" },
    { t: 'card', kind: 'location', text: "Washington Street, eastbound" },
    { t: 'p', text: "The Accord had been sitting in the sun for twenty minutes and smelled like hot vinyl and Teddy’s box scores. Isaiah folded himself in, put the seat all the way back without asking, and set the ball between his feet in its net. Wes turned the key. The radio came on where he had left it, on the Speedway’s station, and the Speedway was on it: Pole Day, live, six miles west, the announcers already sounding the way men sound when they have been awake since five and are happy about it." },
    { t: 'p', text: "It was a new format this year and the radio was explaining it to itself for the third time: the fastest nine came back at four-thirty and did it all over again for the pole, which one of the announcers called “exciting” in the voice of a man who had been told to." },
    { t: 'p', text: "“You listen to this?” Isaiah said." },
    { t: 'p', text: "“My dad had it on in the garage. I never changed it.”" },
    { t: 'p', text: "“That’s not a no.”" },
    { t: 'p', text: "They went east on Washington with the windows down because the air was broken. At the light by the City-County Building the phone lit in the cupholder." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
      { from: 'Doug', text: "pole day. good morning lambda. the fast cars are running two twenty seven and change and the booth is pretending this is normal. our car is not in the fast nine. our car is in the slow twenty four, which is where the real ones live", time: 'Sat 11:40 AM' },
      { from: 'Doug', text: "fast is a phase, as a wise man once texted me. our car is deep in the phase. back to the coffee", time: 'Sat 11:40 AM' }
    ] },
    { t: 'p', text: "He read it at the light, and laughed, out loud, at a phone, at eleven-forty on a Saturday, with the sun on the hood. She had kept it. He had sent her *fast is a phase. fire is a lifestyle* the week before, from a ladder, and she had put it in her pocket and was handing it back to him from a booth full of men in headsets, with her name nowhere on it." },
    { t: 'choice', id: 's5e02m5_pole', style: 'phone', app: 'sms', thread: 'Doug', prompt: "*the slow twenty four, which is where the real ones live*", options: [
      { tag: 'Solidarity', text: "proud of the slow 24. somebody has to be", sms: "proud of the slow 24. somebody has to be", time: 'Sat 11:42 AM',
        fx: { flag: { s5e2Pole: 'proud' }, log: "Sat May 22, Pole Day. Doug said our car was in the slow twenty-four, where the real ones live. I said I was proud of the slow 24." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'Doug', text: "the slow 24 thanks you for your support. the slow 24 is having a bake sale", time: 'Sat 11:43 AM' }
          ] }
        ] },
      { tag: 'Report', text: "currently doing 35 in a 99 accord. call me for the pole", sms: "currently doing 35 in a 99 accord. call me for the pole", time: 'Sat 11:42 AM',
        fx: { flag: { s5e2Pole: 'accord' }, log: "Sat May 22, Pole Day. Doug said our car was in the slow twenty-four. I told her I was doing 35 in a '99 Accord and to call me for the pole." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'Doug', text: "noted. kincaid, accord, 35, rolling. stewards are reviewing it. stewards say it is beautiful", time: 'Sat 11:43 AM' }
          ] }
        ] },
      { tag: 'Callback', text: "is the car still only fast", sms: "is the car still only fast", time: 'Sat 11:42 AM',
        fx: { flag: { s5e2Pole: 'fast' }, log: "Sat May 22, Pole Day. Doug said our car was in the slow twenty-four. I asked if the car was still only fast." },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'Doug', items: [
            { from: 'Doug', text: "the car is now only medium. this is worse for everyone. this is the worst one yet", time: 'Sat 11:43 AM' }
          ] }
        ] }
    ] },
    { t: 'p', text: "Isaiah had been reading the screen sideways since the first buzz, without moving his head, the way he read a defense. “Who’s Doug.”" },
    { t: 'p', text: "“A jacket.”" },
    { t: 'p', text: "Isaiah looked at him for one full block. Wes drove the block." },
    { t: 'p', text: "“I’m gonna let that go,” Isaiah said, “’cause I can tell it’s a long one.” He settled back with his knees against the dash. “Write it down someplace. I’ll collect it in the fall.”" },
    { t: 'card', kind: 'location', text: "Warren Township, the east side" },
    { t: 'p', text: "The Bookers’ house was a brick ranch on a street of brick ranches, with a carport on one side and a hoop bolted over the carport, the net gone gray and the backboard stenciled with a church’s name in letters the weather had been working on since the nineties. Reggie was driving the 8 until four. Joy had a choir thing. There was a sprinkler going next door, ticking round, and a porch along the front with two lawn chairs and a cooler between them and a strip of shade that moved as the morning went." },
    { t: 'p', text: "Isaiah did not go into the house first. He went to the cooler, took out a blue Gatorade and a bag of pretzels, and sat down in the shaded chair before he did anything else. Then he opened the Gatorade. Then he ate the pretzels, steadily, like a man taking pills, before anybody had played anything or been thirsty." },
    { t: 'p', text: "“I sit first now,” he said, without being asked. He said it flat. “It’s a rule. Before I stand up somewhere hot, before I’m on my feet a long time, before I need to. Salt, fluids, sit. It’s a boring rule. It works.” He shook the bag. “Simone has it on the chart. There’s a column.”" },
    { t: 'p', text: "“What color.”" },
    { t: 'p', text: "“Red. Everything I do is red. I asked her once what green was for. She said green’s for people who don’t need a chart.”" },
    { t: 'p', text: "Through the screen door a woman’s voice came from somewhere at the back of the house, over a radio and a running tap. “Isaiah. Is that the roommate?”" },
    { t: 'p', text: "“Yes, ma’am.”" },
    { t: 'p', text: "“Feed him.”" },
    { t: 'p', text: "Isaiah held the pretzels out sideways without looking. Wes took a handful. That was the feeding; it would be checked later; there would be more. He sat down in the other chair, and the heat came up off the concrete, and the radio in the Accord was still going faintly through the rolled-down window at the curb, a car out on the oval at two hundred and twenty-something miles an hour, six miles away and thin as a mosquito." },
    { t: 'p', text: "They sat. Isaiah finished the pretzels. Then he put the bag down flat on the cooler lid and smoothed it with two fingers, the way he smoothed a hymnal open, and said, to the street:" },
    { t: 'p', text: "“You said you’d tell me when you knew what it was.” He drank. “You know?”" },
    { t: 'p', text: "He had said it eleven days ago, on the phone, to Isaiah in a parking lot with Simone honking behind him. *Something happened. I’ll tell you when I know what it is.* He had meant it. He had not expected to be collected on in a lawn chair in Warren Township, but that was Isaiah: you said a thing, and he wrote it on a strip of tape, and the tape stayed up until you paid it." },
    { t: 'choice', id: 's5e02c3_isaiah', style: 'dialogue', prompt: "*“You know?”*", options: [
      { tag: 'In order', text: "“Yeah. It’s two things. A step, and then a river.”",
        fx: { flag: { s5e2Isaiah: 'order', s5IsaiahTold: true }, log: "Sat May 22, the Bookers' porch. Isaiah collected. I gave him the outline in order: a step, then a river. Not the words." },
        blocks: [
          { t: 'p', text: "“Yeah,” Wes said. “It’s two things. A step, and then a river.”" },
          { t: 'p', text: "Isaiah waited." },
          { t: 'p', text: "“The eighth. Early. Before it was light. She came and found me on a step and said a thing, and I said it back.” He did not say what. He found he did not need to; it sat there in the space where the words would have been and was perfectly clear. “Then a week later she drove two and a half hours and we stood on a bridge over the Wabash, and she told me where it actually is. She’s staying where she is. With him. There’s no date. She’s not going to make one up. And she wants it anyway.” He looked at his hands. “And I told her I’m not going to sit by myself. And I’m not going anywhere. Both. And she said okay to both.”" },
          { t: 'p', text: "He stopped. He found that was the end of it, and that he had stopped at the end." }
        ] },
      { tag: 'The river', text: "“She’s staying. No date. I’m not sitting by myself, and I’m not gone.”",
        fx: { flag: { s5e2Isaiah: 'river', s5IsaiahTold: true }, log: "Sat May 22, the Bookers' porch. Isaiah collected. I gave him the river: she's staying, no date; I'm not sitting by myself and I'm not gone. He got the step out of me in one question." },
        blocks: [
          { t: 'p', text: "“She’s staying,” Wes said. “No date. I’m not sitting by myself, and I’m not gone.”" },
          { t: 'p', text: "Isaiah turned that over. He was a math major; he could hear when a proof started on line three." },
          { t: 'p', text: "“Staying,” he said. “Means somebody asked her to go. Or she said a thing that made it a question.” He waited. “What came before staying.”" },
          { t: 'p', text: "“A step. The eighth. Early, before it was light. She said a thing. I said it back.” He did not say what. “And then last Saturday she drove two and a half hours, and on a bridge she told me where it actually is. With him. No date. Wants it anyway.”" },
          { t: 'p', text: "“Okay,” said Isaiah. “Now I got the whole problem.”" }
        ] },
      { tag: 'The fact', text: "“She said it. I said it. She’s still with him.”",
        fx: { flag: { s5e2Isaiah: 'fact', s5IsaiahTold: true }, log: "Sat May 22, the Bookers' porch. Isaiah collected. I gave him the fact and stopped: she said it, I said it, she's still with him." },
        blocks: [
          { t: 'p', text: "“She said it. I said it.” Wes looked at the sprinkler next door going round. “She’s still with him.”" },
          { t: 'p', text: "That was all. It was three sentences. The first two were a step in the dark on the eighth of May, and the third was a bridge over the Wabash a week later and everything said on it, the no date and the wanting it anyway and his own two answers, and he left all of that folded up inside the three sentences, where it fit, and did not take any of it out." },
          { t: 'p', text: "Isaiah did not ask him to. He drank some of his Gatorade and let the three sentences sit on the porch between the chairs." }
        ] }
    ] },
    { t: 'if', cond: "(s['isaiah.bond'] || 0) < 25", then: [ { t: 'set', fx: { stat: { 'isaiah.bond': 1 } } } ] },
    { t: 'p', text: "Isaiah was quiet for a while. A kid went by on a bike with a dog running beside it on no leash. The woman at the back of the house turned the tap off and the radio up." },
    { t: 'p', text: "“You didn’t narrate,” Isaiah said." },
    { t: 'p', text: "“What?”" },
    { t: 'p', text: "“Not once. You gave me the fact and you stopped talkin’. You didn’t tell me what the bridge looked like. You didn’t tell me how you felt about the bridge.” He held up three fingers without looking at them. “That’s three times I caught you not narratin’ since April. I’m startin’ to think it took.”" },
    { t: 'p', text: "Wes laughed. It came out of him easier than he expected." },
    { t: 'p', text: "“Week before last on the phone you sounded like a man got a grade back,” Isaiah said. “I told you so. I was right.” He finished the Gatorade and put the cap back on the empty bottle, which was a thing he did. “So you got the grade back. And it’s an Incomplete.”" },
    { t: 'p', text: "Wes laughed again, harder, with his head back against the brick, because it was exactly right and because nobody else alive would have put it that way, and because it did not hurt to hear. It was the first time anybody had said it out loud and it was a relief to have a word for it that came from a registrar." },
    { t: 'p', text: "“You can carry an Incomplete,” Isaiah said. “They let you. Whole semesters. It sits on the transcript with an I next to it and everybody knows what it means.” He looked at Wes for the first time since the cooler. “You just can’t pretend it’s a B.”" },
    { t: 'p', text: "“I’m not pretending it’s a B.”" },
    { t: 'p', text: "“I know you ain’t. That’s why I said it.”" },
    { t: 'p', text: "The sprinkler next door ticked round and came back. Isaiah watched it do it twice. Then he asked one question, which was the right one, which was the only one Wes would have minded not being asked." },
    { t: 'p', text: "“She know you ain’t sittin’ by yourself?”" },
    { t: 'p', text: "“She knows. I told her. She asked not to know who.”" },
    { t: 'p', text: "Isaiah looked at the street a long time. He did not ask who. He would not have asked who if Wes had left a list on the cooler." },
    { t: 'p', text: "“That’s a person tryin’ to be fair with no money,” he said at last." },
    { t: 'p', text: "Wes did not say anything. It went into him and stayed, the way the true things Isaiah said had been going into him since August, in a room with a clock radio two minutes slow. He did not know yet what it was worth. He knew it was not a small sentence." },
    { t: 'p', text: "“Okay,” Isaiah said, and stood up, slowly, one hand on the arm of the chair, the way the rule said. He picked up the ball in its net. “Banneker starts the first of June. Nine to three. I’m on Simone’s chart in red from six in the mornin’. I been reboundin’ myself at five-fifteen in a gym with nobody in it and the ball comes back slower. You’re here.” He tossed the ball, net and all, into Wes’s chest. “Get under it.”" },
    { t: 'card', kind: 'time', text: "1:10 PM – 4:30 PM" },
    { t: 'p', text: "It was two hundred, and they took a long time, because the carport concrete held the heat like a skillet and because every twenty or so Isaiah walked into the shade and sat on the cooler and drank something and ate something and then got up again, without comment, without apology, without once looking at Wes to see whether Wes was looking. Wes was not looking. He was under the rim." },
    { t: 'p', text: "He had done this for a year in an empty gym in Bloomington: catch it off the rim or the net, one bounce at most, turn, put it back in Isaiah’s hands at the chest, where Isaiah wanted it, the same place every time. His palms opened every time the ball hit them. He stopped noticing after the first fifty. He was not keeping count. That had always been the deal. The count was Isaiah’s." },
    { t: 'p', text: "Somewhere past a hundred, Mrs. Booker came out with two plates of chicken and green beans, set them on the cooler, looked at Wes’s hands for exactly as long as her son had, and went back inside." },
    { t: 'p', text: "At ten after four Isaiah put the last one through without touching the iron and stood there in his follow-through a second longer than he needed to." },
    { t: 'p', text: "“Two hundred,” he said. “One sixty-eight.”" },
    { t: 'p', text: "“That’s good.”" },
    { t: 'p', text: "“That’s eighty-four. It’s fine. I’ll take fine.” He held his hand out for the ball. “Ball comes back right when somebody’s under it. I’m just sayin’. I ain’t complainin’ about the other way. I’m reportin’.”" },
    { t: 'p', text: "Through the Accord’s open window the radio was building toward four-thirty and the fast nine, and a man was saying that this was the beauty of the new system, and another man was saying, with feeling, that it was not." },
    { t: 'p', text: "Wes drove home north on 465 with the radio on and the windows down and did not change the station." }
  ],
  next: 'the_end'
});
