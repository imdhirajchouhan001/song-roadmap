/* My songs. Written by arrangement_map.py --site in the music-mentor repo, from each song's folder.
   Edit the song folder and run the tool again; don't edit this file by hand. */
window.SR_MY_SONGS = [
 {
  "title": "Teri Hi Baatein",
  "title_display": "तेरी ही बातें",
  "bpm": 101,
  "beats_per_bar": 4,
  "key": "Not final: test B, C and D",
  "bars_per_line": 2,
  "chords_label": "Chords (written in D)",
  "roadmap": {
   "current": 6,
   "status": {
    "0": "partial",
    "1": "done",
    "2": "partial",
    "3": "done",
    "4": "done",
    "5": "done",
    "8": "early"
   },
   "notes": {
    "0": "Voice is measured. Sound in 3 words and your listener are still blank in artist-identity.md.",
    "1": "Real story: the park, the sunset, the chai.",
    "2": "Brief drafted. Still open: the key, 2 or 3 benchmarks, your listener.",
    "3": "Hook chosen: तेरी ही बातें.",
    "4": "Verse, hook and bridge melodies written.",
    "5": "Lyrics final. Self-check: can you sing it all without reading?",
    "6": "Next: record 3 rough takes, a cappella or over the loop.",
    "7": "Hard gate: 5 listeners and a 15-second hook test.",
    "8": "This map and a 26-second loop exist. Don't build the full beat until Stage 7 passes."
   }
  },
  "sections": [
   {
    "id": "intro",
    "name": "Intro",
    "bars": 2,
    "energy": 2,
    "cue": "Hum the hook tune",
    "chords": "Bm G | D A",
    "plays": "Guitar picks the hook tune and you hum along. Nothing else.",
    "start": 1,
    "time": 0.0,
    "hook": false
   },
   {
    "id": "v1",
    "name": "Verse 1",
    "bars": 12,
    "energy": 3,
    "cue": "तेरी बातों में डूबा मैं यहाँ…",
    "chords": "G A | D G · G A D",
    "plays": "Voice and picked guitar only. The words carry it.",
    "start": 3,
    "time": 4.752475247524752,
    "hook": false
   },
   {
    "id": "h1",
    "name": "Hook",
    "bars": 8,
    "energy": 6,
    "hook": true,
    "cue": "तेरी ही बातें मुझको बुलाती…",
    "chords": "Bm G | D A D",
    "plays": "Guitar switches to strumming. Pad and bass enter. No percussion yet.",
    "start": 15,
    "time": 33.26732673267327
   },
   {
    "id": "brk",
    "name": "Break",
    "bars": 2,
    "energy": 4,
    "cue": "Answer melody plays the hook tune",
    "chords": "D A | D",
    "plays": "The answer melody plays the hook tune once over the guitar. Pad and bass rest.",
    "start": 23,
    "time": 52.277227722772274,
    "hook": false
   },
   {
    "id": "v2",
    "name": "Verse 2",
    "bars": 12,
    "energy": 5,
    "cue": "इतने लोगों में तू ही थी वहाँ…",
    "chords": "G A | D G · G A D",
    "plays": "Light percussion enters: shaker and a soft kick. Bass stays, on long notes.",
    "start": 25,
    "time": 57.02970297029702,
    "hook": false
   },
   {
    "id": "h2",
    "name": "Hook",
    "bars": 8,
    "energy": 7,
    "hook": true,
    "cue": "तेरी ही बातें मुझको बुलाती…",
    "chords": "Bm G | D A D",
    "plays": "Everything from hook 1 plus percussion, and a harmony voice on the line endings.",
    "start": 37,
    "time": 85.54455445544554
   },
   {
    "id": "brg",
    "name": "Bridge",
    "bars": 8,
    "energy": 4,
    "cue": "तू जो मिली, सब मिल गया है…",
    "chords": "A Bm | G A",
    "plays": "Percussion and bass drop out. Pad swells under single guitar strums. Both return for the last 2 bars.",
    "start": 45,
    "time": 104.55445544554455,
    "hook": false
   },
   {
    "id": "h3",
    "name": "Final hook ×2",
    "bars": 16,
    "energy": 9,
    "hook": true,
    "cue": "तेरी ही बातें मुझको बुलाती…",
    "chords": "Bm G | D A D",
    "plays": "Everything, plus the answer melody between lines and a fuller harmony.",
    "start": 53,
    "time": 123.56435643564356
   },
   {
    "id": "out",
    "name": "Outro",
    "bars": 2,
    "energy": 2,
    "cue": "Ends after “शामें ढल जाती”",
    "chords": "Bm G | D",
    "plays": "Guitar alone picks the hook tune and lets the last chord ring.",
    "start": 69,
    "time": 161.58415841584159,
    "hook": false
   }
  ],
  "tracks": [
   {
    "name": "Lead vocal",
    "family": "vocal",
    "regions": [
     {
      "section": "intro",
      "label": "Hum",
      "soft": true,
      "start": 1,
      "len": 2
     },
     {
      "section": "v1",
      "label": "Verse 1",
      "start": 3,
      "len": 12,
      "soft": false
     },
     {
      "section": "h1",
      "label": "Hook",
      "start": 15,
      "len": 8,
      "soft": false
     },
     {
      "section": "v2",
      "label": "Verse 2",
      "start": 25,
      "len": 12,
      "soft": false
     },
     {
      "section": "h2",
      "label": "Hook",
      "start": 37,
      "len": 8,
      "soft": false
     },
     {
      "section": "brg",
      "label": "Bridge",
      "start": 45,
      "len": 8,
      "soft": false
     },
     {
      "section": "h3",
      "label": "Hook, sung twice",
      "start": 53,
      "len": 16,
      "soft": false
     }
    ],
    "id": "lead"
   },
   {
    "name": "Harmony vocal",
    "family": "vocal",
    "regions": [
     {
      "section": "h2",
      "label": "Line endings",
      "soft": true,
      "start": 37,
      "len": 8
     },
     {
      "section": "h3",
      "label": "Fuller harmony",
      "start": 53,
      "len": 16,
      "soft": false
     }
    ],
    "id": "harmony",
    "role": "Harmony vocal",
    "options": [
     {
      "n": "Harmony a third above, on line endings",
      "where": "Record it yourself.",
      "why": "Lifts the hook without a new instrument."
     },
     {
      "n": "Double the lead: a second take of the same notes",
      "where": "Record it yourself.",
      "why": "Thickens the hook and hides small pitch drifts."
     },
     {
      "n": "Low octave under the hook",
      "where": "Record it yourself.",
      "why": "Uses the warm bottom of your baritone."
     },
     {
      "n": "Stacked “ooh” voices, 3 takes",
      "where": "Record it yourself.",
      "why": "Becomes a pad made of your own voice."
     },
     {
      "n": "Leave it out",
      "where": "",
      "why": "Fewer parts leave more room for your voice."
     }
    ]
   },
   {
    "name": "Guitar, picked",
    "family": "guitar",
    "regions": [
     {
      "section": "intro",
      "label": "Hook tune",
      "start": 1,
      "len": 2,
      "soft": false
     },
     {
      "section": "v1",
      "label": "Gentle pattern",
      "start": 3,
      "len": 12,
      "soft": false
     },
     {
      "section": "brk",
      "label": "Gentle",
      "start": 23,
      "len": 2,
      "soft": false
     },
     {
      "section": "v2",
      "label": "Gentle pattern",
      "start": 25,
      "len": 12,
      "soft": false
     },
     {
      "section": "out",
      "label": "Hook tune",
      "start": 69,
      "len": 2,
      "soft": false
     }
    ],
    "id": "picked",
    "role": "Verse instrument",
    "options": [
     {
      "n": "Acoustic guitar, steel strings",
      "where": "Record your own guitar.",
      "why": "What you wrote the song on."
     },
     {
      "n": "Nylon-string guitar",
      "where": "Record it, or Library › Guitar.",
      "why": "Softer and rounder; sits under a deep voice."
     },
     {
      "n": "Clean electric guitar",
      "where": "Record it, or Library › Guitar.",
      "why": "More modern and night-time than acoustic."
     },
     {
      "n": "Piano, broken chords",
      "where": "Library › Piano.",
      "why": "Turns it into a piano ballad; very exposed, very intimate."
     },
     {
      "n": "Electric piano",
      "where": "Library › Vintage Electric Piano.",
      "why": "Warm and soft; a late-night pop colour."
     },
     {
      "n": "Plucked synth",
      "where": "Library › Synthesizer, search “pluck”.",
      "why": "Keeps the picking pattern but sounds current."
     },
     {
      "n": "Harmonium",
      "where": "Search the Library and the Loop browser. I could not confirm it ships with Logic.",
      "why": "The ghazal sound; breathes with the voice."
     }
    ]
   },
   {
    "name": "Guitar, strummed",
    "family": "guitar",
    "regions": [
     {
      "section": "h1",
      "label": "Full chords",
      "start": 15,
      "len": 8,
      "soft": false
     },
     {
      "section": "h2",
      "label": "Full chords",
      "start": 37,
      "len": 8,
      "soft": false
     },
     {
      "section": "brg",
      "label": "Single chords",
      "soft": true,
      "start": 45,
      "len": 8
     },
     {
      "section": "h3",
      "label": "Full chords, louder",
      "start": 53,
      "len": 16,
      "soft": false
     }
    ],
    "id": "strum",
    "role": "Hook instrument",
    "options": [
     {
      "n": "The same guitar, strummed",
      "where": "Record your own guitar.",
      "why": "The simplest lift from verse to hook."
     },
     {
      "n": "Piano chords",
      "where": "Library › Piano.",
      "why": "A bigger, fuller hook."
     },
     {
      "n": "Electric piano chords",
      "where": "Library › Vintage Electric Piano.",
      "why": "Soft lift; leaves the top end free."
     },
     {
      "n": "Muted electric guitar",
      "where": "Record it, or Library › Guitar.",
      "why": "Adds rhythm without adding drums."
     },
     {
      "n": "Harmonium, fuller chords",
      "where": "Search the Library and the Loop browser. I could not confirm it ships with Logic.",
      "why": "Keeps the ghazal colour in the hook."
     }
    ]
   },
   {
    "name": "Answer melody",
    "family": "melodic",
    "regions": [
     {
      "section": "brk",
      "label": "Hook tune",
      "start": 23,
      "len": 2,
      "soft": false
     },
     {
      "section": "h3",
      "label": "Answers between lines",
      "soft": true,
      "start": 53,
      "len": 16
     },
     {
      "section": "out",
      "label": "Last note",
      "soft": true,
      "from_bar": 1,
      "start": 70,
      "len": 1
     }
    ],
    "id": "answer",
    "role": "Answer melody",
    "options": [
     {
      "n": "Clean electric guitar",
      "where": "Record it, or Library › Guitar. Add a little delay.",
      "why": "Sits above a baritone voice and contrasts with the acoustic guitar."
     },
     {
      "n": "Your own voice, hummed or “ooh”",
      "where": "Record it yourself.",
      "why": "The intro already hums the tune, so the song answers itself."
     },
     {
      "n": "Whistle",
      "where": "Record it yourself.",
      "why": "Costs nothing and people remember it."
     },
     {
      "n": "Chopped piece of your own hook",
      "where": "Drag one sung word into Quick Sampler and play it on the keys.",
      "why": "A current pop sound made only from you."
     },
     {
      "n": "Piano, high octave",
      "where": "Library › Piano.",
      "why": "Clear and simple; never fights the voice."
     },
     {
      "n": "Electric piano",
      "where": "Library › Vintage Electric Piano.",
      "why": "Soft bell-like answer."
     },
     {
      "n": "Soft synth lead",
      "where": "Library › Synthesizer › Lead, or Alchemy.",
      "why": "Thousands of presets; pick one with a slow, soft start."
     },
     {
      "n": "Strings line",
      "where": "Library › Studio Strings.",
      "why": "A film-song feel."
     },
     {
      "n": "Sarangi, harmonium or sitar",
      "where": "Search the Library and the Loop browser. I could not confirm these ship with Logic.",
      "why": "An Indian colour, if you want one."
     },
     {
      "n": "Flute",
      "where": "Library › Orchestral.",
      "why": "The earlier plan. You said it is not your sound."
     },
     {
      "n": "Tumbi-style riff",
      "where": "Search the Library and the Loop browser. I could not confirm it ships with Logic.",
      "why": "The one-string Punjabi riff behind many party songs."
     },
     {
      "n": "Leave it out",
      "where": "",
      "why": "Fewer parts leave more room for your voice."
     }
    ]
   },
   {
    "name": "Pad or strings",
    "family": "melodic",
    "regions": [
     {
      "section": "h1",
      "label": "Soft",
      "soft": true,
      "start": 15,
      "len": 8
     },
     {
      "section": "h2",
      "label": "Soft",
      "soft": true,
      "start": 37,
      "len": 8
     },
     {
      "section": "brg",
      "label": "Swelling",
      "start": 45,
      "len": 8,
      "soft": false
     },
     {
      "section": "h3",
      "label": "Full",
      "start": 53,
      "len": 16,
      "soft": false
     }
    ],
    "id": "pad",
    "role": "Soft bed",
    "options": [
     {
      "n": "Warm synth pad",
      "where": "Library › Synthesizer › Pad.",
      "why": "Fills the space quietly."
     },
     {
      "n": "Strings, long notes",
      "where": "Library › Studio Strings.",
      "why": "Bigger and more emotional in the final hook."
     },
     {
      "n": "Electric piano, held chords",
      "where": "Library › Vintage Electric Piano.",
      "why": "Warmer and less “synthetic” than a pad."
     },
     {
      "n": "Soft organ",
      "where": "Library › Vintage B3 Organ.",
      "why": "A gentle glow under the hook."
     },
     {
      "n": "Stacked “ooh” voices",
      "where": "Record it yourself.",
      "why": "A bed made of your own voice."
     },
     {
      "n": "One held note on Sa, like a tanpura",
      "where": "Hold one note on any pad, or search loops for “drone”.",
      "why": "Roots the song in the home note."
     },
     {
      "n": "Leave it out",
      "where": "",
      "why": "Fewer parts leave more room for your voice."
     }
    ]
   },
   {
    "name": "Bass",
    "family": "low",
    "regions": [
     {
      "section": "h1",
      "label": "Long notes",
      "soft": true,
      "start": 15,
      "len": 8
     },
     {
      "section": "v2",
      "label": "Long notes",
      "soft": true,
      "start": 25,
      "len": 12
     },
     {
      "section": "h2",
      "label": "Full",
      "start": 37,
      "len": 8,
      "soft": false
     },
     {
      "section": "brg",
      "label": "In",
      "from_bar": 6,
      "start": 51,
      "len": 2,
      "soft": false
     },
     {
      "section": "h3",
      "label": "Full",
      "start": 53,
      "len": 16,
      "soft": false
     }
    ],
    "id": "bass",
    "role": "Bass",
    "options": [
     {
      "n": "Electric bass, played with fingers",
      "where": "Library › Bass, or a Bass Player track.",
      "why": "Round and human."
     },
     {
      "n": "Sub bass",
      "where": "Library › Synthesizer › Bass.",
      "why": "Finneas lets the sub do the low end. Keep it simple."
     },
     {
      "n": "Upright bass",
      "where": "Library › Bass.",
      "why": "Woody and acoustic; suits a small arrangement."
     },
     {
      "n": "Leave it out: the guitar's low strings do it",
      "where": "",
      "why": "Smallest arrangement."
     }
    ]
   },
   {
    "name": "Shaker and soft kick",
    "family": "drums",
    "regions": [
     {
      "section": "v2",
      "label": "Light",
      "soft": true,
      "start": 25,
      "len": 12
     },
     {
      "section": "h2",
      "label": "Fuller",
      "start": 37,
      "len": 8,
      "soft": false
     },
     {
      "section": "brg",
      "label": "In",
      "from_bar": 6,
      "start": 51,
      "len": 2,
      "soft": false
     },
     {
      "section": "h3",
      "label": "Fuller",
      "start": 53,
      "len": 16,
      "soft": false
     }
    ],
    "id": "perc",
    "role": "Percussion",
    "options": [
     {
      "n": "Shaker and soft kick",
      "where": "Library › Percussion and Drum Kit, or loops.",
      "why": "Movement without a full drum kit."
     },
     {
      "n": "Cajon or hand percussion",
      "where": "Library › Percussion, or search loops for “cajon”.",
      "why": "Sounds like a person in the room."
     },
     {
      "n": "Tabla",
      "where": "Loop browser: search “tabla”.",
      "why": "An Indian pulse instead of a drum kit."
     },
     {
      "n": "Brushed drum kit",
      "where": "Add a Drummer track and pick a soft style.",
      "why": "Gentle and live."
     },
     {
      "n": "Lo-fi electronic kit",
      "where": "Library › Electronic Drum Kit.",
      "why": "A bedroom-pop feel."
     },
     {
      "n": "Finger snaps and claps",
      "where": "Record it yourself.",
      "why": "Tiny, human, and very Reels-friendly."
     },
     {
      "n": "One soft kick, half-time",
      "where": "Library › Electronic Drum Kit, or Drum Machine Designer.",
      "why": "Slow and spacious; the late-night pop pulse."
     },
     {
      "n": "808 kick, snare and hi-hats",
      "where": "Library › Electronic Drum Kit, or Drum Machine Designer.",
      "why": "The hip-hop beat under melodic rap."
     },
     {
      "n": "Dhol and claps",
      "where": "Loop browser: search “dhol”. I could not confirm it ships with Logic.",
      "why": "A crowd rhythm for a party song."
     },
     {
      "n": "Leave it out",
      "where": "",
      "why": "Fewer parts leave more room for your voice."
     }
    ]
   }
  ],
  "notes": [
   {
    "title": "Set the key before anything else",
    "text": "As written in D the top note is D4, and your voice report marks D4 to E4 as pressed. The beat loop measured as E major, which pushes the top to E4. Your home is Sa = B. Your year plan suggested F sharp major on 24 December, from an earlier check. A demo take settles it: keep the key where the hook sits in F sharp 3 to B3."
   },
   {
    "title": "Guitar shapes for each key",
    "text": "Sa = D: open D, G, A, Bm. Sa = C: capo 5 and play G, C, D, Em. Sa = B: capo 4 and play G, C, D, Em. The capo versions swap D for G, G for C, A for D and Bm for Em, so there is no barre chord."
   },
   {
    "title": "Check the bar count",
    "text": "This map assumes each lyric line takes 2 bars at 101 bpm. Sing one verse line over a click. If it takes 4 bars, double every section length in arrangement.json and run the tool again."
   },
   {
    "title": "What the beat loop has and lacks",
    "text": "Measured on Project 11: 82% of the energy is below 500 Hz, drums are faint and there is almost nothing above 5 kHz. For this lane, lower the bass, and let a shaker and the guitar supply the missing top end before adding more drums."
   },
   {
    "title": "Leave room for the voice",
    "text": "Turn the beat down about 6 dB before recording, and trim some 250 to 500 Hz from the chord layer so a baritone vocal is not buried."
   }
  ],
  "slug": "teri-hi-baatein",
  "n": 1,
  "lane": "acoustic",
  "updated": "30 December 2026",
  "state": "Lyrics and melody are final. Demo takes come next; the key is still open.",
  "next": [
   {
    "t": "Settle the key",
    "d": "Sing the hook with no music at Sa = B, C, D and F sharp. Keep the key where the top note feels easy.",
    "step": "m4"
   },
   {
    "t": "Record 3 full demo takes",
    "d": "Your voice and one guitar, in the key you chose.",
    "step": "m1"
   },
   {
    "t": "Play the demo on a phone",
    "d": "The plan puts the hook at 0:33, just past the 30-second mark. Check there is a reason to stay.",
    "step": "m5"
   },
   {
    "t": "Finish the brief",
    "d": "Your listener, 2 or 3 benchmark songs and a success number.",
    "step": "f2"
   },
   {
    "t": "Send the best take to 5 listeners",
    "d": "Ask a day later what they remember.",
    "step": "v1"
   }
  ],
  "basis": [
   {
    "t": "Small arrangement: one guitar, one soft pad or strings, light percussion from verse 2.",
    "src": "Year plan, lane 1 recipe",
    "to": "year/lane-acoustic"
   },
   {
    "t": "3 to 5 main sounds. Here: guitar, pad, answer melody, bass, light percussion.",
    "src": "Path step p3",
    "to": "path/p3"
   },
   {
    "t": "One signature sound that plays the hook motif or answers the voice. The Path suggests an Indian one; here it is your choice from the list.",
    "src": "Path step p5",
    "to": "path/p5"
   },
   {
    "t": "Every section changes something, with an energy number from 1 to 10.",
    "src": "Path step p2",
    "to": "path/p2"
   },
   {
    "t": "Leave room for the voice: mute a layer, and if the voice gets clearer, leave it out.",
    "src": "Path step p4",
    "to": "path/p4"
   },
   {
    "t": "Keep some human feel. Here: the guitar is played by hand.",
    "src": "Path step p6",
    "to": "path/p6"
   },
   {
    "t": "First voice within 5 seconds, hook within 30 seconds, 2:30 to 3:00 long.",
    "src": "Year plan, lane 1 recipe",
    "to": "year/lane-acoustic"
   },
   {
    "t": "Strip the music down to what is really needed.",
    "src": "Rick Rubin, in Makers",
    "to": "makers/rick-rubin"
   }
  ],
  "basis_note": "The rules above come from your roadmap. The exact bar counts and the point where each part enters are my choices for this song, not from a source.",
  "open": [
   "Which key? The song was written in D, the beat loop measured as E major, and the year plan suggested F sharp major.",
   "Does one lyric line really take 2 bars at 101 bpm?",
   "Who is the listener, and what is the success number?",
   "Which 2 or 3 benchmark songs?"
  ],
  "path_done": [
   "c1",
   "c4",
   "w1",
   "w2",
   "w3"
  ],
  "makers": [
   {
    "id": "finneas",
    "name": "Finneas",
    "does": "Clears space around the voice. Picks one good kick drum instead of stacking four, and lets the sub bass do the low end.",
    "use": "Verses stay voice and one guitar. Use one soft kick, no stacked drums, and let the bass carry the low end. Mute each layer once; if your voice gets clearer, leave it out.",
    "sources": [
     [
      "Tape Op",
      "https://tapeop.com/interviews/165/finneas-oconnell"
     ]
    ]
   },
   {
    "id": "a-r-rahman",
    "name": "A.R. Rahman",
    "does": "Melody is the core. He checks that a tune can stand alone, and says feel matters more than knowing chords or ragas.",
    "use": "Sing the hook with no music before you build anything. Whatever plays the answer melody, give it your hook tune, not a new one.",
    "sources": [
     [
      "The Week",
      "https://www.theweek.in/theweek/cover/2024/10/16/indian-music-director-a-r-rahman-interview.html"
     ],
     [
      "Rolling Stone India",
      "https://rollingstoneindia.com/the-rs-interview-ar-rahman/2/"
     ]
    ]
   },
   {
    "id": "yo-yo-honey-singh",
    "name": "Yo Yo Honey Singh",
    "does": "Writes from the people and world around him: he watches closely and takes mental notes. He sometimes brings a traditional instrument back with a modern twist.",
    "use": "Your hook is already something a person would say: तेरी ही बातें. Keep it that plain. If you pick sarangi or harmonium for the answer melody, put it over a modern pad and bass: the same kind of twist.",
    "sources": [
     [
      "Curly Tales",
      "https://curlytales.com/honey-singh-reveals-how-he-wrote-dope-shope-chaar-bottle-vodka-paani-paani/amp/"
     ],
     [
      "FACT Magazine",
      "https://www.factmagazines.com/uae/abu-dhabi/fact-chats-honey-singh-talks-hits-hiatus-and-homecoming/"
     ]
    ]
   },
   {
    "id": "max-martin",
    "name": "Max Martin",
    "does": "A chorus can reuse the same melody and still feel new, because the instruments, drums and voice get bigger. The sound of the words matters, not only the meaning.",
    "use": "The final hook keeps the same tune and words. Only the layers grow: harmony voice, answer melody, fuller percussion.",
    "sources": [
     [
      "MusicRadar",
      "https://www.musicradar.com/tutorials/music-theory-songwriting/the-verse-and-chorus-of-that-song-are-exactly-the-same-but-you-dont-really-notice-since-the-energy-of-the-chorus-is-completely-different-cracking-open-max-martins-uber-succesful-songwriting-formula"
     ]
    ]
   },
   {
    "id": "rick-rubin",
    "name": "Rick Rubin",
    "does": "Calls himself a reducer: he strips music down to what is really needed.",
    "use": "Eight parts is the ceiling. Before recording, try the hook with only voice, guitar and bass, and add back only what you miss.",
    "sources": [
     [
      "CBS News",
      "https://www.cbsnews.com/news/rick-rubin-anderson-cooper-60-minutes-interview-2023-01-15/"
     ]
    ]
   }
  ],
  "makers_note": "What each maker does is from the sourced facts in the Makers tab. How to use it in this song is my suggestion.",
  "ideas": [
   {
    "t": "Open with the hook, sung alone",
    "d": "Drop the intro and start on “तेरी ही बातें” with no music. The hook then arrives at 0:00, not 0:33."
   },
   {
    "t": "Put a real sound from the story under the intro",
    "d": "Record the park at evening on your phone. Sound On Sound reports that Finneas used recorded everyday noises on Billie Eilish's first album."
   },
   {
    "t": "Go silent for the last “शामें ढल जाती”",
    "d": "Stop every instrument for that one line, then let one chord ring."
   },
   {
    "t": "Make the answer melody out of your own voice",
    "d": "Chop one sung word of the hook and play it as an instrument. No extra player, and nobody else has that sound."
   },
   {
    "t": "Strip the bridge to voice and one soft bed",
    "d": "No guitar at all for 6 bars, so the final hook feels twice as big."
   },
   {
    "t": "Sing verse 2's first line almost spoken",
    "d": "“इतने लोगों में, तू ही थी वहाँ” as near-speech pulls the listener close before the tune returns."
   }
  ],
  "ideas_note": "These are my ideas, not rules from the roadmap. Try any of them on the demo and keep what gives you a feeling.",
  "types": [
   {
    "id": "acoustic",
    "name": "Acoustic love song",
    "songs": [
     [
      "Baarishein",
      "Anuv Jain"
     ],
     [
      "Budapest",
      "George Ezra"
     ],
     [
      "Hurt (cover)",
      "Johnny Cash"
     ]
    ],
    "sound": "One guitar, one soft pad or strings, light percussion from verse 2.",
    "fit": "Fits this song as written.",
    "picks": {
     "harmony": "Harmony a third above, on line endings",
     "picked": "Acoustic guitar, steel strings",
     "strum": "The same guitar, strummed",
     "answer": "Clean electric guitar",
     "pad": "Warm synth pad",
     "bass": "Electric bass, played with fingers",
     "perc": "Shaker and soft kick"
    }
   },
   {
    "id": "bare",
    "name": "Stripped: voice and one guitar",
    "songs": [
     [
      "Hurt (cover)",
      "Johnny Cash"
     ],
     [
      "Baarishein",
      "Anuv Jain"
     ]
    ],
    "sound": "Your voice and one guitar. Nothing else until you miss it.",
    "fit": "Fits this song as written. It shows your pitch the most, so settle the key first.",
    "picks": {
     "harmony": "Leave it out",
     "picked": "Acoustic guitar, steel strings",
     "strum": "The same guitar, strummed",
     "answer": "Your own voice, hummed or “ooh”",
     "pad": "Leave it out",
     "bass": "Leave it out",
     "perc": "Leave it out"
    }
   },
   {
    "id": "night",
    "name": "Late-night pop",
    "songs": [
     [
      "Excuses",
      "AP Dhillon"
     ],
     [
      "Do I Wanna Know?",
      "Arctic Monkeys"
     ],
     [
      "when the party's over",
      "Billie Eilish"
     ]
    ],
    "sound": "One kick, sub bass and one keys or guitar loop. Leave space.",
    "fit": "Fits the words and tune. Works best slower, at 75 to 95 BPM.",
    "picks": {
     "harmony": "Double the lead: a second take of the same notes",
     "picked": "Electric piano",
     "strum": "Electric piano chords",
     "answer": "Chopped piece of your own hook",
     "pad": "Warm synth pad",
     "bass": "Sub bass",
     "perc": "One soft kick, half-time"
    }
   },
   {
    "id": "ghazal",
    "name": "Modern ghazal",
    "songs": [
     [
      "Hoshwalon Ko Khabar Kya",
      "Jagjit Singh"
     ],
     [
      "Hallelujah",
      "Leonard Cohen"
     ],
     [
      "Kun Faya Kun",
      "A.R. Rahman"
     ]
    ],
    "sound": "Guitar or harmonium, plus one modern sound: sub bass, a pad or a soft 808.",
    "fit": "The repeated line endings suit it. Needs a slower tempo, 60 to 80 BPM.",
    "picks": {
     "harmony": "Leave it out",
     "picked": "Harmonium",
     "strum": "Harmonium, fuller chords",
     "answer": "Sarangi, harmonium or sitar",
     "pad": "One held note on Sa, like a tanpura",
     "bass": "Sub bass",
     "perc": "Tabla"
    }
   },
   {
    "id": "rap",
    "name": "Melodic rap",
    "songs": [
     [
      "Softly",
      "Karan Aujla and Ikky"
     ],
     [
      "Started From the Bottom",
      "Drake"
     ],
     [
      "HUMBLE.",
      "Kendrick Lamar"
     ]
    ],
    "sound": "Boom bap or 808 drums and one melodic loop. Change the beat under verse 2.",
    "fit": "A different song: keep the sung hook, but the verses would need to be rewritten as rap.",
    "picks": {
     "harmony": "Double the lead: a second take of the same notes",
     "picked": "Piano, broken chords",
     "strum": "Piano chords",
     "answer": "Soft synth lead",
     "pad": "Leave it out",
     "bass": "Sub bass",
     "perc": "808 kick, snare and hi-hats"
    }
   },
   {
    "id": "party",
    "name": "Desi party song",
    "songs": [
     [
      "Brown Rang",
      "Yo Yo Honey Singh"
     ],
     [
      "Despacito",
      "Luis Fonsi and Daddy Yankee"
     ],
     [
      "Uptown Funk",
      "Mark Ronson ft. Bruno Mars"
     ]
    ],
    "sound": "A dhol or tumbi style rhythm with 808 and claps. One folk-style riff.",
    "fit": "A different song: this soft, dreamy lyric would fight a party beat.",
    "picks": {
     "harmony": "Double the lead: a second take of the same notes",
     "picked": "Plucked synth",
     "strum": "Muted electric guitar",
     "answer": "Tumbi-style riff",
     "pad": "Leave it out",
     "bass": "Sub bass",
     "perc": "Dhol and claps"
    }
   }
  ],
  "types_note": "The song types, their example songs and their sound recipes come from the five lanes in your Plan tab; “Stripped” is my addition. Which sound goes on which part is my choice.",
  "total_bars": 70,
  "bar_seconds": 2.376237623762376,
  "length_seconds": 166.33663366336634,
  "checks": [
   {
    "label": "First vocal",
    "value": "0:00",
    "target": "by 0:05",
    "ok": true
   },
   {
    "label": "First hook",
    "value": "0:33",
    "target": "by 0:30",
    "ok": false
   },
   {
    "label": "Length",
    "value": "2:46",
    "target": "2:30 to 3:00",
    "ok": true
   }
  ],
  "lyrics": [
   {
    "name": "Verse 1",
    "lines": [
     {
      "text": "[G] तेरी बातों में / [A] डूबा मैं यहाँ",
      "notes": "B B A A B / A A A E A"
     },
     {
      "text": "[D] ढलते सू[G]रज ने / [G] तुझको [A] छुआ [D] था",
      "notes": "D D C# B F# G / G G F# E D"
     },
     {
      "text": "[D] उड़ती तित[G]ली ने / [G] तुझको [A] छुआ [D] था",
      "notes": ""
     },
     {
      "text": "[G] ठहरे लम्हों में / [A] जी लूँ मैं ज़रा",
      "notes": "B B A A B / A A A E A"
     },
     {
      "text": "[D] तेरे का[G]जल ने / [G] मुझको [A] कहा [D] था",
      "notes": "D D C# B F# G / G G F# E D"
     },
     {
      "text": "[D] झुकती पल[G]कों ने / [G] मुझको [A] कहा [D] था",
      "notes": ""
     }
    ]
   },
   {
    "name": "Hook",
    "lines": [
     {
      "text": "[Bm] तेरी ही [G] बातें / [D] मुझको बु[A]ला[D]ती",
      "notes": "D D B F# G / D D F# E D"
     },
     {
      "text": "[Bm] तेरी ही [G] बातें / [D] मुझको हँ[A]सा[D]ती",
      "notes": ""
     },
     {
      "text": "[Bm] तेरी ही [G] बातें / [D] नींदें चु[A]रा[D]ती",
      "notes": ""
     },
     {
      "text": "[Bm] तेरी आँ[G]खों में / [D] शामें ढल [A] जा[D]ती",
      "notes": ""
     }
    ]
   },
   {
    "name": "Verse 2",
    "lines": [
     {
      "say": "Same tune and chords as Verse 1."
     },
     {
      "text": "[G] इतने लोगों में / [A] तू ही थी वहाँ",
      "notes": ""
     },
     {
      "text": "[D] हिलते हों[G]ठों ने / [G] कुछ तो [A] कहा [D] था",
      "notes": ""
     },
     {
      "text": "[D] मेरी धड़[G]कन ने / [G] कुछ तो [A] कहा [D] था",
      "notes": ""
     },
     {
      "text": "[G] इस ख़ामोशी में / [A] जी लूँ मैं ज़रा",
      "notes": ""
     },
     {
      "text": "[D] खुलती ज़ुल्[G]फ़ों ने / [G] मुझको [A] छुआ [D] था",
      "notes": ""
     },
     {
      "text": "[D] तेरी ख़ुश[G]बू ने / [G] मुझको [A] छुआ [D] था",
      "notes": ""
     }
    ]
   },
   {
    "name": "Hook",
    "lines": [
     {
      "say": "As before."
     }
    ]
   },
   {
    "name": "Bridge",
    "lines": [
     {
      "text": "[A] तू जो मिली / [A] सब मिल ग[Bm]या है",
      "notes": "E E C# E / A A G A B"
     },
     {
      "text": "[G] अब क्या माँगूँ / [G] तू मिल ग[A]ई है",
      "notes": "G G F# G / B B A B C#"
     },
     {
      "text": "[A] सपना कोई / [A] जो चल र[Bm]हा है",
      "notes": "E E C# E / A A G A B"
     },
     {
      "text": "[G] टूटे न ये / [G] बस ये दु[A]आ है",
      "notes": "G G F# G / B B A B C#"
     },
     {
      "text": "Hold the last \"है\"; the guitar stops for a beat.",
      "notes": ""
     }
    ]
   },
   {
    "name": "Final hook (twice)",
    "lines": [
     {
      "text": "Ends on \"शामें ढल जाती\".",
      "notes": ""
     }
    ]
   }
  ],
  "brief": [
   [
    "One-line story",
    "I meet her in a park at sunset; she talks, and everything around us goes silent.",
    []
   ],
   [
    "Core emotion",
    "fresh, dreamy love. Not sad. \"Is this real?\"",
    []
   ],
   [
    "Listener",
    "to fill (also blank in artist/artist-identity.md)",
    []
   ],
   [
    "Lane / genre",
    "soft-romantic Hindi pop, acoustic guitar led",
    []
   ],
   [
    "Language mix",
    "Hindi",
    []
   ],
   [
    "Benchmarks (from the Benchmark Finder)",
    "not picked yet. Candidates already in BENCHMARKS.md are below.",
    [
     "Vibe: Baarishein (Anuv Jain): conversational Hindi, tiny arrangement",
     "Beat / production: Maan Meri Jaan (King): hook-led Hindi pop over a beat",
     "Vocal delivery: Can't Help Falling in Love (Elvis Presley): baritone warmth on a simple melody"
    ]
   ],
   [
    "BPM",
    "101 (measured from the beat loop \"Project 11\"). Key: not final. Sa: B is the target.",
    [
     "Composed in D major (Sa = D). Top note is then D4, inside the break zone (pressed at D4 to E4).",
     "The beat loop measured as E major, which would push the top note to E4.",
     "Test the hook a cappella with Sa = B, C and D. Then transpose the beat in Logic."
    ]
   ],
   [
    "Hook range (must be within F#3–B3)",
    "in D it spans D3 to D4 (outside). With Sa = B it spans B2 to B3. Octave assumed, confirm with a demo.",
    []
   ],
   [
    "Structure",
    "Intro → Verse 1 → Hook → Break → Verse 2 → Hook → Bridge → Final hook ×2 → Outro",
    []
   ],
   [
    "Target length",
    "2:30–3:00. Planned: 2:46 (70 bars), see production/arrangement-map.md",
    []
   ],
   [
    "First vocal at (target ≤ 5 s)",
    "0:00 (hummed hook tune)",
    []
   ],
   [
    "First hook at (target ≤ 30 s)",
    "0:33, which is 3 s over. If listeners get bored before the hook at Stage 7, open with the hook.",
    []
   ],
   [
    "Reels moment (timestamp + lines)",
    "the hook, 0:33 to 0:52, all four lines",
    []
   ],
   [
    "What makes it different",
    "to fill. Strongest candidate: \"हिलते होंठों ने कुछ तो कहा था\" (her lips move, he hears nothing)",
    []
   ],
   [
    "Success metric",
    "to fill",
    []
   ]
  ]
 }
];
