PART('nye_fork', {
  title: "Maybe",
  location: "The Kincaid house · the den, at the Dell",
  time: 'Thu Dec 31, 2009 · 7:35 PM',
  pov: 'wes',
  heat: 0,
  blocks: [
    { t: 'p', text: "Facebook came up first, as it always did on the Dell, because somebody in that house had made it the home page and nobody would admit to it. He moved the arrow across Teddy’s third-grade school picture and clicked on Events." },
    { t: 'phone', app: 'fb', owner: 'wes', items: [
      { kind: 'post', from: 'kyle_brandt', text: "NYE @ BRANDTS (BASEMENT RULES APPLY). Thursday, December 31 · 9:00pm. 74 Attending · 1 Maybe. “bring ice. bring ur dignity. leave 1 of those at the door”", time: 'Today' }
    ] },
    { t: 'p', text: "Seventy-four faces in a column, most of them Carmel High ’09, home from fourteen colleges. One Maybe. He did not need to click to see whose. It had been his since finals week, when it was the only answer he had." },
    { t: 'phone', app: 'sms', owner: 'wes', thread: 'hannah', items: [
      { from: 'hannah', text: "you coming or are you being a maybe. i've got the cooler. cole mahler rsvp'd yes an hour ago, fyi, so decide like a person who knows that.", time: 'Thu 7:36 PM' }
    ] },
    { t: 'p', text: "He scrolled up. There it was, a little way down the column, between a kid who had played tuba and a girl who had been homecoming queen: a face he had not been in a room with on purpose since a spring. It had said yes an hour ago, and it had not said why." },
    { t: 'p', text: "In the kitchen Teddy was testing pot lids against each other for pitch, one clang at a time, like a man tuning a piano with a hammer. Carole King came on, and his mother turned her up. Under that, Lincoln’s voice, patient and grave: “But who decides when you begin? Is there an official?” And Nora: “There’s a ball. You watch the ball.” “Whose ball?” “*New York’s,* Lincoln.”" },
    { t: 'p', text: "The phone was in his hand with the ringer up. Midnight here was eleven in Illinois, and eleven was the hour the desk called. Wherever he was at midnight, it would be in his pocket." },
    { t: 'choice', id: 'e7c5_nye', style: 'action', prompt: "*One Maybe on a list of seventy-five.*", options: [
      { tag: 'Brandt’s', text: "Go to Kyle’s. Hannah has a cooler and Cole Mahler said yes.",
        fx: { flag: { nye: 'brandts' }, log: "New Year’s Eve. One Maybe on a list of seventy-five." },
        goto: 'brandts' },
      { tag: 'Home', text: "Stay. Teddy has two pot lids and no percussion section.",
        fx: { stat: { 'nora.trust': 1 }, flag: { nye: 'home' }, log: "New Year’s Eve. One Maybe on a list of seventy-five." },
        goto: 'home_nye' }
    ] }
  ]
});
