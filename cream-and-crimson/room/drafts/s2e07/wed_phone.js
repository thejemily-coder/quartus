PART('wed_phone', {
  title: "Thirtieth",
  location: "The Kincaid house · the den",
  time: 'Wed Dec 30, 2009 · 11:20 AM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "He had the den to himself and the Morrow open on his knee, with the bus transfer marking a page in the three hundreds. The Grande Armée had reached a village with a river in front of it and a hill behind, and everybody in the book could feel what was coming, and nobody had the sense to go home. Caulaincourt had been there, on a horse, at the Emperor’s elbow. He wrote it down years afterward in the voice of a man who had been standing slightly to one side of himself." },
    { t: 'p', text: "The phone lit on the arm of the couch." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'Colin Ambrose', items: [
      { from: 'colin', text: "30th. NOTHING. Three trips. I am going to stop driving to an empty mailbox and start being afraid of a full one. Happy new year, Kincaid.", time: 'Wed 11:20 AM' }
    ] },
    { t: 'p', text: "No initials this time. On Monday night he had seen the Post-its on the mailbox at the house, two of them, in Colin’s small square hand. There would be a third now. Gary to Bloomington and back was most of a day. Colin had driven it three times to look into a box." },
    { t: 'p', text: "He typed *drive safe* and took it out again. He could not think of a reply that was not a question, and Colin had not asked for a question; Colin had asked for nothing, which was how Colin asked. He left it on the thread, read. A minute later the phone went again." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
      { from: 'IMMY (FOOTNOTES)', text: "kincaid. where are you.", time: 'Wed 11:22 AM' }
    ] },
    { t: 'choice', id: 'e7m3_immy', style: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', time: '11:24 AM', prompt: "*She means the book. She always means the book.*", options: [
      { tag: 'The page', text: "“p. 311. Borodino. everybody won. everybody says so.”", sms: "p. 311. Borodino. everybody won. everybody says so.",
        fx: { flag: { immyNYE: 'page' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
            { from: 'IMMY (FOOTNOTES)', text: "nobody won. that's the point of borodino. it's a draw that ate an army.", time: '11:26 AM' },
            { from: 'IMMY (FOOTNOTES)', text: "happy almost new year. don't make a resolution about me. make one about footnotes.", time: '11:27 AM' }
          ] },
          { t: 'p', text: "He looked at the ceiling for a while, which was where resolutions were kept, and then went back to the village with the river in front of it." }
        ] },
      { tag: 'Fight', text: "“p. 311. he should've sent the Guard.”", sms: "p. 311. he should've sent the Guard.",
        fx: { flag: { immyNYE: 'fight' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
            { from: 'IMMY (FOOTNOTES)', text: "HE WAS RIGHT NOT TO and i'll fight you about it on the 11th. bring the book.", time: '11:25 AM' }
          ] },
          { t: 'p', text: "Capitals. He had got capitals out of her in under a minute. He put that down as a result and turned the page to see if the Guard agreed with her." }
        ] },
      { tag: 'Plans', text: "“What are you doing for new year's?”", sms: "What are you doing for new year's?",
        fx: { flag: { immyNYE: 'plans' } },
        blocks: [
          { t: 'phone', app: 'sms', owner: 'wes', thread: 'IMMY (FOOTNOTES)', items: [
            { from: 'IMMY (FOOTNOTES)', text: "a party in broad ripple with people who think napoleon was short. you?", time: '11:26 AM' },
            { from: 'wes', text: "A basement in Carmel.", time: '11:27 AM' },
            { from: 'IMMY (FOOTNOTES)', text: "of course it is. see you the 11th, kincaid.", time: '11:28 AM' }
          ] },
          { t: 'p', text: "He had not said which basement. He had two on the calendar this week, and only one of them was in Carmel, and she had not asked." }
        ] }
    ] },
    { t: 'p', text: "Down the hall his mother was on the kitchen phone with somebody about a ham. He put the phone face down on the arm of the couch and read until the army reached the hill." }
  ],
  next: 'basement_30'
});
