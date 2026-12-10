// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE — every piece of text on the invite lives here.
//  Placeholders are marked with [square brackets].
// ─────────────────────────────────────────────────────────────

const weddingDetails = {
  couple: {
    partnerOne: 'Vusa',
    partnerTwo: 'Matie',
    initials: 'V & M', // shown on the envelope's wax seal
  },

  // Used by the countdown, the "Add to calendar" button and the live programme.
  // Format: YYYY-MM-DDTHH:MM:SS (local time in Bulawayo)
  dateTime: '2026-12-11T10:30:00',
  endDateTime: '2026-12-11T16:30:00',

  // How the date is written on the invite
  displayDate: 'Friday, 11 December 2026',
  displayTime: '10:30 AM – 4:30 PM',

  eyebrow: 'A celebration of love',
  invitationLine:
    'Together with their families, request the pleasure of your company at the celebration of their marriage',

  message: '“Two hearts, one journey, a lifetime of love.”',

  masterOfCeremony: 'Zazae',

  venue: {
    name: 'Grayson Manor',
    address: '71 Burnside Road, Bulawayo',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Grayson+Manor+71+Burnside+Road+Bulawayo',
  },

  // The day's programme. Times are 24h "HH:MM"; `end` is optional.
  programme: [
    {
      id: 'morning',
      label: 'Morning',
      title: 'Getting Ready',
      location: 'Mpopoma & Nkulumane',
      items: [
        { start: '09:00', end: '10:00', title: 'Departure from home', notes: ['Mpopoma and Nkulumane'] },
        { start: '10:00', end: '10:30', title: 'Arrival at the venue and final touch-ups' },
      ],
    },
    {
      id: 'ceremony',
      label: 'Ceremony',
      title: 'Wedding Ceremony',
      location: 'Grayson Manor Gardens',
      items: [
        { start: '10:30', end: '11:00', title: 'Entrance of parents, bridal party, groom and bride' },
        { start: '11:00', end: '11:15', title: 'Song and opening prayer', notes: ['Hymn 194', 'Prayer – Elder P. Nyoni'] },
        { start: '11:15', end: '12:00', title: 'Wedding ceremony and congratulatory line' },
        { start: '12:00', end: '13:00', title: 'Photography, snacks and mocktails' },
      ],
    },
    {
      id: 'reception',
      label: 'Reception',
      title: 'The Celebration Continues',
      location: 'Grayson Manor Hall',
      items: [
        {
          start: '13:00',
          end: '13:15',
          title: 'Bridal entrance and introductions',
          notes: ['Bride’s side – Pride Ncube', 'Groom’s side – Mzingaye Ngwenya'],
        },
        { start: '13:15', end: '14:15', title: 'Lunch' },
        { start: '14:15', end: '14:30', title: 'Bridal team dance' },
        { start: '14:30', end: '14:40', title: 'Couples games' },
        { start: '14:40', end: '14:55', title: 'Bridal team dance' },
        { start: '14:55', end: '15:10', title: 'UVM Dance Group' },
        { start: '15:10', end: '15:40', title: 'Gifts, bridal dance and bride-and-groom games' },
        {
          start: '15:40',
          end: '16:00',
          title: 'Cake cutting and speeches',
          notes: ['Speeches – Golden Ncwadi and Glent Moyo'],
        },
        { start: '16:00', end: '16:15', title: 'UVM Group dance and dance for all' },
        {
          start: '16:15',
          end: '16:30',
          title: 'Toast, vote of thanks and closing prayer',
          notes: ['Vote of thanks – Baba M. Ndlovu', 'Closing prayer – Mama NaRich'],
        },
        { start: '16:30', title: 'Departure' },
      ],
    },
  ],

  serviceProviders: [
    { role: 'Pastor', name: 'Pastor Hlongwane' },
    { role: 'Master of Ceremony', name: 'Patrick Ndlovu “Zazae”' },
    { role: 'Décor & Catering', name: 'Perfect Touch' },
    { role: 'Photography & Videography', name: 'MNS Photography' },
    { role: 'DJ', name: 'Big Elephant' },
  ],

  dressCode: {
    title: '[Formal / Garden Formal]',
    note: 'We would love to see you in shades of green.',
    // Swatches shown to guests (hex colours)
    colours: ['#1f3d2b', '#3f6b4c', '#7fa27f', '#b9cfb2', '#e8efe3'],
  },

  rsvp: {
    deadline: '[RSVP date]',
    // Option A: a form service URL (e.g. Formspree) — responses are POSTed as JSON
    formEndpoint: '',
    // Option B: if no endpoint is set, submitting opens an email to this address
    email: '[rsvp@example.com]',
  },

  faqs: [
    { q: 'Can I bring a plus one?', a: '[Your answer here]' },
    { q: 'Are children welcome?', a: '[Your answer here]' },
    { q: 'Is there parking at the venue?', a: '[Your answer here]' },
    { q: 'Do you have a gift registry?', a: '[Your answer here]' },
  ],

  closing: 'Thank you for celebrating with us',
}

export default weddingDetails
