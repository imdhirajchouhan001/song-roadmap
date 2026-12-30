/* Genre library for the sound picker in My songs. General starting points, kept by hand.
   Each genre names one sound for each part id: picked, strum, answer, pad, bass, perc, harmony (null = left out). */
window.SR_GENRES = {
 "note": "Starting points from general music knowledge, not from the sourced research in the other tabs. The example songs are real releases named from memory; they and the sounds were not measured, and “best known” is my judgement. There is no fixed number of genres: Spotify's own article counted 1,742 on its genre map in 2018 and said the list keeps growing.",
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
   "name": "East Asia and the Middle East"
  },
  {
   "id": "europe",
   "name": "European song traditions"
  },
  {
   "id": "stage",
   "name": "Screen, stage and classical"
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
     "I'm Yours",
     "Jason Mraz"
    ],
    [
     "Budapest",
     "George Ezra"
    ],
    [
     "Riptide",
     "Vance Joy"
    ],
    [
     "Photograph",
     "Ed Sheeran"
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
   },
   "logic": "Indie"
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
    ],
    [
     "Let It Be",
     "The Beatles"
    ],
    [
     "Stay",
     "Rihanna ft. Mikky Ekko"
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
   },
   "logic": ""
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
    ],
    [
     "Just Can't Get Enough",
     "Depeche Mode"
    ],
    [
     "Sweet Dreams (Are Made of This)",
     "Eurythmics"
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
   },
   "logic": "Electronic Pop"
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
    ],
    [
     "Don't Start Now",
     "Dua Lipa"
    ],
    [
     "Bad Romance",
     "Lady Gaga"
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
   },
   "logic": "Electronic Pop"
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
     "bad guy",
     "Billie Eilish"
    ],
    [
     "Pretty Girl",
     "Clairo"
    ],
    [
     "Ocean Eyes",
     "Billie Eilish"
    ],
    [
     "Heather",
     "Conan Gray"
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
   },
   "logic": "Indie"
  },
  {
   "id": "k-pop",
   "fam": "pop",
   "name": "K-pop",
   "bpm": [
    95,
    135
   ],
   "use": "Polished dance production. Sections change sound often; big stacked vocals.",
   "songs": [
    [
     "Gangnam Style",
     "PSY"
    ],
    [
     "Dynamite",
     "BTS"
    ],
    [
     "How You Like That",
     "BLACKPINK"
    ],
    [
     "Butter",
     "BTS"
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
   },
   "logic": "Electronic Pop"
  },
  {
   "id": "indie-pop",
   "fam": "pop",
   "name": "Indie pop",
   "bpm": [
    90,
    130
   ],
   "use": "Jangly clean guitars or soft synths, a melodic bass and a light, steady beat.",
   "songs": [
    [
     "Pumped Up Kicks",
     "Foster the People"
    ],
    [
     "Somebody Else",
     "The 1975"
    ],
    [
     "Electric Feel",
     "MGMT"
    ],
    [
     "Dreams Tonite",
     "Alvvays"
    ]
   ],
   "parts": {
    "picked": "Clean electric guitar",
    "strum": "Clean electric guitar, strummed",
    "answer": "Bright synth lead",
    "pad": "Warm synth pad",
    "bass": "Electric bass, played with a pick",
    "perc": "Live drum kit, soft",
    "harmony": "Double the lead: a second take of the same notes"
   },
   "logic": "Indie"
  },
  {
   "id": "singer-songwriter",
   "fam": "pop",
   "name": "Singer-songwriter",
   "bpm": [
    60,
    110
   ],
   "use": "One voice and one instrument, guitar or piano. The words lead.",
   "songs": [
    [
     "Hallelujah",
     "Leonard Cohen"
    ],
    [
     "Fire and Rain",
     "James Taylor"
    ],
    [
     "A Case of You",
     "Joni Mitchell"
    ],
    [
     "The A Team",
     "Ed Sheeran"
    ]
   ],
   "parts": {
    "picked": "Acoustic guitar, steel strings",
    "strum": "The same guitar, strummed",
    "answer": "Piano, high octave",
    "pad": null,
    "bass": null,
    "perc": null,
    "harmony": "Harmony a third above, on line endings"
   },
   "logic": "Indie"
  },
  {
   "id": "power-ballad",
   "fam": "pop",
   "name": "Power ballad",
   "bpm": [
    60,
    80
   ],
   "use": "Starts with piano or clean guitar, then drums, distorted guitars and strings come in for a huge chorus.",
   "songs": [
    [
     "I Don't Want to Miss a Thing",
     "Aerosmith"
    ],
    [
     "Total Eclipse of the Heart",
     "Bonnie Tyler"
    ],
    [
     "Purple Rain",
     "Prince"
    ],
    [
     "Always",
     "Bon Jovi"
    ]
   ],
   "parts": {
    "picked": "Piano, broken chords",
    "strum": "Overdriven electric guitar chords",
    "answer": "Electric guitar solo line",
    "pad": "Strings, long notes",
    "bass": "Electric bass, played with a pick",
    "perc": "Live rock drum kit",
    "harmony": "Stacked “ooh” voices, 3 takes"
   },
   "logic": "Rock/Blues"
  },
  {
   "id": "latin-pop",
   "fam": "pop",
   "name": "Latin pop",
   "bpm": [
    90,
    130
   ],
   "use": "Nylon guitar, hand percussion, horns and a dance beat.",
   "songs": [
    [
     "Hips Don't Lie",
     "Shakira ft. Wyclef Jean"
    ],
    [
     "Livin' la Vida Loca",
     "Ricky Martin"
    ],
    [
     "Bailando",
     "Enrique Iglesias"
    ],
    [
     "La Camisa Negra",
     "Juanes"
    ]
   ],
   "parts": {
    "picked": "Nylon-string guitar",
    "strum": "Nylon-string guitar, fuller",
    "answer": "Horn section",
    "pad": "Warm synth pad",
    "bass": "Electric bass, played with fingers",
    "perc": "Congas, shakers and a dance kick",
    "harmony": "Choir answering the lead"
   },
   "logic": "Reggaeton Pop"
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
     "Sweet Child o' Mine",
     "Guns N' Roses"
    ],
    [
     "Back in Black",
     "AC/DC"
    ],
    [
     "Smoke on the Water",
     "Deep Purple"
    ],
    [
     "Whole Lotta Love",
     "Led Zeppelin"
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
   },
   "logic": "Rock/Blues"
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
     "Mr. Brightside",
     "The Killers"
    ],
    [
     "Do I Wanna Know?",
     "Arctic Monkeys"
    ],
    [
     "Seven Nation Army",
     "The White Stripes"
    ],
    [
     "Last Nite",
     "The Strokes"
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
   },
   "logic": "Indie"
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
     "Every Breath You Take",
     "The Police"
    ],
    [
     "Dreams",
     "Fleetwood Mac"
    ],
    [
     "Hotel California",
     "Eagles"
    ],
    [
     "Africa",
     "Toto"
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
   },
   "logic": "Rock/Blues"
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
    ],
    [
     "Master of Puppets",
     "Metallica"
    ],
    [
     "The Trooper",
     "Iron Maiden"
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
   },
   "logic": "Rock/Blues"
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
    ],
    [
     "Anarchy in the U.K.",
     "Sex Pistols"
    ],
    [
     "London Calling",
     "The Clash"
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
   },
   "logic": "Rock/Blues"
  },
  {
   "id": "grunge",
   "fam": "rock",
   "name": "Alternative and grunge",
   "bpm": [
    90,
    140
   ],
   "use": "Quiet verse, loud chorus. Distorted guitars, heavy drums, a raw voice.",
   "songs": [
    [
     "Smells Like Teen Spirit",
     "Nirvana"
    ],
    [
     "Black Hole Sun",
     "Soundgarden"
    ],
    [
     "Man in the Box",
     "Alice in Chains"
    ],
    [
     "Alive",
     "Pearl Jam"
    ]
   ],
   "parts": {
    "picked": "Clean electric guitar",
    "strum": "Distorted power chords",
    "answer": "Electric guitar solo line",
    "pad": null,
    "bass": "Electric bass, played with a pick",
    "perc": "Live rock drum kit",
    "harmony": "Double the lead: a second take of the same notes"
   },
   "logic": "Rock/Blues"
  },
  {
   "id": "pop-punk",
   "fam": "rock",
   "name": "Pop-punk",
   "bpm": [
    150,
    200
   ],
   "use": "Fast power chords with a bright, catchy sung chorus.",
   "songs": [
    [
     "All the Small Things",
     "blink-182"
    ],
    [
     "Sugar, We're Goin Down",
     "Fall Out Boy"
    ],
    [
     "Misery Business",
     "Paramore"
    ],
    [
     "Sk8er Boi",
     "Avril Lavigne"
    ]
   ],
   "parts": {
    "picked": "Muted electric guitar",
    "strum": "Distorted power chords",
    "answer": "Electric guitar riff",
    "pad": null,
    "bass": "Electric bass, played with a pick",
    "perc": "Fast live drum kit",
    "harmony": "Shouted group vocals"
   },
   "logic": "Rock/Blues"
  },
  {
   "id": "psychedelic",
   "fam": "rock",
   "name": "Psychedelic rock",
   "bpm": [
    70,
    130
   ],
   "use": "Guitars and voices soaked in echo and swirl effects, organ and a wandering bass.",
   "songs": [
    [
     "Purple Haze",
     "The Jimi Hendrix Experience"
    ],
    [
     "White Rabbit",
     "Jefferson Airplane"
    ],
    [
     "Lucy in the Sky with Diamonds",
     "The Beatles"
    ],
    [
     "The Less I Know the Better",
     "Tame Impala"
    ]
   ],
   "parts": {
    "picked": "Clean electric guitar with swirl effect",
    "strum": "Overdriven electric guitar chords",
    "answer": "Electric guitar solo line",
    "pad": "Soft organ",
    "bass": "Funk bass line",
    "perc": "Live drum kit, soft",
    "harmony": "Double the lead: a second take of the same notes"
   },
   "logic": "Rock/Blues"
  },
  {
   "id": "rock-and-roll",
   "fam": "rock",
   "name": "Rock and roll",
   "bpm": [
    130,
    180
   ],
   "use": "A 12-bar pattern on piano or guitar, a walking bass and a swinging backbeat.",
   "songs": [
    [
     "Johnny B. Goode",
     "Chuck Berry"
    ],
    [
     "Jailhouse Rock",
     "Elvis Presley"
    ],
    [
     "Tutti Frutti",
     "Little Richard"
    ],
    [
     "Great Balls of Fire",
     "Jerry Lee Lewis"
    ]
   ],
   "parts": {
    "picked": "Electric guitar riff",
    "strum": "Piano, pounding chords",
    "answer": "Saxophone or trumpet",
    "pad": null,
    "bass": "Upright bass",
    "perc": "Live drum kit, swinging",
    "harmony": "Shouted group vocals"
   },
   "logic": "Rock/Blues"
  },
  {
   "id": "dream-pop",
   "fam": "rock",
   "name": "Dream pop and shoegaze",
   "bpm": [
    60,
    120
   ],
   "use": "Guitars blurred with reverb, a soft voice low in the mix, slow steady drums.",
   "songs": [
    [
     "Fade Into You",
     "Mazzy Star"
    ],
    [
     "Space Song",
     "Beach House"
    ],
    [
     "When the Sun Hits",
     "Slowdive"
    ],
    [
     "Only Shallow",
     "My Bloody Valentine"
    ]
   ],
   "parts": {
    "picked": "Clean electric guitar with heavy reverb",
    "strum": "Wall of reverb guitars",
    "answer": "Slide guitar",
    "pad": "Soft organ",
    "bass": "Electric bass, played with a pick",
    "perc": "Live drum kit, soft",
    "harmony": "Stacked “ooh” voices, 3 takes"
   },
   "logic": "Indie"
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
     "Juicy",
     "The Notorious B.I.G."
    ],
    [
     "N.Y. State of Mind",
     "Nas"
    ],
    [
     "C.R.E.A.M.",
     "Wu-Tang Clan"
    ],
    [
     "The World Is Yours",
     "Nas"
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
   },
   "logic": "Hip Hop"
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
     "SICKO MODE",
     "Travis Scott"
    ],
    [
     "Mask Off",
     "Future"
    ],
    [
     "Bad and Boujee",
     "Migos ft. Lil Uzi Vert"
    ],
    [
     "goosebumps",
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
   },
   "logic": "Hip Hop"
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
     "rockstar",
     "Post Malone ft. 21 Savage"
    ],
    [
     "Hotline Bling",
     "Drake"
    ],
    [
     "Lucid Dreams",
     "Juice WRLD"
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
   },
   "logic": "Hip Hop"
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
     "Nujabes ft. Shing02"
    ],
    [
     "Aruarian Dance",
     "Nujabes"
    ],
    [
     "Don't Cry",
     "J Dilla"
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
   },
   "logic": "Chillwave"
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
    ],
    [
     "Body",
     "Russ Millions and Tion Wayne"
    ],
    [
     "Faneto",
     "Chief Keef"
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
   },
   "logic": "Hip Hop"
  },
  {
   "id": "old-school",
   "fam": "hiphop",
   "name": "Old-school hip-hop",
   "bpm": [
    95,
    115
   ],
   "use": "A funk or disco groove looped under party rhymes, with drum machine and scratching.",
   "songs": [
    [
     "Rapper's Delight",
     "The Sugarhill Gang"
    ],
    [
     "The Message",
     "Grandmaster Flash and the Furious Five"
    ],
    [
     "The Breaks",
     "Kurtis Blow"
    ],
    [
     "Planet Rock",
     "Afrika Bambaataa and the Soulsonic Force"
    ]
   ],
   "parts": {
    "picked": "Muted electric guitar",
    "strum": "Funk loop, fuller",
    "answer": "Scratches or a vocal sample",
    "pad": null,
    "bass": "Funk bass line",
    "perc": "Drum machine, 80s style",
    "harmony": "Shouted group vocals"
   },
   "logic": "Hip Hop"
  },
  {
   "id": "g-funk",
   "fam": "hiphop",
   "name": "West Coast G-funk",
   "bpm": [
    85,
    100
   ],
   "use": "Slow funk grooves, a deep bass and a high whining synth lead.",
   "songs": [
    [
     "Nuthin' but a 'G' Thang",
     "Dr. Dre ft. Snoop Doggy Dogg"
    ],
    [
     "Regulate",
     "Warren G and Nate Dogg"
    ],
    [
     "Gin and Juice",
     "Snoop Doggy Dogg"
    ],
    [
     "California Love",
     "2Pac ft. Dr. Dre"
    ]
   ],
   "parts": {
    "picked": "Electric piano",
    "strum": "Electric piano chords",
    "answer": "High whining synth lead",
    "pad": "Warm synth pad",
    "bass": "Funk bass line",
    "perc": "Boom bap kick and snare",
    "harmony": "Sung hook answering the rap"
   },
   "logic": "Hip Hop"
  },
  {
   "id": "jazz-rap",
   "fam": "hiphop",
   "name": "Jazz rap",
   "bpm": [
    85,
    100
   ],
   "use": "Jazz samples, upright bass and loose live-sounding drums.",
   "songs": [
    [
     "Electric Relaxation",
     "A Tribe Called Quest"
    ],
    [
     "They Reminisce Over You (T.R.O.Y.)",
     "Pete Rock and CL Smooth"
    ],
    [
     "Rebirth of Slick (Cool Like Dat)",
     "Digable Planets"
    ],
    [
     "Jazz (We've Got)",
     "A Tribe Called Quest"
    ]
   ],
   "parts": {
    "picked": "Sampled piano or jazz loop",
    "strum": "The same loop, fuller",
    "answer": "Saxophone or trumpet",
    "pad": null,
    "bass": "Upright bass",
    "perc": "Boom bap kick and snare",
    "harmony": null
   },
   "logic": "Jazz"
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
     "Respect",
     "Aretha Franklin"
    ],
    [
     "Let's Stay Together",
     "Al Green"
    ],
    [
     "A Change Is Gonna Come",
     "Sam Cooke"
    ],
    [
     "(Sittin' On) The Dock of the Bay",
     "Otis Redding"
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
   },
   "logic": "Funk"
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
     "No Scrubs",
     "TLC"
    ],
    [
     "Best Part",
     "Daniel Caesar ft. H.E.R."
    ],
    [
     "We Belong Together",
     "Mariah Carey"
    ],
    [
     "Adorn",
     "Miguel"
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
   },
   "logic": "Modern R&B"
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
    ],
    [
     "Brown Sugar",
     "D'Angelo"
    ],
    [
     "Ex-Factor",
     "Lauryn Hill"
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
   },
   "logic": "Modern R&B"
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
     "Uptown Funk",
     "Mark Ronson ft. Bruno Mars"
    ],
    [
     "Superstition",
     "Stevie Wonder"
    ],
    [
     "Get Up (I Feel Like Being a) Sex Machine",
     "James Brown"
    ],
    [
     "Give Up the Funk (Tear the Roof off the Sucker)",
     "Parliament"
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
   },
   "logic": "Funk"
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
    ],
    [
     "Le Freak",
     "Chic"
    ],
    [
     "Don't Stop 'Til You Get Enough",
     "Michael Jackson"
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
   },
   "logic": "Funk"
  },
  {
   "id": "motown",
   "fam": "rnb",
   "name": "Motown",
   "bpm": [
    95,
    130
   ],
   "use": "Tambourine on every beat, a melodic bass, strings, horns and answering backing singers.",
   "songs": [
    [
     "My Girl",
     "The Temptations"
    ],
    [
     "I Heard It Through the Grapevine",
     "Marvin Gaye"
    ],
    [
     "Stop! In the Name of Love",
     "The Supremes"
    ],
    [
     "Ain't No Mountain High Enough",
     "Marvin Gaye and Tammi Terrell"
    ]
   ],
   "parts": {
    "picked": "Clean electric guitar",
    "strum": "Piano chords",
    "answer": "Horn section",
    "pad": "Strings, long notes",
    "bass": "Funk bass line",
    "perc": "Live kit with tambourine",
    "harmony": "Backing singers answering the lead"
   },
   "logic": "Funk"
  },
  {
   "id": "alt-rnb",
   "fam": "rnb",
   "name": "Alternative R&B",
   "bpm": [
    60,
    95
   ],
   "use": "Dark, spacious production: reverb-heavy synths, a deep bass and a slow beat.",
   "songs": [
    [
     "The Hills",
     "The Weeknd"
    ],
    [
     "Thinkin Bout You",
     "Frank Ocean"
    ],
    [
     "Good Days",
     "SZA"
    ],
    [
     "Novacane",
     "Frank Ocean"
    ]
   ],
   "parts": {
    "picked": "Clean electric guitar",
    "strum": "Electric piano chords",
    "answer": "Chopped piece of your own hook",
    "pad": "Dark synth pad",
    "bass": "Sub bass",
    "perc": "One soft kick, half-time",
    "harmony": "Stacked “ooh” voices, 3 takes"
   },
   "logic": "Modern R&B"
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
    ],
    [
     "Finally",
     "CeCe Peniston"
    ],
    [
     "Your Love",
     "Frankie Knuckles"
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
   },
   "logic": "House"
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
     "Wake Me Up",
     "Avicii"
    ],
    [
     "Levels",
     "Avicii"
    ],
    [
     "Titanium",
     "David Guetta ft. Sia"
    ],
    [
     "Clarity",
     "Zedd ft. Foxes"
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
   },
   "logic": "Electro House"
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
    ],
    [
     "Spastik",
     "Plastikman"
    ],
    [
     "The Bells",
     "Jeff Mills"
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
   },
   "logic": "Techno"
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
    ],
    [
     "Brown Paper Bag",
     "Roni Size and Reprazent"
    ],
    [
     "Original Nuttah",
     "UK Apachi and Shy FX"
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
   },
   "logic": "Electronic"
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
    ],
    [
     "Avril 14th",
     "Aphex Twin"
    ],
    [
     "1/1",
     "Brian Eno"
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
   },
   "logic": "Chillwave"
  },
  {
   "id": "deep-house",
   "fam": "electronic",
   "name": "Deep and tropical house",
   "bpm": [
    100,
    124
   ],
   "use": "A soft four-on-the-floor kick, warm chords and a plucked or marimba-like lead.",
   "songs": [
    [
     "Firestone",
     "Kygo ft. Conrad Sewell"
    ],
    [
     "Are You with Me",
     "Lost Frequencies"
    ],
    [
     "Cola",
     "CamelPhat and Elderbrook"
    ],
    [
     "Waves (Robin Schulz remix)",
     "Mr. Probz"
    ]
   ],
   "parts": {
    "picked": "Electric piano",
    "strum": "Electric piano chords",
    "answer": "Plucked or marimba-like lead",
    "pad": "Warm synth pad",
    "bass": "Synth bass",
    "perc": "Four-on-the-floor kick and claps",
    "harmony": null
   },
   "logic": "Deep House"
  },
  {
   "id": "trance",
   "fam": "electronic",
   "name": "Trance",
   "bpm": [
    130,
    142
   ],
   "use": "Long builds, a driving kick and a soaring repeated synth melody.",
   "songs": [
    [
     "Sandstorm",
     "Darude"
    ],
    [
     "Children",
     "Robert Miles"
    ],
    [
     "Adagio for Strings",
     "Tiësto"
    ],
    [
     "For an Angel",
     "Paul van Dyk"
    ]
   ],
   "parts": {
    "picked": "Piano, soft and slow",
    "strum": "Big saw synth chords",
    "answer": "Bright synth lead",
    "pad": "Warm synth pad",
    "bass": "Synth bass",
    "perc": "Four-on-the-floor kick and hats",
    "harmony": null
   },
   "logic": "Techno"
  },
  {
   "id": "dubstep",
   "fam": "electronic",
   "name": "Dubstep",
   "bpm": [
    138,
    142
   ],
   "use": "Half-time drums and a huge wobbling bass that drops after a build.",
   "songs": [
    [
     "Scary Monsters and Nice Sprites",
     "Skrillex"
    ],
    [
     "Bangarang",
     "Skrillex ft. Sirah"
    ],
    [
     "Midnight Request Line",
     "Skream"
    ],
    [
     "Cinema (Skrillex remix)",
     "Benny Benassi ft. Gary Go"
    ]
   ],
   "parts": {
    "picked": "Piano, soft and slow",
    "strum": "Wobble bass drop",
    "answer": "Vocal chop",
    "pad": "Dark synth pad",
    "bass": "Wobble bass",
    "perc": "Half-time kick and snare",
    "harmony": null
   },
   "logic": "Dubstep"
  },
  {
   "id": "synthwave",
   "fam": "electronic",
   "name": "Synthwave",
   "bpm": [
    80,
    120
   ],
   "use": "1980s film sounds: analogue synth bass, gated drums and a glowing lead.",
   "songs": [
    [
     "Nightcall",
     "Kavinsky"
    ],
    [
     "A Real Hero",
     "College and Electric Youth"
    ],
    [
     "Turbo Killer",
     "Carpenter Brut"
    ],
    [
     "Resonance",
     "HOME"
    ]
   ],
   "parts": {
    "picked": "Repeating synth pattern",
    "strum": "Synth chords, bright",
    "answer": "Bright synth lead",
    "pad": "Warm synth pad",
    "bass": "Synth bass",
    "perc": "Drum machine, 80s style",
    "harmony": null
   },
   "logic": "Chillwave"
  },
  {
   "id": "uk-garage",
   "fam": "electronic",
   "name": "UK garage",
   "bpm": [
    128,
    136
   ],
   "use": "Skipping, shuffled drums, chopped vocals and a warm bass.",
   "songs": [
    [
     "Re-Rewind",
     "Artful Dodger ft. Craig David"
    ],
    [
     "21 Seconds",
     "So Solid Crew"
    ],
    [
     "Flowers",
     "Sweet Female Attitude"
    ],
    [
     "Sweet Like Chocolate",
     "Shanks and Bigfoot"
    ]
   ],
   "parts": {
    "picked": "Electric piano",
    "strum": "Soft organ",
    "answer": "Vocal chop",
    "pad": "Warm synth pad",
    "bass": "Sub bass",
    "perc": "Shuffled garage drums",
    "harmony": "Stacked “ooh” voices, 3 takes"
   },
   "logic": "Electronic"
  },
  {
   "id": "trip-hop",
   "fam": "electronic",
   "name": "Trip-hop",
   "bpm": [
    70,
    95
   ],
   "use": "Slow, dusty hip-hop drums under dark strings, samples and a hushed voice.",
   "songs": [
    [
     "Teardrop",
     "Massive Attack"
    ],
    [
     "Glory Box",
     "Portishead"
    ],
    [
     "Unfinished Sympathy",
     "Massive Attack"
    ],
    [
     "6 Underground",
     "Sneaker Pimps"
    ]
   ],
   "parts": {
    "picked": "Electric piano",
    "strum": "Strings, rhythmic",
    "answer": "Scratches or a vocal sample",
    "pad": "Strings, long notes",
    "bass": "Sub bass",
    "perc": "Lo-fi electronic kit",
    "harmony": null
   },
   "logic": "Chillwave"
  },
  {
   "id": "future-bass",
   "fam": "electronic",
   "name": "Future bass",
   "bpm": [
    130,
    160
   ],
   "use": "Bright, swelling synth chords, vocal chops and half-time drums.",
   "songs": [
    [
     "Shelter",
     "Porter Robinson and Madeon"
    ],
    [
     "Never Be Like You",
     "Flume ft. Kai"
    ],
    [
     "Say It",
     "Flume ft. Tove Lo"
    ],
    [
     "Roses",
     "The Chainsmokers ft. ROZES"
    ]
   ],
   "parts": {
    "picked": "Electric piano",
    "strum": "Big saw synth chords",
    "answer": "Vocal chop",
    "pad": "Warm synth pad",
    "bass": "Sub bass",
    "perc": "Half-time kick and snare",
    "harmony": "Stacked “ooh” voices, 3 takes"
   },
   "logic": "Future Bass"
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
     "The Sound of Silence",
     "Simon and Garfunkel"
    ],
    [
     "Blowin' in the Wind",
     "Bob Dylan"
    ],
    [
     "The Times They Are a-Changin'",
     "Bob Dylan"
    ],
    [
     "Fast Car",
     "Tracy Chapman"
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
   },
   "logic": "Country"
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
    ],
    [
     "Holocene",
     "Bon Iver"
    ],
    [
     "Little Talks",
     "Of Monsters and Men"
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
   },
   "logic": "Indie"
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
     "Take Me Home, Country Roads",
     "John Denver"
    ],
    [
     "Jolene",
     "Dolly Parton"
    ],
    [
     "Tennessee Whiskey",
     "Chris Stapleton"
    ],
    [
     "Ring of Fire",
     "Johnny Cash"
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
   },
   "logic": "Country"
  },
  {
   "id": "bluegrass",
   "fam": "folk",
   "name": "Bluegrass",
   "bpm": [
    100,
    160
   ],
   "use": "Banjo, fiddle, mandolin, acoustic guitar and upright bass. No drums.",
   "songs": [
    [
     "Foggy Mountain Breakdown",
     "Flatt and Scruggs"
    ],
    [
     "Man of Constant Sorrow",
     "The Soggy Bottom Boys"
    ],
    [
     "Blue Moon of Kentucky",
     "Bill Monroe"
    ],
    [
     "Rocky Top",
     "The Osborne Brothers"
    ]
   ],
   "parts": {
    "picked": "Banjo",
    "strum": "Acoustic guitar, strummed",
    "answer": "Fiddle",
    "pad": null,
    "bass": "Upright bass",
    "perc": null,
    "harmony": "Close three-part harmony"
   },
   "logic": "Country"
  },
  {
   "id": "celtic",
   "fam": "folk",
   "name": "Celtic and Irish folk",
   "bpm": [
    80,
    140
   ],
   "use": "Fiddle, tin whistle, acoustic guitar and a bodhrán frame drum.",
   "songs": [
    [
     "Whiskey in the Jar",
     "The Dubliners"
    ],
    [
     "The Fields of Athenry",
     "Paddy Reilly"
    ],
    [
     "Danny Boy",
     "Traditional"
    ],
    [
     "The Parting Glass",
     "Traditional"
    ]
   ],
   "parts": {
    "picked": "Acoustic guitar, steel strings",
    "strum": "The same guitar, strummed",
    "answer": "Tin whistle or fiddle",
    "pad": null,
    "bass": null,
    "perc": "Bodhrán frame drum",
    "harmony": "Shouted group vocals"
   },
   "logic": "World"
  },
  {
   "id": "country-pop",
   "fam": "folk",
   "name": "Country pop",
   "bpm": [
    90,
    130
   ],
   "use": "Country guitars and fiddle over a pop drum beat and a big chorus.",
   "songs": [
    [
     "Love Story",
     "Taylor Swift"
    ],
    [
     "Before He Cheats",
     "Carrie Underwood"
    ],
    [
     "Man! I Feel Like a Woman!",
     "Shania Twain"
    ],
    [
     "Need You Now",
     "Lady A"
    ]
   ],
   "parts": {
    "picked": "Acoustic guitar, steel strings",
    "strum": "Overdriven electric guitar chords",
    "answer": "Pedal steel guitar or fiddle",
    "pad": "Strings, long notes",
    "bass": "Electric bass, played with fingers",
    "perc": "Live drum kit, soft",
    "harmony": "Harmony a third above, on line endings"
   },
   "logic": "Country"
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
    ],
    [
     "Cross Road Blues",
     "Robert Johnson"
    ],
    [
     "Pride and Joy",
     "Stevie Ray Vaughan"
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
   },
   "logic": "Rock/Blues"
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
     "What a Wonderful World",
     "Louis Armstrong"
    ],
    [
     "Fly Me to the Moon",
     "Frank Sinatra"
    ],
    [
     "Take Five",
     "The Dave Brubeck Quartet"
    ],
    [
     "So What",
     "Miles Davis"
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
   },
   "logic": "Jazz"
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
    ],
    [
     "Águas de Março",
     "Elis Regina and Tom Jobim"
    ],
    [
     "Chega de Saudade",
     "João Gilberto"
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
   },
   "logic": "Jazz"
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
    ],
    [
     "Total Praise",
     "Richard Smallwood"
    ],
    [
     "Shackles (Praise You)",
     "Mary Mary"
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
   },
   "logic": ""
  },
  {
   "id": "swing",
   "fam": "jazz",
   "name": "Swing and big band",
   "bpm": [
    120,
    200
   ],
   "use": "A large horn section over a swinging drum kit and walking bass.",
   "songs": [
    [
     "Sing, Sing, Sing",
     "Benny Goodman"
    ],
    [
     "In the Mood",
     "Glenn Miller"
    ],
    [
     "Take the 'A' Train",
     "Duke Ellington"
    ],
    [
     "It Don't Mean a Thing (If It Ain't Got That Swing)",
     "Duke Ellington"
    ]
   ],
   "parts": {
    "picked": "Piano, broken chords",
    "strum": "Horn section",
    "answer": "Saxophone or trumpet",
    "pad": null,
    "bass": "Upright bass",
    "perc": "Live drum kit, swinging",
    "harmony": null
   },
   "logic": "Jazz"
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
     "Despacito",
     "Luis Fonsi and Daddy Yankee"
    ],
    [
     "Gasolina",
     "Daddy Yankee"
    ],
    [
     "Dákiti",
     "Bad Bunny and Jhay Cortez"
    ],
    [
     "Tití Me Preguntó",
     "Bad Bunny"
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
   },
   "logic": "Reggaeton Pop"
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
    ],
    [
     "Quimbara",
     "Celia Cruz and Johnny Pacheco"
    ],
    [
     "El Cantante",
     "Héctor Lavoe"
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
   },
   "logic": "World"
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
     "Pressure Drop",
     "Toots and the Maytals"
    ],
    [
     "Could You Be Loved",
     "Bob Marley and the Wailers"
    ],
    [
     "The Harder They Come",
     "Jimmy Cliff"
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
   },
   "logic": "World"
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
    ],
    [
     "Murder She Wrote",
     "Chaka Demus and Pliers"
    ],
    [
     "Who Am I (Sim Simma)",
     "Beenie Man"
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
   },
   "logic": "Reggaeton Pop"
  },
  {
   "id": "bachata",
   "fam": "latin",
   "name": "Bachata",
   "bpm": [
    110,
    140
   ],
   "use": "A high, sparkling lead guitar, bongos and a güira scraper.",
   "songs": [
    [
     "Obsesión",
     "Aventura"
    ],
    [
     "Propuesta Indecente",
     "Romeo Santos"
    ],
    [
     "Darte un Beso",
     "Prince Royce"
    ],
    [
     "Burbujas de Amor",
     "Juan Luis Guerra y 4.40"
    ]
   ],
   "parts": {
    "picked": "High, sparkling lead guitar",
    "strum": "Nylon-string guitar, fuller",
    "answer": "High, sparkling lead guitar",
    "pad": null,
    "bass": "Electric bass, played with fingers",
    "perc": "Bongos and güira",
    "harmony": "Harmony a third above, on line endings"
   },
   "logic": "World"
  },
  {
   "id": "cumbia",
   "fam": "latin",
   "name": "Cumbia",
   "bpm": [
    85,
    110
   ],
   "use": "A steady shuffling beat with accordion or guitar and a scraper.",
   "songs": [
    [
     "La Pollera Colorá",
     "Wilson Choperena"
    ],
    [
     "Cumbia Sobre el Río",
     "Celso Piña"
    ],
    [
     "Como la Flor",
     "Selena"
    ]
   ],
   "parts": {
    "picked": "Accordion",
    "strum": "Accordion, fuller",
    "answer": "Horn section",
    "pad": null,
    "bass": "Electric bass, played with fingers",
    "perc": "Cumbia shuffle with scraper",
    "harmony": "Choir answering the lead"
   },
   "logic": "World"
  },
  {
   "id": "samba",
   "fam": "latin",
   "name": "Samba and Brazilian pop",
   "bpm": [
    90,
    120
   ],
   "use": "Nylon guitar and a wall of hand percussion, with group singing.",
   "songs": [
    [
     "Mas Que Nada",
     "Sérgio Mendes and Brasil '66"
    ],
    [
     "Aquarela do Brasil",
     "Ary Barroso"
    ],
    [
     "País Tropical",
     "Jorge Ben"
    ],
    [
     "Magalenha",
     "Sérgio Mendes"
    ]
   ],
   "parts": {
    "picked": "Nylon-string guitar",
    "strum": "Piano chords",
    "answer": "Whistle",
    "pad": null,
    "bass": "Upright bass",
    "perc": "Samba hand percussion",
    "harmony": "Choir answering the lead"
   },
   "logic": "World"
  },
  {
   "id": "soca",
   "fam": "latin",
   "name": "Soca and calypso",
   "bpm": [
    115,
    160
   ],
   "use": "Fast, bright carnival rhythms with steel pan, horns and a pumping bass.",
   "songs": [
    [
     "Hot Hot Hot",
     "Arrow"
    ],
    [
     "Turn Me On",
     "Kevin Lyttle"
    ],
    [
     "Differentology",
     "Bunji Garlin"
    ]
   ],
   "parts": {
    "picked": "Steel pan",
    "strum": "Plucked synth",
    "answer": "Horn section",
    "pad": null,
    "bass": "Synth bass",
    "perc": "Fast carnival drums",
    "harmony": "Shouted group vocals"
   },
   "logic": "World"
  },
  {
   "id": "ska",
   "fam": "latin",
   "name": "Ska",
   "bpm": [
    110,
    160
   ],
   "use": "Guitar chops on the off-beat, a walking bass and a horn section.",
   "songs": [
    [
     "A Message to You, Rudy",
     "The Specials"
    ],
    [
     "One Step Beyond",
     "Madness"
    ],
    [
     "My Boy Lollipop",
     "Millie Small"
    ],
    [
     "Monkey Man",
     "Toots and the Maytals"
    ]
   ],
   "parts": {
    "picked": "Off-beat guitar chops",
    "strum": "Soft organ",
    "answer": "Horn section",
    "pad": null,
    "bass": "Deep reggae bass line",
    "perc": "Live drum kit, swinging",
    "harmony": "Shouted group vocals"
   },
   "logic": "World"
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
     "Calm Down",
     "Rema"
    ],
    [
     "Essence",
     "Wizkid ft. Tems"
    ],
    [
     "Ye",
     "Burna Boy"
    ],
    [
     "Love Nwantiti",
     "CKay"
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
   },
   "logic": "World"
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
    ],
    [
     "Ke Star",
     "Focalistic and Vigro Deep"
    ],
    [
     "Tshwala Bam",
     "TitoM and Yuppe"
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
   },
   "logic": "World"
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
    ],
    [
     "Lady",
     "Fela Kuti"
    ],
    [
     "Expensive Shit",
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
   },
   "logic": "Funk"
  },
  {
   "id": "highlife",
   "fam": "african",
   "name": "Highlife",
   "bpm": [
    100,
    130
   ],
   "use": "Bright, interlocking guitar lines, horns and a relaxed dance beat.",
   "songs": [
    [
     "Sweet Mother",
     "Prince Nico Mbarga"
    ],
    [
     "Osondi Owendi",
     "Chief Stephen Osita Osadebe"
    ]
   ],
   "parts": {
    "picked": "Clean electric guitar",
    "strum": "Clean electric guitar, strummed",
    "answer": "Horn section",
    "pad": null,
    "bass": "Electric bass, played with fingers",
    "perc": "Live drum kit with congas",
    "harmony": "Choir answering the lead"
   },
   "logic": "World"
  },
  {
   "id": "desert-blues",
   "fam": "african",
   "name": "Desert blues",
   "bpm": [
    80,
    120
   ],
   "use": "Hypnotic electric guitar patterns, hand claps and group singing.",
   "songs": [
    [
     "Tenere Taqqim Tossam",
     "Tinariwen"
    ],
    [
     "Savane",
     "Ali Farka Touré"
    ],
    [
     "Ai Du",
     "Ali Farka Touré and Ry Cooder"
    ]
   ],
   "parts": {
    "picked": "Repeating electric guitar pattern",
    "strum": "Clean electric guitar, strummed",
    "answer": "Electric guitar solo line",
    "pad": null,
    "bass": "Electric bass, played with fingers",
    "perc": "Hand claps and a hand drum",
    "harmony": "Choir answering the lead"
   },
   "logic": "World"
  },
  {
   "id": "soukous",
   "fam": "african",
   "name": "Congolese rumba and soukous",
   "bpm": [
    100,
    140
   ],
   "use": "Fast, sweet, high guitar lines over a rolling dance rhythm.",
   "songs": [
    [
     "Mario",
     "Franco and TPOK Jazz"
    ],
    [
     "Indépendance Cha Cha",
     "Le Grand Kallé and African Jazz"
    ]
   ],
   "parts": {
    "picked": "High, sparkling lead guitar",
    "strum": "Clean electric guitar, strummed",
    "answer": "Horn section",
    "pad": null,
    "bass": "Electric bass, played with fingers",
    "perc": "Live drum kit with congas",
    "harmony": "Choir answering the lead"
   },
   "logic": "World"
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
    ],
    [
     "cold/mess",
     "Prateek Kuhad"
    ],
    [
     "Husn",
     "Anuv Jain"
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
   },
   "logic": "Indie"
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
    ],
    [
     "Tum Se Hi",
     "Mohit Chauhan"
    ],
    [
     "Raabta",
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
   },
   "logic": "World"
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
    ],
    [
     "Tum Itna Jo Muskura Rahe Ho",
     "Jagjit Singh"
    ],
    [
     "Ranjish Hi Sahi",
     "Mehdi Hassan"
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
   },
   "logic": "World"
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
     "A.R. Rahman, Javed Ali and Mohit Chauhan"
    ],
    [
     "Tumhe Dillagi",
     "Nusrat Fateh Ali Khan"
    ],
    [
     "Khwaja Mere Khwaja",
     "A.R. Rahman"
    ],
    [
     "Dama Dam Mast Qalandar",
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
   },
   "logic": "World"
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
     "Tootak Tootak Tootiyan",
     "Malkit Singh"
    ],
    [
     "Tunak Tunak Tun",
     "Daler Mehndi"
    ],
    [
     "Bolo Ta Ra Ra",
     "Daler Mehndi"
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
   },
   "logic": "World"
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
     "Brown Munde",
     "AP Dhillon, Gurinder Gill and Shinda Kahlon"
    ],
    [
     "Excuses",
     "AP Dhillon, Gurinder Gill and Intense"
    ],
    [
     "Softly",
     "Karan Aujla and Ikky"
    ],
    [
     "With You",
     "AP Dhillon"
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
   },
   "logic": "Hip Hop"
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
    ],
    [
     "Mirchi",
     "DIVINE"
    ],
    [
     "Machayenge",
     "Emiway Bantai"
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
   },
   "logic": "Hip Hop"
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
    ],
    [
     "Morni Baga Ma Bole",
     "Traditional (Rajasthani)"
    ],
    [
     "Jugni",
     "Arif Lohar and Meesha Shafi"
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
   },
   "logic": "World"
  },
  {
   "id": "retro-bollywood",
   "fam": "southasia",
   "name": "Retro Bollywood",
   "bpm": [
    70,
    120
   ],
   "use": "A string orchestra, mandolin or accordion, flute, and tabla or bongos.",
   "songs": [
    [
     "Lag Jaa Gale",
     "Lata Mangeshkar"
    ],
    [
     "Pal Pal Dil Ke Paas",
     "Kishore Kumar"
    ],
    [
     "Chura Liya Hai Tumne Jo Dil Ko",
     "Asha Bhosle and Mohammed Rafi"
    ],
    [
     "Yeh Shaam Mastani",
     "Kishore Kumar"
    ]
   ],
   "parts": {
    "picked": "Acoustic guitar, steel strings",
    "strum": "Strings, rhythmic",
    "answer": "Mandolin or accordion",
    "pad": "Strings, long notes",
    "bass": "Upright bass",
    "perc": "Tabla and bongos",
    "harmony": null
   },
   "logic": "World"
  },
  {
   "id": "bollywood-dance",
   "fam": "southasia",
   "name": "Bollywood dance number",
   "bpm": [
    100,
    140
   ],
   "use": "Dhol and dance drums, a big sung hook and a short folk riff.",
   "songs": [
    [
     "Kala Chashma",
     "Amar Arshi, Badshah and Neha Kakkar"
    ],
    [
     "Badtameez Dil",
     "Benny Dayal"
    ],
    [
     "Chaiyya Chaiyya",
     "Sukhwinder Singh and Sapna Awasthi"
    ],
    [
     "Nagada Sang Dhol",
     "Shreya Ghoshal and Osman Mir"
    ]
   ],
   "parts": {
    "picked": "Plucked synth",
    "strum": "Big saw synth chords",
    "answer": "Shehnai or folk riff",
    "pad": null,
    "bass": "Synth bass",
    "perc": "Dhol and dance kick",
    "harmony": "Shouted group vocals"
   },
   "logic": "World"
  },
  {
   "id": "bhajan",
   "fam": "southasia",
   "name": "Bhajan and devotional",
   "bpm": [
    60,
    110
   ],
   "use": "Harmonium, tabla and small hand cymbals. A group repeats each line.",
   "songs": [
    [
     "Vaishnav Jan To",
     "Traditional"
    ],
    [
     "Raghupati Raghav Raja Ram",
     "Traditional"
    ],
    [
     "Payoji Maine Ram Ratan Dhan Payo",
     "Traditional (Meera bhajan)"
    ],
    [
     "Achyutam Keshavam",
     "Traditional"
    ]
   ],
   "parts": {
    "picked": "Harmonium",
    "strum": "Harmonium, fuller chords",
    "answer": "Bansuri or violin",
    "pad": "One held note on Sa, like a tanpura",
    "bass": null,
    "perc": "Tabla and hand cymbals",
    "harmony": "Choir answering the lead"
   },
   "logic": "World"
  },
  {
   "id": "indian-rock",
   "fam": "southasia",
   "name": "Indian rock and fusion",
   "bpm": [
    90,
    140
   ],
   "use": "A rock band with Indian melodies, folk words and sometimes tabla.",
   "songs": [
    [
     "Maa Rewa",
     "Indian Ocean"
    ],
    [
     "Bandeh",
     "Indian Ocean"
    ],
    [
     "Sadda Haq",
     "Mohit Chauhan"
    ]
   ],
   "parts": {
    "picked": "Acoustic guitar, steel strings",
    "strum": "Overdriven electric guitar chords",
    "answer": "Electric guitar solo line",
    "pad": null,
    "bass": "Electric bass, played with a pick",
    "perc": "Live rock drum kit with tabla",
    "harmony": "Shouted group vocals"
   },
   "logic": "Rock/Blues"
  },
  {
   "id": "south-film",
   "fam": "southasia",
   "name": "Tamil and Telugu film dance",
   "bpm": [
    100,
    160
   ],
   "use": "Hard folk drums, brass and a chant the whole crowd sings.",
   "songs": [
    [
     "Naatu Naatu",
     "Rahul Sipligunj and Kaala Bhairava"
    ],
    [
     "Rowdy Baby",
     "Dhanush and Dhee"
    ],
    [
     "Vaathi Coming",
     "Anirudh Ravichander and Gana Balachandar"
    ],
    [
     "Arabic Kuthu",
     "Anirudh Ravichander and Jonita Gandhi"
    ]
   ],
   "parts": {
    "picked": "Plucked synth",
    "strum": "Horn section",
    "answer": "Nadaswaram or brass riff",
    "pad": null,
    "bass": "Synth bass",
    "perc": "Folk street drums",
    "harmony": "Shouted group vocals"
   },
   "logic": "World"
  },
  {
   "id": "coke-studio",
   "fam": "southasia",
   "name": "South Asian folk fusion",
   "bpm": [
    80,
    120
   ],
   "use": "Folk and classical singing with a modern band: guitars, keys, bass and hand drums.",
   "songs": [
    [
     "Pasoori",
     "Ali Sethi and Shae Gill"
    ],
    [
     "Tajdar-e-Haram",
     "Atif Aslam"
    ],
    [
     "Afreen Afreen",
     "Rahat Fateh Ali Khan and Momina Mustehsan"
    ],
    [
     "Kana Yaari",
     "Kaifi Khalil, Eva B and Abdul Wahab Bugti"
    ]
   ],
   "parts": {
    "picked": "Acoustic guitar, steel strings",
    "strum": "Harmonium, fuller chords",
    "answer": "Rubab or sarangi",
    "pad": "Warm synth pad",
    "bass": "Electric bass, played with fingers",
    "perc": "Dholak with a soft kit",
    "harmony": "Choir answering the lead"
   },
   "logic": "World"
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
     "Mayonaka no Door (Stay with Me)",
     "Miki Matsubara"
    ],
    [
     "Ride on Time",
     "Tatsuro Yamashita"
    ],
    [
     "Telephone Number",
     "Junko Ohashi"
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
   },
   "logic": "Funk"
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
    ],
    [
     "3 Daqat",
     "Abu ft. Yousra"
    ],
    [
     "Ah W Noss",
     "Nancy Ajram"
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
   },
   "logic": "World"
  },
  {
   "id": "mandopop",
   "fam": "world",
   "name": "Mandopop ballad",
   "bpm": [
    60,
    90
   ],
   "use": "Piano and strings under a smooth, clear voice; sometimes Chinese instruments.",
   "songs": [
    [
     "The Moon Represents My Heart",
     "Teresa Teng"
    ],
    [
     "Tong Hua",
     "Guang Liang"
    ],
    [
     "Qing Hua Ci",
     "Jay Chou"
    ]
   ],
   "parts": {
    "picked": "Piano, broken chords",
    "strum": "Piano chords",
    "answer": "Erhu or strings line",
    "pad": "Strings, long notes",
    "bass": "Electric bass, played with fingers",
    "perc": "Live drum kit, soft",
    "harmony": "Harmony a third above, on line endings"
   },
   "logic": "Chinese Traditional"
  },
  {
   "id": "turkish-pop",
   "fam": "world",
   "name": "Turkish pop",
   "bpm": [
    90,
    130
   ],
   "use": "Darbuka rhythms, strings and a saz or oud riff over a pop beat.",
   "songs": [
    [
     "Şımarık",
     "Tarkan"
    ],
    [
     "Dudu",
     "Tarkan"
    ],
    [
     "Gülümse",
     "Sezen Aksu"
    ]
   ],
   "parts": {
    "picked": "Oud or nylon-string guitar",
    "strum": "Strings, rhythmic",
    "answer": "Saz or clarinet riff",
    "pad": "Strings, long notes",
    "bass": "Electric bass, played with fingers",
    "perc": "Darbuka and frame drums",
    "harmony": "Choir answering the lead"
   },
   "logic": "World"
  },
  {
   "id": "chanson",
   "fam": "europe",
   "name": "French chanson",
   "bpm": [
    60,
    130
   ],
   "use": "The words and the voice come first, over accordion, piano or a small orchestra.",
   "songs": [
    [
     "La Vie en rose",
     "Édith Piaf"
    ],
    [
     "Ne me quitte pas",
     "Jacques Brel"
    ],
    [
     "Non, je ne regrette rien",
     "Édith Piaf"
    ],
    [
     "La Bohème",
     "Charles Aznavour"
    ]
   ],
   "parts": {
    "picked": "Piano, broken chords",
    "strum": "Accordion, fuller",
    "answer": "Accordion",
    "pad": "Strings, long notes",
    "bass": "Upright bass",
    "perc": "Brushed drum kit",
    "harmony": null
   },
   "logic": "World"
  },
  {
   "id": "fado",
   "fam": "europe",
   "name": "Fado",
   "bpm": [
    60,
    110
   ],
   "use": "One voice with a bright Portuguese guitar and a classical guitar. No drums.",
   "songs": [
    [
     "Estranha Forma de Vida",
     "Amália Rodrigues"
    ],
    [
     "Uma Casa Portuguesa",
     "Amália Rodrigues"
    ],
    [
     "Ó Gente da Minha Terra",
     "Mariza"
    ]
   ],
   "parts": {
    "picked": "Nylon-string guitar",
    "strum": "Nylon-string guitar, fuller",
    "answer": "Portuguese guitar",
    "pad": null,
    "bass": null,
    "perc": null,
    "harmony": null
   },
   "logic": "World"
  },
  {
   "id": "flamenco",
   "fam": "europe",
   "name": "Flamenco and rumba",
   "bpm": [
    90,
    180
   ],
   "use": "Fast nylon guitar, hand claps, a cajon and a raw, strong voice.",
   "songs": [
    [
     "Bamboléo",
     "Gipsy Kings"
    ],
    [
     "Entre Dos Aguas",
     "Paco de Lucía"
    ],
    [
     "Volare",
     "Gipsy Kings"
    ],
    [
     "Malamente",
     "Rosalía"
    ]
   ],
   "parts": {
    "picked": "Nylon-string guitar",
    "strum": "Nylon-string guitar, fuller",
    "answer": "Nylon-string guitar solo line",
    "pad": null,
    "bass": "Electric bass, played with fingers",
    "perc": "Hand claps and cajon",
    "harmony": "Shouted group vocals"
   },
   "logic": "World"
  },
  {
   "id": "cinematic",
   "fam": "stage",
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
    ],
    [
     "Duel of the Fates",
     "John Williams"
    ],
    [
     "Now We Are Free",
     "Hans Zimmer and Lisa Gerrard"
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
   },
   "logic": "Cinematic"
  },
  {
   "id": "musical",
   "fam": "stage",
   "name": "Musical theatre",
   "bpm": [
    60,
    160
   ],
   "use": "An orchestra or pit band that follows the singer's story, building to a big final note.",
   "songs": [
    [
     "Defying Gravity",
     "Idina Menzel and Kristin Chenoweth"
    ],
    [
     "Memory",
     "Elaine Paige"
    ],
    [
     "My Shot",
     "Lin-Manuel Miranda and the Hamilton cast"
    ],
    [
     "The Phantom of the Opera",
     "Sarah Brightman and Michael Crawford"
    ]
   ],
   "parts": {
    "picked": "Piano, broken chords",
    "strum": "Strings, rhythmic",
    "answer": "Horn section",
    "pad": "Strings, long notes",
    "bass": "Low strings",
    "perc": "Orchestral drums and timpani",
    "harmony": "Choir answering the lead"
   },
   "logic": "Orchestral"
  },
  {
   "id": "classical",
   "fam": "stage",
   "name": "Western classical",
   "bpm": [
    40,
    160
   ],
   "use": "Written for acoustic instruments only: solo piano, a string group or a full orchestra.",
   "songs": [
    [
     "Für Elise",
     "Ludwig van Beethoven"
    ],
    [
     "Clair de Lune",
     "Claude Debussy"
    ],
    [
     "Canon in D",
     "Johann Pachelbel"
    ],
    [
     "The Four Seasons: Spring",
     "Antonio Vivaldi"
    ]
   ],
   "parts": {
    "picked": "Piano, soft and slow",
    "strum": "Strings, rhythmic",
    "answer": "Violin line",
    "pad": "Strings, long notes",
    "bass": "Low strings",
    "perc": null,
    "harmony": null
   },
   "logic": "Orchestral"
  }
 ]
};
