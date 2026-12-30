/* Genre library for the sound picker in My songs. General starting points, kept by hand.
   Each genre names one sound for each part id: picked, strum, answer, pad, bass, perc, harmony (null = left out). */
window.SR_GENRES = {
 "note": "Starting points from general music knowledge, not from the sourced research in the other tabs. The example songs and sounds were not measured. There is no fixed number of genres: Spotify's own article counted 1,742 on its genre map in 2018 and said the list keeps growing.",
 "note_src": [
  "Spotify for Artists",
  "https://artists.spotify.com/blog/how-spotify-discovers-the-genres-of-tomorrow"
 ],
 "roles": {
  "picked": "Verse instrument",
  "strum": "Hook instrument",
  "answer": "Answer melody",
  "pad": "Soft bed",
  "bass": "Bass",
  "perc": "Percussion",
  "harmony": "Harmony vocal"
 },
 "families": [
  {
   "id": "pop",
   "name": "Pop"
  },
  {
   "id": "rock",
   "name": "Rock"
  },
  {
   "id": "hiphop",
   "name": "Hip-hop"
  },
  {
   "id": "rnb",
   "name": "R&B, soul and funk"
  },
  {
   "id": "electronic",
   "name": "Electronic and dance"
  },
  {
   "id": "folk",
   "name": "Folk and country"
  },
  {
   "id": "jazz",
   "name": "Jazz, blues and gospel"
  },
  {
   "id": "latin",
   "name": "Latin and Caribbean"
  },
  {
   "id": "african",
   "name": "African"
  },
  {
   "id": "southasia",
   "name": "South Asian"
  },
  {
   "id": "world",
   "name": "East Asia, Middle East and screen"
  }
 ],
 "genres": [
  {
   "id": "acoustic-pop",
   "fam": "pop",
   "name": "Acoustic pop",
   "bpm": [
    80,
    110
   ],
   "use": "One acoustic guitar leads. Light bass and percussion, a soft pad.",
   "songs": [
    [
     "Budapest",
     "George Ezra"
    ],
    [
     "I'm Yours",
     "Jason Mraz"
    ]
   ],
   "parts": {
    "picked": "Acoustic guitar, steel strings",
    "strum": "The same guitar, strummed",
    "answer": "Clean electric guitar",
    "pad": "Warm synth pad",
    "bass": "Electric bass, played with fingers",
    "perc": "Shaker and soft kick",
    "harmony": "Harmony a third above, on line endings"
   }
  },
  {
   "id": "piano-ballad",
   "fam": "pop",
   "name": "Piano ballad",
   "bpm": [
    60,
    80
   ],
   "use": "Piano and voice carry it. Strings rise in the last chorus.",
   "songs": [
    [
     "Someone Like You",
     "Adele"
    ],
    [
     "All of Me",
     "John Legend"
    ]
   ],
   "parts": {
    "picked": "Piano, broken chords",
    "strum": "Piano chords",
    "answer": "Piano, high octave",
    "pad": "Strings, long notes",
    "bass": null,
    "perc": null,
    "harmony": "Harmony a third above, on line endings"
   }
  },
  {
   "id": "synth-pop",
   "fam": "pop",
   "name": "Synth-pop",
   "bpm": [
    100,
    130
   ],
   "use": "Synths play everything: a bright lead, a synth bass and a drum machine.",
   "songs": [
    [
     "Blinding Lights",
     "The Weeknd"
    ],
    [
     "Take On Me",
     "a-ha"
    ]
   ],
   "parts": {
    "picked": "Plucked synth",
    "strum": "Synth chords, bright",
    "answer": "Bright synth lead",
    "pad": "Warm synth pad",
    "bass": "Synth bass",
    "perc": "Drum machine, 80s style",
    "harmony": "Double the lead: a second take of the same notes"
   }
  },
  {
   "id": "dance-pop",
   "fam": "pop",
   "name": "Dance-pop",
   "bpm": [
    110,
    128
   ],
   "use": "A four-on-the-floor kick, a bouncing bass line, claps and bright chords.",
   "songs": [
    [
     "Levitating",
     "Dua Lipa"
    ],
    [
     "Dancing Queen",
     "ABBA"
    ]
   ],
   "parts": {
    "picked": "Muted electric guitar",
    "strum": "Piano chords",
    "answer": "Strings line",
    "pad": "Warm synth pad",
    "bass": "Funk bass line",
    "perc": "Four-on-the-floor kick and claps",
    "harmony": "Stacked “ooh” voices, 3 takes"
   }
  },
  {
   "id": "bedroom-pop",
   "fam": "pop",
   "name": "Bedroom and alt-pop",
   "bpm": [
    60,
    100
   ],
   "use": "Very few sounds. A close, quiet voice, a sub bass and small percussion.",
   "songs": [
    [
     "when the party's over",
     "Billie Eilish"
    ],
    [
     "Ocean Eyes",
     "Billie Eilish"
    ]
   ],
   "parts": {
    "picked": "Electric piano",
    "strum": "Electric piano chords",
    "answer": "Chopped piece of your own hook",
    "pad": "Stacked “ooh” voices",
    "bass": "Sub bass",
    "perc": "Finger snaps and claps",
    "harmony": "Double the lead: a second take of the same notes"
   }
  },
  {
   "id": "k-pop",
   "fam": "pop",
   "name": "K-pop",
   "bpm": [
    100,
    130
   ],
   "use": "Polished dance production. Sections change sound often; big stacked vocals.",
   "songs": [
    [
     "Dynamite",
     "BTS"
    ],
    [
     "How You Like That",
     "BLACKPINK"
    ]
   ],
   "parts": {
    "picked": "Plucked synth",
    "strum": "Synth chords, bright",
    "answer": "Bright synth lead",
    "pad": "Warm synth pad",
    "bass": "Synth bass",
    "perc": "Four-on-the-floor kick and claps",
    "harmony": "Stacked “ooh” voices, 3 takes"
   }
  },
  {
   "id": "classic-rock",
   "fam": "rock",
   "name": "Classic rock",
   "bpm": [
    100,
    140
   ],
   "use": "Two electric guitars, bass and a live drum kit. A guitar riff is the hook.",
   "songs": [
    [
     "Back in Black",
     "AC/DC"
    ],
    [
     "Sweet Child o' Mine",
     "Guns N' Roses"
    ]
   ],
   "parts": {
    "picked": "Electric guitar riff",
    "strum": "Overdriven electric guitar chords",
    "answer": "Electric guitar solo line",
    "pad": null,
    "bass": "Electric bass, played with a pick",
    "perc": "Live rock drum kit",
    "harmony": "Harmony a third above, on line endings"
   }
  },
  {
   "id": "indie-rock",
   "fam": "rock",
   "name": "Indie rock",
   "bpm": [
    85,
    150
   ],
   "use": "Guitars with some grit, a steady bass and a tight drum kit.",
   "songs": [
    [
     "Do I Wanna Know?",
     "Arctic Monkeys"
    ],
    [
     "Mr. Brightside",
     "The Killers"
    ]
   ],
   "parts": {
    "picked": "Clean electric guitar",
    "strum": "Overdriven electric guitar chords",
    "answer": "Electric guitar riff",
    "pad": null,
    "bass": "Electric bass, played with a pick",
    "perc": "Live rock drum kit",
    "harmony": "Double the lead: a second take of the same notes"
   }
  },
  {
   "id": "soft-rock",
   "fam": "rock",
   "name": "Soft rock and pop rock",
   "bpm": [
    70,
    120
   ],
   "use": "Acoustic and electric guitars together, piano, and a gentle drum kit.",
   "songs": [
    [
     "Yellow",
     "Coldplay"
    ],
    [
     "Iris",
     "Goo Goo Dolls"
    ]
   ],
   "parts": {
    "picked": "Acoustic guitar, steel strings",
    "strum": "Overdriven electric guitar chords",
    "answer": "Clean electric guitar",
    "pad": "Strings, long notes",
    "bass": "Electric bass, played with fingers",
    "perc": "Live drum kit, soft",
    "harmony": "Harmony a third above, on line endings"
   }
  },
  {
   "id": "metal",
   "fam": "rock",
   "name": "Metal",
   "bpm": [
    100,
    200
   ],
   "use": "Heavily distorted guitars, fast double-kick drums and a loud bass.",
   "songs": [
    [
     "Enter Sandman",
     "Metallica"
    ],
    [
     "Paranoid",
     "Black Sabbath"
    ]
   ],
   "parts": {
    "picked": "Distorted guitar riff",
    "strum": "Distorted power chords",
    "answer": "Electric guitar solo line",
    "pad": null,
    "bass": "Electric bass, played with a pick",
    "perc": "Heavy drum kit, double kick",
    "harmony": null
   }
  },
  {
   "id": "punk",
   "fam": "rock",
   "name": "Punk",
   "bpm": [
    150,
    200
   ],
   "use": "Fast, loud and simple: power chords, bass and drums.",
   "songs": [
    [
     "Blitzkrieg Bop",
     "Ramones"
    ],
    [
     "Basket Case",
     "Green Day"
    ]
   ],
   "parts": {
    "picked": "Distorted power chords",
    "strum": "Distorted power chords",
    "answer": null,
    "pad": null,
    "bass": "Electric bass, played with a pick",
    "perc": "Fast live drum kit",
    "harmony": "Shouted group vocals"
   }
  },
  {
   "id": "boom-bap",
   "fam": "hiphop",
   "name": "Boom bap",
   "bpm": [
    85,
    100
   ],
   "use": "A sampled loop over a hard kick and snare.",
   "songs": [
    [
     "N.Y. State of Mind",
     "Nas"
    ],
    [
     "Juicy",
     "The Notorious B.I.G."
    ]
   ],
   "parts": {
    "picked": "Sampled piano or jazz loop",
    "strum": "The same loop, fuller",
    "answer": "Scratches or a vocal sample",
    "pad": null,
    "bass": "Sub bass",
    "perc": "Boom bap kick and snare",
    "harmony": null
   }
  },
  {
   "id": "trap",
   "fam": "hiphop",
   "name": "Trap",
   "bpm": [
    130,
    160
   ],
   "use": "A long 808 bass, fast hi-hats and a dark, simple melody.",
   "songs": [
    [
     "Mask Off",
     "Future"
    ],
    [
     "SICKO MODE",
     "Travis Scott"
    ]
   ],
   "parts": {
    "picked": "Dark bell or piano loop",
    "strum": "The same loop, fuller",
    "answer": "Soft synth lead",
    "pad": "Dark synth pad",
    "bass": "808 bass",
    "perc": "808 kick, snare and hi-hats",
    "harmony": "Ad-libs between lines"
   }
  },
  {
   "id": "melodic-rap",
   "fam": "hiphop",
   "name": "Melodic rap",
   "bpm": [
    80,
    100
   ],
   "use": "A sung hook over 808 drums and one melodic loop.",
   "songs": [
    [
     "Sunflower",
     "Post Malone and Swae Lee"
    ],
    [
     "Softly",
     "Karan Aujla and Ikky"
    ]
   ],
   "parts": {
    "picked": "Guitar or keys loop",
    "strum": "The same loop, fuller",
    "answer": "Soft synth lead",
    "pad": "Warm synth pad",
    "bass": "808 bass",
    "perc": "808 kick, snare and hi-hats",
    "harmony": "Double the lead: a second take of the same notes"
   }
  },
  {
   "id": "lofi",
   "fam": "hiphop",
   "name": "Lo-fi hip-hop",
   "bpm": [
    70,
    90
   ],
   "use": "Dusty electric piano chords, a soft swung beat and vinyl crackle.",
   "songs": [
    [
     "Feather",
     "Nujabes"
    ],
    [
     "Luv(sic) Part 3",
     "Nujabes"
    ]
   ],
   "parts": {
    "picked": "Electric piano",
    "strum": "Electric piano chords",
    "answer": "Muted jazz guitar",
    "pad": "Vinyl crackle and room noise",
    "bass": "Upright bass",
    "perc": "Lo-fi electronic kit",
    "harmony": null
   }
  },
  {
   "id": "drill",
   "fam": "hiphop",
   "name": "Drill",
   "bpm": [
    138,
    145
   ],
   "use": "Sliding 808 bass, skipping hi-hats and a dark melody.",
   "songs": [
    [
     "Dior",
     "Pop Smoke"
    ],
    [
     "Welcome to the Party",
     "Pop Smoke"
    ]
   ],
   "parts": {
    "picked": "Dark piano or string loop",
    "strum": "The same loop, fuller",
    "answer": null,
    "pad": "Dark synth pad",
    "bass": "Sliding 808 bass",
    "perc": "Drill hi-hats, kick and snare",
    "harmony": "Ad-libs between lines"
   }
  },
  {
   "id": "soul",
   "fam": "rnb",
   "name": "Classic soul",
   "bpm": [
    60,
    110
   ],
   "use": "A live band with horns, organ and backing singers.",
   "songs": [
    [
     "Let's Stay Together",
     "Al Green"
    ],
    [
     "A Change Is Gonna Come",
     "Sam Cooke"
    ]
   ],
   "parts": {
    "picked": "Clean electric guitar",
    "strum": "Soft organ",
    "answer": "Horn section",
    "pad": "Strings, long notes",
    "bass": "Electric bass, played with fingers",
    "perc": "Live drum kit, soft",
    "harmony": "Backing singers answering the lead"
   }
  },
  {
   "id": "rnb",
   "fam": "rnb",
   "name": "Contemporary R&B",
   "bpm": [
    60,
    100
   ],
   "use": "Smooth electric piano or guitar, a deep bass and a slow, spacious beat.",
   "songs": [
    [
     "Best Part",
     "Daniel Caesar ft. H.E.R."
    ],
    [
     "Excuses",
     "AP Dhillon"
    ]
   ],
   "parts": {
    "picked": "Electric piano",
    "strum": "Electric piano chords",
    "answer": "Clean electric guitar",
    "pad": "Warm synth pad",
    "bass": "Sub bass",
    "perc": "One soft kick, half-time",
    "harmony": "Stacked “ooh” voices, 3 takes"
   }
  },
  {
   "id": "neo-soul",
   "fam": "rnb",
   "name": "Neo-soul",
   "bpm": [
    70,
    95
   ],
   "use": "Warm electric piano, a loose live drummer and a melodic bass.",
   "songs": [
    [
     "Untitled (How Does It Feel)",
     "D'Angelo"
    ],
    [
     "On & On",
     "Erykah Badu"
    ]
   ],
   "parts": {
    "picked": "Electric piano",
    "strum": "Electric piano chords",
    "answer": "Muted jazz guitar",
    "pad": "Soft organ",
    "bass": "Electric bass, played with fingers",
    "perc": "Brushed drum kit",
    "harmony": "Stacked “ooh” voices, 3 takes"
   }
  },
  {
   "id": "funk",
   "fam": "rnb",
   "name": "Funk",
   "bpm": [
    95,
    120
   ],
   "use": "The bass line and a scratchy rhythm guitar lead. Horns punch in.",
   "songs": [
    [
     "Superstition",
     "Stevie Wonder"
    ],
    [
     "Uptown Funk",
     "Mark Ronson ft. Bruno Mars"
    ]
   ],
   "parts": {
    "picked": "Muted electric guitar",
    "strum": "Clavinet",
    "answer": "Horn section",
    "pad": null,
    "bass": "Funk bass line",
    "perc": "Tight live drum kit",
    "harmony": "Shouted group vocals"
   }
  },
  {
   "id": "disco",
   "fam": "rnb",
   "name": "Disco",
   "bpm": [
    110,
    125
   ],
   "use": "Four-on-the-floor kick, open hi-hats, a moving bass line and strings.",
   "songs": [
    [
     "Stayin' Alive",
     "Bee Gees"
    ],
    [
     "I Will Survive",
     "Gloria Gaynor"
    ]
   ],
   "parts": {
    "picked": "Muted electric guitar",
    "strum": "Piano chords",
    "answer": "Strings line",
    "pad": "Strings, long notes",
    "bass": "Funk bass line",
    "perc": "Four-on-the-floor kick and claps",
    "harmony": "Stacked “ooh” voices, 3 takes"
   }
  },
  {
   "id": "house",
   "fam": "electronic",
   "name": "House",
   "bpm": [
    118,
    128
   ],
   "use": "Four-on-the-floor kick, piano or organ stabs and a round bass.",
   "songs": [
    [
     "One More Time",
     "Daft Punk"
    ],
    [
     "Show Me Love",
     "Robin S."
    ]
   ],
   "parts": {
    "picked": "Piano chords",
    "strum": "Piano chords",
    "answer": "Vocal chop",
    "pad": "Warm synth pad",
    "bass": "Synth bass",
    "perc": "Four-on-the-floor kick and claps",
    "harmony": null
   }
  },
  {
   "id": "edm",
   "fam": "electronic",
   "name": "Festival EDM",
   "bpm": [
    124,
    130
   ],
   "use": "A quiet verse builds to a loud synth drop.",
   "songs": [
    [
     "Levels",
     "Avicii"
    ],
    [
     "Titanium",
     "David Guetta ft. Sia"
    ]
   ],
   "parts": {
    "picked": "Piano chords",
    "strum": "Big saw synth chords",
    "answer": "Bright synth lead",
    "pad": "Warm synth pad",
    "bass": "Synth bass",
    "perc": "Four-on-the-floor kick and claps",
    "harmony": "Stacked “ooh” voices, 3 takes"
   }
  },
  {
   "id": "techno",
   "fam": "electronic",
   "name": "Techno",
   "bpm": [
    125,
    140
   ],
   "use": "A relentless kick and repeating synth patterns. Few or no words.",
   "songs": [
    [
     "Strings of Life",
     "Derrick May"
    ],
    [
     "Born Slippy .NUXX",
     "Underworld"
    ]
   ],
   "parts": {
    "picked": "Repeating synth pattern",
    "strum": "Repeating synth pattern",
    "answer": "Bright synth lead",
    "pad": "Dark synth pad",
    "bass": "Synth bass",
    "perc": "Four-on-the-floor kick and hats",
    "harmony": null
   }
  },
  {
   "id": "dnb",
   "fam": "electronic",
   "name": "Drum and bass",
   "bpm": [
    165,
    180
   ],
   "use": "Very fast broken drums over a deep, slow bass.",
   "songs": [
    [
     "Inner City Life",
     "Goldie"
    ],
    [
     "Tarantula",
     "Pendulum"
    ]
   ],
   "parts": {
    "picked": "Electric piano",
    "strum": "Warm synth pad chords",
    "answer": "Vocal chop",
    "pad": "Warm synth pad",
    "bass": "Sub bass",
    "perc": "Fast breakbeat drums",
    "harmony": null
   }
  },
  {
   "id": "ambient",
   "fam": "electronic",
   "name": "Ambient",
   "bpm": [
    50,
    90
   ],
   "use": "Slow, soft layers with no beat.",
   "songs": [
    [
     "An Ending (Ascent)",
     "Brian Eno"
    ],
    [
     "Weightless",
     "Marconi Union"
    ]
   ],
   "parts": {
    "picked": "Piano, soft and slow",
    "strum": "Warm synth pad",
    "answer": "Piano, high octave",
    "pad": "Warm synth pad",
    "bass": null,
    "perc": null,
    "harmony": "Stacked “ooh” voices, 3 takes"
   }
  },
  {
   "id": "folk",
   "fam": "folk",
   "name": "Folk",
   "bpm": [
    70,
    120
   ],
   "use": "A voice and an acoustic guitar. Sometimes a harmonica.",
   "songs": [
    [
     "Blowin' in the Wind",
     "Bob Dylan"
    ],
    [
     "The Sound of Silence",
     "Simon and Garfunkel"
    ]
   ],
   "parts": {
    "picked": "Acoustic guitar, steel strings",
    "strum": "The same guitar, strummed",
    "answer": "Harmonica",
    "pad": null,
    "bass": null,
    "perc": null,
    "harmony": "Harmony a third above, on line endings"
   }
  },
  {
   "id": "indie-folk",
   "fam": "folk",
   "name": "Indie folk",
   "bpm": [
    70,
    110
   ],
   "use": "Acoustic guitar, foot stomps, claps and group voices.",
   "songs": [
    [
     "Skinny Love",
     "Bon Iver"
    ],
    [
     "Ho Hey",
     "The Lumineers"
    ]
   ],
   "parts": {
    "picked": "Acoustic guitar, steel strings",
    "strum": "The same guitar, strummed",
    "answer": "Mandolin or banjo",
    "pad": "Strings, long notes",
    "bass": "Upright bass",
    "perc": "Foot stomps and claps",
    "harmony": "Shouted group vocals"
   }
  },
  {
   "id": "country",
   "fam": "folk",
   "name": "Country",
   "bpm": [
    70,
    120
   ],
   "use": "Acoustic guitar, pedal steel or fiddle, bass and a simple drum kit.",
   "songs": [
    [
     "Jolene",
     "Dolly Parton"
    ],
    [
     "Tennessee Whiskey",
     "Chris Stapleton"
    ]
   ],
   "parts": {
    "picked": "Acoustic guitar, steel strings",
    "strum": "The same guitar, strummed",
    "answer": "Pedal steel guitar or fiddle",
    "pad": "Soft organ",
    "bass": "Electric bass, played with fingers",
    "perc": "Brushed drum kit",
    "harmony": "Harmony a third above, on line endings"
   }
  },
  {
   "id": "blues",
   "fam": "jazz",
   "name": "Blues",
   "bpm": [
    60,
    120
   ],
   "use": "An electric guitar answers each sung line. Bass, drums and organ.",
   "songs": [
    [
     "The Thrill Is Gone",
     "B.B. King"
    ],
    [
     "Hoochie Coochie Man",
     "Muddy Waters"
    ]
   ],
   "parts": {
    "picked": "Clean electric guitar",
    "strum": "Soft organ",
    "answer": "Electric guitar solo line",
    "pad": null,
    "bass": "Electric bass, played with fingers",
    "perc": "Live drum kit, soft",
    "harmony": null
   }
  },
  {
   "id": "jazz",
   "fam": "jazz",
   "name": "Jazz standard",
   "bpm": [
    60,
    180
   ],
   "use": "Piano, upright bass and brushed drums. A horn takes solos.",
   "songs": [
    [
     "Fly Me to the Moon",
     "Frank Sinatra"
    ],
    [
     "Take Five",
     "The Dave Brubeck Quartet"
    ]
   ],
   "parts": {
    "picked": "Piano, broken chords",
    "strum": "Piano chords",
    "answer": "Saxophone or trumpet",
    "pad": "Strings, long notes",
    "bass": "Upright bass",
    "perc": "Brushed drum kit",
    "harmony": null
   }
  },
  {
   "id": "bossa",
   "fam": "jazz",
   "name": "Bossa nova",
   "bpm": [
    110,
    140
   ],
   "use": "A nylon guitar plays a soft syncopated pattern. Light percussion.",
   "songs": [
    [
     "The Girl from Ipanema",
     "Stan Getz and João Gilberto"
    ],
    [
     "Corcovado",
     "Antônio Carlos Jobim"
    ]
   ],
   "parts": {
    "picked": "Nylon-string guitar",
    "strum": "Nylon-string guitar, fuller",
    "answer": "Saxophone or trumpet",
    "pad": null,
    "bass": "Upright bass",
    "perc": "Shaker and rim clicks",
    "harmony": null
   }
  },
  {
   "id": "gospel",
   "fam": "jazz",
   "name": "Gospel",
   "bpm": [
    60,
    130
   ],
   "use": "Piano or organ, a choir and hand claps.",
   "songs": [
    [
     "Oh Happy Day",
     "The Edwin Hawkins Singers"
    ],
    [
     "Amazing Grace",
     "Aretha Franklin"
    ]
   ],
   "parts": {
    "picked": "Piano, broken chords",
    "strum": "Soft organ",
    "answer": "Piano, high octave",
    "pad": "Soft organ",
    "bass": "Electric bass, played with fingers",
    "perc": "Hand claps and tambourine",
    "harmony": "Choir answering the lead"
   }
  },
  {
   "id": "reggaeton",
   "fam": "latin",
   "name": "Reggaeton",
   "bpm": [
    85,
    100
   ],
   "use": "The dembow drum pattern under a simple guitar or synth loop.",
   "songs": [
    [
     "Gasolina",
     "Daddy Yankee"
    ],
    [
     "Despacito",
     "Luis Fonsi and Daddy Yankee"
    ]
   ],
   "parts": {
    "picked": "Nylon-string guitar",
    "strum": "Plucked synth",
    "answer": "Bright synth lead",
    "pad": "Warm synth pad",
    "bass": "Sub bass",
    "perc": "Dembow kick and snare",
    "harmony": "Double the lead: a second take of the same notes"
   }
  },
  {
   "id": "salsa",
   "fam": "latin",
   "name": "Salsa",
   "bpm": [
    160,
    220
   ],
   "use": "Piano patterns, congas, timbales, a horn section and a moving bass.",
   "songs": [
    [
     "Vivir Mi Vida",
     "Marc Anthony"
    ],
    [
     "Pedro Navaja",
     "Rubén Blades"
    ]
   ],
   "parts": {
    "picked": "Piano, salsa pattern",
    "strum": "Piano, salsa pattern",
    "answer": "Horn section",
    "pad": null,
    "bass": "Upright bass",
    "perc": "Congas, timbales and cowbell",
    "harmony": "Choir answering the lead"
   }
  },
  {
   "id": "reggae",
   "fam": "latin",
   "name": "Reggae",
   "bpm": [
    60,
    90
   ],
   "use": "Guitar or keys chop on the off-beat. The bass carries the tune.",
   "songs": [
    [
     "No Woman, No Cry",
     "Bob Marley and the Wailers"
    ],
    [
     "Three Little Birds",
     "Bob Marley and the Wailers"
    ]
   ],
   "parts": {
    "picked": "Off-beat guitar chops",
    "strum": "Soft organ",
    "answer": "Horn section",
    "pad": null,
    "bass": "Deep reggae bass line",
    "perc": "One-drop drum kit",
    "harmony": "Backing singers answering the lead"
   }
  },
  {
   "id": "dancehall",
   "fam": "latin",
   "name": "Dancehall",
   "bpm": [
    90,
    110
   ],
   "use": "A bouncing digital drum pattern and a heavy bass.",
   "songs": [
    [
     "Temperature",
     "Sean Paul"
    ],
    [
     "Get Busy",
     "Sean Paul"
    ]
   ],
   "parts": {
    "picked": "Plucked synth",
    "strum": "Plucked synth",
    "answer": "Bright synth lead",
    "pad": null,
    "bass": "Sub bass",
    "perc": "Dancehall kick and claps",
    "harmony": "Double the lead: a second take of the same notes"
   }
  },
  {
   "id": "afrobeats",
   "fam": "african",
   "name": "Afrobeats",
   "bpm": [
    95,
    115
   ],
   "use": "Layered percussion with a swinging kick, a soft guitar or keys line and log-drum bass.",
   "songs": [
    [
     "Essence",
     "Wizkid ft. Tems"
    ],
    [
     "Calm Down",
     "Rema"
    ]
   ],
   "parts": {
    "picked": "Clean electric guitar",
    "strum": "Electric piano chords",
    "answer": "Saxophone or trumpet",
    "pad": "Warm synth pad",
    "bass": "Sub bass",
    "perc": "Afrobeats percussion and shakers",
    "harmony": "Stacked “ooh” voices, 3 takes"
   }
  },
  {
   "id": "amapiano",
   "fam": "african",
   "name": "Amapiano",
   "bpm": [
    110,
    115
   ],
   "use": "A deep log-drum bass, shakers and soft jazzy keys.",
   "songs": [
    [
     "Water",
     "Tyla"
    ],
    [
     "Mnike",
     "Tyler ICU and Tumelo.za"
    ]
   ],
   "parts": {
    "picked": "Electric piano",
    "strum": "Electric piano chords",
    "answer": "Whistle",
    "pad": "Warm synth pad",
    "bass": "Log-drum bass",
    "perc": "Shakers and soft kick",
    "harmony": "Stacked “ooh” voices, 3 takes"
   }
  },
  {
   "id": "afrobeat",
   "fam": "african",
   "name": "Afrobeat (1970s)",
   "bpm": [
    100,
    130
   ],
   "use": "A big band: interlocking guitars, horns and long grooves.",
   "songs": [
    [
     "Zombie",
     "Fela Kuti"
    ],
    [
     "Water No Get Enemy",
     "Fela Kuti"
    ]
   ],
   "parts": {
    "picked": "Muted electric guitar",
    "strum": "Soft organ",
    "answer": "Horn section",
    "pad": null,
    "bass": "Funk bass line",
    "perc": "Live drum kit with congas",
    "harmony": "Choir answering the lead"
   }
  },
  {
   "id": "indie-hindi",
   "fam": "southasia",
   "name": "Hindi indie acoustic",
   "bpm": [
    70,
    105
   ],
   "use": "A close voice and one acoustic guitar. Very little else.",
   "songs": [
    [
     "Baarishein",
     "Anuv Jain"
    ],
    [
     "Kasoor",
     "Prateek Kuhad"
    ]
   ],
   "parts": {
    "picked": "Acoustic guitar, steel strings",
    "strum": "The same guitar, strummed",
    "answer": "Your own voice, hummed or “ooh”",
    "pad": null,
    "bass": null,
    "perc": null,
    "harmony": null
   }
  },
  {
   "id": "bollywood-romantic",
   "fam": "southasia",
   "name": "Bollywood romantic",
   "bpm": [
    60,
    100
   ],
   "use": "Piano or guitar under the voice, with strings and a soft beat that grow each chorus.",
   "songs": [
    [
     "Tum Hi Ho",
     "Arijit Singh"
    ],
    [
     "Kesariya",
     "Arijit Singh"
    ]
   ],
   "parts": {
    "picked": "Piano, broken chords",
    "strum": "Acoustic guitar, strummed",
    "answer": "Strings line",
    "pad": "Strings, long notes",
    "bass": "Electric bass, played with fingers",
    "perc": "Soft kit with dholak",
    "harmony": "Harmony a third above, on line endings"
   }
  },
  {
   "id": "ghazal",
   "fam": "southasia",
   "name": "Ghazal",
   "bpm": [
    55,
    85
   ],
   "use": "Harmonium and tabla under slow, held singing.",
   "songs": [
    [
     "Hoshwalon Ko Khabar Kya",
     "Jagjit Singh"
    ],
    [
     "Chupke Chupke Raat Din",
     "Ghulam Ali"
    ]
   ],
   "parts": {
    "picked": "Harmonium",
    "strum": "Harmonium, fuller chords",
    "answer": "Sarangi or violin",
    "pad": "One held note on Sa, like a tanpura",
    "bass": null,
    "perc": "Tabla",
    "harmony": null
   }
  },
  {
   "id": "sufi",
   "fam": "southasia",
   "name": "Sufi and qawwali",
   "bpm": [
    70,
    120
   ],
   "use": "Harmonium, tabla or dholak, hand claps and a group that repeats the lead.",
   "songs": [
    [
     "Kun Faya Kun",
     "A.R. Rahman"
    ],
    [
     "Tumhe Dillagi",
     "Nusrat Fateh Ali Khan"
    ]
   ],
   "parts": {
    "picked": "Harmonium",
    "strum": "Harmonium, fuller chords",
    "answer": "Sarangi or violin",
    "pad": "One held note on Sa, like a tanpura",
    "bass": null,
    "perc": "Tabla, dholak and hand claps",
    "harmony": "Choir answering the lead"
   }
  },
  {
   "id": "bhangra",
   "fam": "southasia",
   "name": "Bhangra and Punjabi pop",
   "bpm": [
    90,
    115
   ],
   "use": "Dhol rhythm and a tumbi riff, often over a hip-hop beat.",
   "songs": [
    [
     "Mundian To Bach Ke",
     "Panjabi MC"
    ],
    [
     "Brown Rang",
     "Yo Yo Honey Singh"
    ]
   ],
   "parts": {
    "picked": "Tumbi-style riff",
    "strum": "Plucked synth",
    "answer": "Tumbi-style riff",
    "pad": null,
    "bass": "Sub bass",
    "perc": "Dhol and claps",
    "harmony": "Shouted group vocals"
   }
  },
  {
   "id": "punjabi-rnb",
   "fam": "southasia",
   "name": "Punjabi R&B and hip-hop",
   "bpm": [
    80,
    100
   ],
   "use": "A low, relaxed voice over an R&B beat with a guitar or keys loop.",
   "songs": [
    [
     "Excuses",
     "AP Dhillon"
    ],
    [
     "Softly",
     "Karan Aujla and Ikky"
    ]
   ],
   "parts": {
    "picked": "Guitar or keys loop",
    "strum": "The same loop, fuller",
    "answer": "Soft synth lead",
    "pad": "Warm synth pad",
    "bass": "808 bass",
    "perc": "808 kick, snare and hi-hats",
    "harmony": "Double the lead: a second take of the same notes"
   }
  },
  {
   "id": "desi-hiphop",
   "fam": "southasia",
   "name": "Desi hip-hop",
   "bpm": [
    85,
    100
   ],
   "use": "Hindi or Punjabi rap over boom bap or trap drums, often with an Indian sample.",
   "songs": [
    [
     "Apna Time Aayega",
     "Ranveer Singh and DIVINE"
    ],
    [
     "Mere Gully Mein",
     "DIVINE and Naezy"
    ]
   ],
   "parts": {
    "picked": "Sampled Indian loop",
    "strum": "The same loop, fuller",
    "answer": "Scratches or a vocal sample",
    "pad": null,
    "bass": "808 bass",
    "perc": "Boom bap kick and snare",
    "harmony": "Ad-libs between lines"
   }
  },
  {
   "id": "indian-folk",
   "fam": "southasia",
   "name": "Indian folk",
   "bpm": [
    80,
    130
   ],
   "use": "Dholak, harmonium and a bowed or plucked folk instrument. Group singing.",
   "songs": [
    [
     "Kesariya Balam",
     "Traditional (Rajasthani)"
    ],
    [
     "Nimbooda",
     "Traditional (Rajasthani)"
    ]
   ],
   "parts": {
    "picked": "Harmonium",
    "strum": "Harmonium, fuller chords",
    "answer": "Sarangi or violin",
    "pad": "One held note on Sa, like a tanpura",
    "bass": null,
    "perc": "Dholak and hand cymbals",
    "harmony": "Choir answering the lead"
   }
  },
  {
   "id": "city-pop",
   "fam": "world",
   "name": "Japanese city pop",
   "bpm": [
    95,
    120
   ],
   "use": "Funk bass, bright electric piano, horns and clean guitar.",
   "songs": [
    [
     "Plastic Love",
     "Mariya Takeuchi"
    ],
    [
     "Stay with Me",
     "Miki Matsubara"
    ]
   ],
   "parts": {
    "picked": "Clean electric guitar",
    "strum": "Electric piano chords",
    "answer": "Saxophone or trumpet",
    "pad": "Strings, long notes",
    "bass": "Funk bass line",
    "perc": "Tight live drum kit",
    "harmony": "Stacked “ooh” voices, 3 takes"
   }
  },
  {
   "id": "arabic-pop",
   "fam": "world",
   "name": "Arabic pop",
   "bpm": [
    90,
    130
   ],
   "use": "Oud or qanun, a string section and darbuka hand drums.",
   "songs": [
    [
     "Tamally Maak",
     "Amr Diab"
    ],
    [
     "Nour El Ain",
     "Amr Diab"
    ]
   ],
   "parts": {
    "picked": "Oud or nylon-string guitar",
    "strum": "Strings, rhythmic",
    "answer": "Strings line",
    "pad": "Strings, long notes",
    "bass": "Electric bass, played with fingers",
    "perc": "Darbuka and frame drums",
    "harmony": "Choir answering the lead"
   }
  },
  {
   "id": "cinematic",
   "fam": "world",
   "name": "Orchestral and film score",
   "bpm": [
    50,
    140
   ],
   "use": "A full orchestra: strings, brass, piano and big drums.",
   "songs": [
    [
     "Time",
     "Hans Zimmer"
    ],
    [
     "Hedwig's Theme",
     "John Williams"
    ]
   ],
   "parts": {
    "picked": "Piano, soft and slow",
    "strum": "Strings, rhythmic",
    "answer": "Horn section",
    "pad": "Strings, long notes",
    "bass": "Low strings",
    "perc": "Orchestral drums and timpani",
    "harmony": "Choir answering the lead"
   }
  }
 ]
};
