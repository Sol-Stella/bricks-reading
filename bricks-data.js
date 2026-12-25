// Lucas's Bricks Reading Vocab — Modular Books Data Catalog (GitHub Pages)
// 새 책(예: Bricks Reading 100 L1/L3, 150, 200)이나 새 유닛을 추가할 때는
// index.html을 수정하지 않고 아래 window.BRICKS_BOOKS 배열 끝에 책 객체를 추가하거나,
// 앱 우측 상단 [어머님용 기록장(⚙️) → ➕ 책 · 유닛 추가]에서 JSON을 불러온 뒤
// 'bricks-data.js 내보내기'로 파일을 내려받아 GitHub 저장소에 덮어쓰시면 됩니다.

window.BRICKS_BOOKS = [
  {
    "id": "br100nf-l2",
    "logPrefix": "BR100NF-L2",
    "title": "Bricks Reading 100 Nonfiction · Level 2",
    "shortTitle": "100 Nonfiction L2",
    "level": "Level 2 · Nonfiction",
    "badgeColor": "mint",
    "units": [
      {
        "num": 1,
        "id": "u01",
        "title": "Frogs or Toads?",
        "theme": "mint",
        "intro": "Compare frogs and toads and see where each animal lives!",
        "words": [
          {
            "num": 1,
            "word": "similar",
            "pos": "adj.",
            "meaning": "almost the same in some ways",
            "example": "Frogs and toads look similar, but their skin is different.",
            "hint": "Opp: different"
          },
          {
            "num": 2,
            "word": "thin",
            "pos": "adj.",
            "meaning": "not thick; slender and light",
            "example": "A frog has thin, wet skin that lets water in.",
            "hint": "Opp: thick"
          },
          {
            "num": 3,
            "word": "smooth",
            "pos": "adj.",
            "meaning": "flat and soft with no bumps",
            "example": "The green frog has smooth skin near the pond.",
            "hint": "Opp: bumpy"
          },
          {
            "num": 4,
            "word": "wet",
            "pos": "adj.",
            "meaning": "covered with water or damp",
            "example": "Frogs stay near ponds to keep their skin wet.",
            "hint": "Opp: dry"
          },
          {
            "num": 5,
            "word": "dig",
            "pos": "v.",
            "meaning": "to make a hole in dirt or sand",
            "example": "Some toads dig into the cool dirt to hide from the sun.",
            "hint": "Also: scoop dirt"
          },
          {
            "num": 6,
            "word": "dry",
            "pos": "adj.",
            "meaning": "having no water; not wet",
            "example": "Toads have dry skin, so they can live far from ponds.",
            "hint": "Opp: wet"
          },
          {
            "num": 7,
            "word": "bumpy",
            "pos": "adj.",
            "meaning": "covered with small raised spots or lumps",
            "example": "You can spot a toad by its brown, bumpy skin.",
            "hint": "Opp: smooth"
          },
          {
            "num": 8,
            "word": "desert",
            "pos": "n.",
            "meaning": "a very dry place with sand and little rain",
            "example": "Even a hot desert can be home to some tough toads.",
            "hint": "Also: dry land"
          },
          {
            "num": 9,
            "word": "frog",
            "pos": "n.",
            "meaning": "a small jumping animal with smooth, wet skin",
            "example": "The frog leaped from the muddy bank into the water.",
            "hint": "Also: pond jumper"
          },
          {
            "num": 10,
            "word": "toad",
            "pos": "n.",
            "meaning": "a frog-like animal with dry, bumpy skin",
            "example": "The brown toad hopped slowly across the garden dirt.",
            "hint": "Also: land hopper"
          },
          {
            "num": 11,
            "word": "high",
            "pos": "adv.",
            "meaning": "far up off the ground",
            "example": "A frog's strong back legs help it jump high into the air.",
            "hint": "Opp: low"
          },
          {
            "num": 12,
            "word": "live",
            "pos": "v.",
            "meaning": "to make a home in a place",
            "example": "Frogs live near water, while toads often live on land.",
            "hint": "Also: dwell / stay"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "similar",
            "type": "Synonym",
            "context": "Frogs and toads look <u>similar</u> at first glance.",
            "prompt": "What is another word for <u>similar</u>?",
            "choices": [
              "tiny",
              "hungry",
              "loud",
              "alike"
            ],
            "ans": "D",
            "clue": "Think of two animals that look almost the same."
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "thin",
            "type": "Opposite",
            "context": "A frog has <u>thin</u> skin, unlike a heavy shell.",
            "prompt": "Which word means the OPPOSITE of <u>thin</u>?",
            "choices": [
              "thick",
              "wet",
              "green",
              "fast"
            ],
            "ans": "A",
            "clue": "Look for the word that is NOT slim or narrow."
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "smooth",
            "type": "Opposite",
            "context": "A frog's back feels <u>smooth</u> when you look closely.",
            "prompt": "Which word means the OPPOSITE of <u>smooth</u>?",
            "choices": [
              "quiet",
              "bumpy",
              "clean",
              "shiny"
            ],
            "ans": "B",
            "clue": "Toads have the opposite kind of skin!"
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "wet",
            "type": "Blank",
            "context": "After jumping out of the pond, the frog's skin is still _____.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "bumpy",
              "high",
              "wet",
              "dry"
            ],
            "ans": "C",
            "clue": "Water from the pond makes skin damp."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "dig",
            "type": "Paraphrase",
            "context": "A toad uses its back feet to <u>dig</u> into soft soil.",
            "prompt": "When a toad <u>digs</u>, it ---.",
            "choices": [
              "makes a hole in the dirt",
              "hops onto a lily pad",
              "swims across a deep lake",
              "sings a loud song at night"
            ],
            "ans": "A",
            "clue": "Toads push soil away to get underground."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "dry",
            "type": "Inference",
            "context": "A toad's skin is <u>dry</u>, so it does not need to stay in water all day.",
            "prompt": "If something is <u>dry</u>, it ---.",
            "choices": [
              "feels icy and slippery",
              "is full of cool rainwater",
              "is floating in a river",
              "has no water on it"
            ],
            "ans": "D",
            "clue": "It is the opposite of wet or damp."
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "bumpy",
            "type": "Blank",
            "context": "Unlike a smooth frog, a toad has rough, _____ skin.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "smooth",
              "similar",
              "thin",
              "bumpy"
            ],
            "ans": "D",
            "clue": "Toad skin has lots of little lumps on it."
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "desert",
            "type": "Direct",
            "context": "Some toads can even survive in a hot <u>desert</u>.",
            "prompt": "What is a <u>desert</u>?",
            "choices": [
              "A deep ocean full of whales",
              "A snowy mountain with ski trails",
              "A very dry place with little rain",
              "A grassy park with a pond"
            ],
            "ans": "C",
            "clue": "It is sunny, sandy, and very dry."
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "frog",
            "type": "Inference",
            "context": "With its long legs and smooth, wet skin, the <u>frog</u> jumped into the pond.",
            "prompt": "Which clue best fits a <u>frog</u>?",
            "choices": [
              "It lives near water and has smooth, wet skin.",
              "It has dry, bumpy skin and hates water.",
              "It has feathers and flies south.",
              "It grows antlers on its head."
            ],
            "ans": "A",
            "clue": "Remember how a frog's skin feels and where it lives."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "toad",
            "type": "Paraphrase",
            "context": "A <u>toad</u> has shorter legs and dryer skin than a frog.",
            "prompt": "What is a <u>toad</u>?",
            "choices": [
              "A green leaf floating on water",
              "A frog-like animal with dry, bumpy skin",
              "A shiny fish with big fins",
              "A tiny bug with six legs"
            ],
            "ans": "B",
            "clue": "It looks a bit like a frog, but its skin is dry and bumpy."
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "high",
            "type": "Blank",
            "context": "Frogs have long back legs so they can leap very _____.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "bumpy",
              "high",
              "similar",
              "dry"
            ],
            "ans": "B",
            "clue": "Long legs help a frog jump far up."
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "live",
            "type": "Paraphrase",
            "context": "Most frogs <u>live</u> close to ponds and streams.",
            "prompt": "To <u>live</u> in a place means to ---.",
            "choices": [
              "draw a map of it",
              "dig a tunnel under it",
              "make your home there",
              "run away from it fast"
            ],
            "ans": "C",
            "clue": "Where an animal stays and makes its home."
          }
        ],
        "logVol": "BR100NF-L2 U01"
      },
      {
        "num": 2,
        "id": "u02",
        "title": "Male or Female?",
        "theme": "peach",
        "intro": "Discover how male and female wild animals look different!",
        "words": [
          {
            "num": 1,
            "word": "male",
            "pos": "adj.",
            "meaning": "being a boy or man animal",
            "example": "The male lion grows a thick golden mane.",
            "hint": "Opp: female"
          },
          {
            "num": 2,
            "word": "female",
            "pos": "adj.",
            "meaning": "being a girl or woman animal",
            "example": "The female lion does most of the hunting for her pride.",
            "hint": "Opp: male"
          },
          {
            "num": 3,
            "word": "heavy",
            "pos": "adj.",
            "meaning": "weighing a lot; hard to lift",
            "example": "Big antlers can feel very heavy on a deer's head.",
            "hint": "Opp: light"
          },
          {
            "num": 4,
            "word": "mane",
            "pos": "n.",
            "meaning": "long, thick hair around a lion's neck and head",
            "example": "A male lion's big mane helps protect his neck.",
            "hint": "Also: lion's fur"
          },
          {
            "num": 5,
            "word": "neck",
            "pos": "n.",
            "meaning": "the body part joining the head to the body",
            "example": "The lion's thick mane covers its neck during a fight.",
            "hint": "Also: body part"
          },
          {
            "num": 6,
            "word": "tail",
            "pos": "n.",
            "meaning": "the long part at the back end of an animal",
            "example": "A male peafowl spreads its colorful tail like a fan.",
            "hint": "Also: back feathers"
          },
          {
            "num": 7,
            "word": "antler",
            "pos": "n.",
            "meaning": "a branched horn that grows on a deer's head",
            "example": "A male deer uses each sharp antler to push rivals away.",
            "hint": "Also: deer horn"
          },
          {
            "num": 8,
            "word": "fight",
            "pos": "v.",
            "meaning": "to push, hit, or battle another animal",
            "example": "Two male deer lock antlers and fight in the forest.",
            "hint": "Also: battle"
          },
          {
            "num": 9,
            "word": "lion",
            "pos": "n.",
            "meaning": "a huge wild cat that lives in groups in Africa",
            "example": "The male lion rested under a tree while cubs played.",
            "hint": "Also: big wild cat"
          },
          {
            "num": 10,
            "word": "large",
            "pos": "adj.",
            "meaning": "very big in size",
            "example": "Male elephants and lions are often large and strong.",
            "hint": "Syn: big / Opp: small"
          },
          {
            "num": 11,
            "word": "peafowl",
            "pos": "n.",
            "meaning": "a big bird; the male has bright, shiny tail feathers",
            "example": "The male peafowl dances to get the female's attention.",
            "hint": "Also: peacock"
          },
          {
            "num": 12,
            "word": "deer",
            "pos": "n.",
            "meaning": "a fast forest animal with long legs and hooves",
            "example": "A male deer stood quietly among the tall trees.",
            "hint": "Also: woodland animal"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "male",
            "type": "Opposite",
            "context": "Only the <u>male</u> deer grows big antlers on its head.",
            "prompt": "Which word means the OPPOSITE of <u>male</u>?",
            "choices": [
              "large",
              "heavy",
              "female",
              "strong"
            ],
            "ans": "C",
            "clue": "Male means boy animal; what means girl animal?"
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "female",
            "type": "Inference",
            "context": "The <u>female</u> peafowl has plain brown feathers to hide her nest.",
            "prompt": "A <u>female</u> animal is a ---.",
            "choices": [
              "baby animal",
              "noisy bird",
              "wild cat",
              "girl animal"
            ],
            "ans": "D",
            "clue": "Female is the opposite of male."
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "heavy",
            "type": "Opposite",
            "context": "A lion's thick fur and strong body make it very <u>heavy</u>.",
            "prompt": "Which word means the OPPOSITE of <u>heavy</u>?",
            "choices": [
              "large",
              "wild",
              "long",
              "light"
            ],
            "ans": "D",
            "clue": "Something that is easy to pick up is NOT heavy."
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "mane",
            "type": "Blank",
            "context": "You can tell a male lion easily by the thick _____ around his head.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "mane",
              "deer",
              "tail",
              "antler"
            ],
            "ans": "A",
            "clue": "It is the fluffy ring of hair around a male lion's face."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "neck",
            "type": "Paraphrase",
            "context": "The male lion's hair keeps his <u>neck</u> safe.",
            "prompt": "Where is an animal's <u>neck</u>?",
            "choices": [
              "At the very tip of its tail",
              "Inside its sharp claws",
              "Between its head and its shoulders",
              "On the bottom of its back feet"
            ],
            "ans": "C",
            "clue": "It connects the head to the rest of the body."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "tail",
            "type": "Blank",
            "context": "The male peafowl lifts its bright, long _____ to show off.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "neck",
              "mane",
              "tail",
              "antler"
            ],
            "ans": "C",
            "clue": "Peafowl have huge colorful feathers at their back end."
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "antler",
            "type": "Direct",
            "context": "Every year, a male deer grows a new pair of <u>antlers</u>.",
            "prompt": "What is an <u>antler</u>?",
            "choices": [
              "A branched horn on a deer's head",
              "A colorful feather on a bird",
              "A stripe along a zebra's back",
              "A soft paw on a big cat"
            ],
            "ans": "A",
            "clue": "Deer grow these hard, tree-like horns on their heads."
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "fight",
            "type": "Paraphrase",
            "context": "Male lions sometimes <u>fight</u> to guard their home.",
            "prompt": "When two animals <u>fight</u>, they ---.",
            "choices": [
              "hide quietly under tall grass",
              "battle or try to beat each other",
              "share sweet berries together",
              "sleep side by side in the shade"
            ],
            "ans": "B",
            "clue": "They clash to see who is stronger."
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "lion",
            "type": "Inference",
            "context": "The <u>lion</u> shook its golden mane and let out a loud roar.",
            "prompt": "What kind of animal is a <u>lion</u>?",
            "choices": [
              "A big wild cat",
              "A colorful forest bird",
              "A gentle deer with antlers",
              "A small hopping pond animal"
            ],
            "ans": "A",
            "clue": "Think of the big cat famous for its roar and mane."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "large",
            "type": "Synonym",
            "context": "A male peafowl opens a <u>large</u> fan of blue and green feathers.",
            "prompt": "What is another word for <u>large</u>?",
            "choices": [
              "dry",
              "big",
              "tiny",
              "quiet"
            ],
            "ans": "B",
            "clue": "It means great in size."
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "peafowl",
            "type": "Paraphrase",
            "context": "The colorful <u>peafowl</u> opened its sparkling feathers.",
            "prompt": "What is special about a male <u>peafowl</u>?",
            "choices": [
              "It has thick hair around its neck.",
              "It has bright, showy tail feathers.",
              "It grows two hard antlers.",
              "It digs holes in the desert."
            ],
            "ans": "B",
            "clue": "Many people call the male bird a peacock!"
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "deer",
            "type": "Blank",
            "context": "Only the male _____ grows branched antlers on its head.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "peafowl",
              "frog",
              "lion",
              "deer"
            ],
            "ans": "D",
            "clue": "Which woodland animal is famous for antlers?"
          }
        ],
        "logVol": "BR100NF-L2 U02"
      },
      {
        "num": 3,
        "id": "u03",
        "title": "Let's Go Skateboarding!",
        "theme": "sky",
        "intro": "Learn safety gear and cool moves for skateboarding!",
        "words": [
          {
            "num": 1,
            "word": "helmet",
            "pos": "n.",
            "meaning": "a hard hat that keeps your head safe",
            "example": "Always buckle your helmet before stepping on a skateboard.",
            "hint": "Also: safety hat"
          },
          {
            "num": 2,
            "word": "elbow",
            "pos": "n.",
            "meaning": "the middle joint where your arm bends",
            "example": "Put soft pads on each elbow in case you tumble.",
            "hint": "Also: arm bend"
          },
          {
            "num": 3,
            "word": "hurt",
            "pos": "v.",
            "meaning": "to cause pain or get injured",
            "example": "Pads keep you from getting hurt if you fall down.",
            "hint": "Syn: injure"
          },
          {
            "num": 4,
            "word": "get on",
            "pos": "phr.",
            "meaning": "to step onto a bike, board, or bus",
            "example": "Hold steady and get on the skateboard with one foot first.",
            "hint": "Opp: get off"
          },
          {
            "num": 5,
            "word": "forward",
            "pos": "adv.",
            "meaning": "toward the front; ahead",
            "example": "Push with your back foot to roll forward smoothly.",
            "hint": "Opp: backward"
          },
          {
            "num": 6,
            "word": "drag",
            "pos": "v.",
            "meaning": "to pull or slide lightly along the ground",
            "example": "To slow down, drag your back shoe gently on the ground.",
            "hint": "Also: slide on ground"
          },
          {
            "num": 7,
            "word": "press",
            "pos": "v.",
            "meaning": "to push down firmly on something",
            "example": "Press down on the tail of the board to lift the front wheels.",
            "hint": "Syn: push"
          },
          {
            "num": 8,
            "word": "trick",
            "pos": "n.",
            "meaning": "a fun, skillful move on a skateboard",
            "example": "After weeks of riding, Leo learned his first jump trick.",
            "hint": "Also: cool stunt"
          },
          {
            "num": 9,
            "word": "skateboard",
            "pos": "v.",
            "meaning": "to ride on a board with four small wheels",
            "example": "Mia likes to skateboard at the park after school.",
            "hint": "Also: ride a board"
          },
          {
            "num": 10,
            "word": "knee",
            "pos": "n.",
            "meaning": "the middle joint where your leg bends",
            "example": "Knee pads cushion your knee if you slip off the board.",
            "hint": "Also: leg bend"
          },
          {
            "num": 11,
            "word": "protect",
            "pos": "v.",
            "meaning": "to keep safe from harm or injury",
            "example": "A helmet and pads protect your body while you skate.",
            "hint": "Syn: guard / keep safe"
          },
          {
            "num": 12,
            "word": "practice",
            "pos": "v.",
            "meaning": "to do something again and again to get better",
            "example": "If you practice every day, skateboarding gets much easier!",
            "hint": "Syn: train"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "helmet",
            "type": "Blank",
            "context": "Wear a hard _____ to keep your head safe when you ride.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "trick",
              "elbow",
              "helmet",
              "knee"
            ],
            "ans": "C",
            "clue": "It protects your head if you fall."
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "elbow",
            "type": "Paraphrase",
            "context": "She wore a pad over her <u>elbow</u> while skateboarding.",
            "prompt": "Where is your <u>elbow</u>?",
            "choices": [
              "In the middle of your leg",
              "At the bottom of your shoe",
              "At the very top of your head",
              "In the middle of your arm where it bends"
            ],
            "ans": "D",
            "clue": "Bend your arm—that pointy middle part!"
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "hurt",
            "type": "Inference",
            "context": "Without pads, falling on the hard sidewalk can <u>hurt</u> you.",
            "prompt": "If you get <u>hurt</u>, you ---.",
            "choices": [
              "feel pain or get an injury",
              "learn a brand-new trick",
              "tie your shoelaces tighter",
              "roll much faster down a hill"
            ],
            "ans": "A",
            "clue": "Falling on concrete without pads causes pain."
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "get on",
            "type": "Paraphrase",
            "context": "Place your front foot down to <u>get on</u> the board.",
            "prompt": "What does <u>get on</u> mean here?",
            "choices": [
              "To carry the board home",
              "To step onto the skateboard",
              "To paint stripes on the board",
              "To jump over a tall bench"
            ],
            "ans": "B",
            "clue": "You step up onto the board to start riding."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "forward",
            "type": "Opposite",
            "context": "Lean slightly <u>forward</u> as the skateboard starts moving.",
            "prompt": "Which word means the OPPOSITE of <u>forward</u>?",
            "choices": [
              "ahead",
              "fast",
              "upward",
              "backward"
            ],
            "ans": "D",
            "clue": "Forward goes toward the front; what goes the other way?"
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "drag",
            "type": "Inference",
            "context": "To stop safely, <u>drag</u> your back foot along the pavement.",
            "prompt": "When you <u>drag</u> your foot to stop, you ---.",
            "choices": [
              "kick the skateboard far away",
              "lift both feet high in the air",
              "rub or slide your shoe along the ground",
              "spin around in three circles"
            ],
            "ans": "C",
            "clue": "Letting your shoe lightly scrape the ground slows you down."
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "press",
            "type": "Synonym",
            "context": "<u>Press</u> your back foot on the tail to turn the board.",
            "prompt": "What is another word for <u>press</u>?",
            "choices": [
              "hide",
              "drop",
              "catch",
              "push"
            ],
            "ans": "D",
            "clue": "Think of pushing a button or pushing down on the board."
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "trick",
            "type": "Direct",
            "context": "Jumping the board into the air is a cool <u>trick</u>.",
            "prompt": "What is a <u>trick</u> in skateboarding?",
            "choices": [
              "A skillful and fun move",
              "A smooth road in the park",
              "A hard hat for your head",
              "A pad worn on your leg"
            ],
            "ans": "A",
            "clue": "Skaters practice cool jumps and spins."
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "skateboard",
            "type": "Blank",
            "context": "With his pads buckled tight, Ben was ready to _____ down the path.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "protect",
              "skateboard",
              "hurt",
              "press"
            ],
            "ans": "B",
            "clue": "The action of riding a board with wheels."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "knee",
            "type": "Paraphrase",
            "context": "He strapped thick pads around each <u>knee</u>.",
            "prompt": "Where is your <u>knee</u>?",
            "choices": [
              "In the middle of your leg where it bends",
              "On the back of your hand",
              "In the middle of your arm",
              "Right under your chin"
            ],
            "ans": "A",
            "clue": "It is the joint in the middle of your leg."
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "protect",
            "type": "Synonym",
            "context": "Strong safety gear will <u>protect</u> you if you fall.",
            "prompt": "What does <u>protect</u> mean?",
            "choices": [
              "To race ahead",
              "To keep safe",
              "To shout loudly",
              "To move slowly"
            ],
            "ans": "B",
            "clue": "Safety gear guards you from getting hurt."
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "practice",
            "type": "Blank",
            "context": "You will learn to balance well if you _____ a little every day.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "hurt",
              "drag",
              "practice",
              "get on"
            ],
            "ans": "C",
            "clue": "Doing a skill over and over makes you better."
          }
        ],
        "logVol": "BR100NF-L2 U03"
      },
      {
        "num": 4,
        "id": "u04",
        "title": "What Makes a Good Player?",
        "theme": "lavender",
        "intro": "See what great sportsmanship looks like on the field!",
        "words": [
          {
            "num": 1,
            "word": "win",
            "pos": "v.",
            "meaning": "to finish first or get the highest score",
            "example": "Everyone hopes to win, but playing kindly matters more.",
            "hint": "Opp: lose"
          },
          {
            "num": 2,
            "word": "rule",
            "pos": "n.",
            "meaning": "a guide that tells players what is allowed",
            "example": "Every player must follow each rule so the game stays safe.",
            "hint": "Also: game law"
          },
          {
            "num": 3,
            "word": "fair",
            "pos": "adv.",
            "meaning": "in an honest way that follows the rules",
            "example": "Good teammates always play fair and never cheat.",
            "hint": "Opp: unfairly"
          },
          {
            "num": 4,
            "word": "cheat",
            "pos": "v.",
            "meaning": "to break the rules to try to win",
            "example": "A good player will never cheat just to score a goal.",
            "hint": "Opp: play fair"
          },
          {
            "num": 5,
            "word": "referee",
            "pos": "n.",
            "meaning": "the person who watches a game and enforces the rules",
            "example": "The referee blew the whistle when the ball went out.",
            "hint": "Also: game judge"
          },
          {
            "num": 6,
            "word": "respect",
            "pos": "v.",
            "meaning": "to treat others kindly and value them",
            "example": "Shake hands after the game to respect the other team.",
            "hint": "Also: show kindness"
          },
          {
            "num": 7,
            "word": "show off",
            "pos": "phr.",
            "meaning": "to brag or try to make others notice how good you are",
            "example": "Even if you score three goals, do not show off.",
            "hint": "Also: brag"
          },
          {
            "num": 8,
            "word": "lose",
            "pos": "v.",
            "meaning": "to not win a game or contest",
            "example": "Even when you lose, smile and say 'Good game!'",
            "hint": "Opp: win"
          },
          {
            "num": 9,
            "word": "player",
            "pos": "n.",
            "meaning": "a person who takes part in a sport or game",
            "example": "Every player on the team gets a turn on the field.",
            "hint": "Also: athlete"
          },
          {
            "num": 10,
            "word": "listen",
            "pos": "v.",
            "meaning": "to pay close attention to what someone says",
            "example": "Stop talking and listen when the coach explains the play.",
            "hint": "Also: hear closely"
          },
          {
            "num": 11,
            "word": "carefully",
            "pos": "adv.",
            "meaning": "in a thoughtful, attentive way",
            "example": "Watch the ball carefully before you swing the bat.",
            "hint": "Opp: carelessly"
          },
          {
            "num": 12,
            "word": "coach",
            "pos": "n.",
            "meaning": "the person who teaches and leads a sports team",
            "example": "Our coach praised us for working together as a team.",
            "hint": "Also: team teacher"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "win",
            "type": "Opposite",
            "context": "Our team worked hard to <u>win</u> the soccer match.",
            "prompt": "Which word means the OPPOSITE of <u>win</u>?",
            "choices": [
              "cheer",
              "lose",
              "play",
              "listen"
            ],
            "ans": "B",
            "clue": "If you do not win a game, what happens?"
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "rule",
            "type": "Blank",
            "context": "Do not touch the soccer ball with your hands—that is an important _____.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "referee",
              "player",
              "coach",
              "rule"
            ],
            "ans": "D",
            "clue": "It tells you what you can and cannot do in a game."
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "fair",
            "type": "Inference",
            "context": "Good athletes play <u>fair</u> even when the score is close.",
            "prompt": "When you play <u>fair</u>, you ---.",
            "choices": [
              "hide the ball from the other team",
              "pretend you never made a mistake",
              "follow the rules and stay honest",
              "shout at the referee loudly"
            ],
            "ans": "C",
            "clue": "Fair play means being honest and following the rules."
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "cheat",
            "type": "Paraphrase",
            "context": "It is wrong to <u>cheat</u> during a friendly game.",
            "prompt": "What does it mean to <u>cheat</u>?",
            "choices": [
              "To pass the ball to a teammate",
              "To clap when the game is over",
              "To sit on the bench and rest",
              "To break the rules to get an unfair win"
            ],
            "ans": "D",
            "clue": "Trying to win by breaking the rules."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "referee",
            "type": "Direct",
            "context": "The <u>referee</u> stopped the match to check a foul.",
            "prompt": "Who is a <u>referee</u>?",
            "choices": [
              "A person who makes sure players follow the rules",
              "A bus driver for the school team",
              "A fan cheering in the top row",
              "A player who scores the most goals"
            ],
            "ans": "A",
            "clue": "This person blows the whistle and checks the rules."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "respect",
            "type": "Paraphrase",
            "context": "Great players <u>respect</u> both their teammates and rivals.",
            "prompt": "When you <u>respect</u> other players, you ---.",
            "choices": [
              "laugh when they drop the ball",
              "ignore what the coach says",
              "treat them kindly and politely",
              "push past them to get water"
            ],
            "ans": "C",
            "clue": "It means showing polite care and fairness."
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "show off",
            "type": "Inference",
            "context": "After making a great catch, Sam stayed humble and did not <u>show off</u>.",
            "prompt": "If someone <u>shows off</u>, they ---.",
            "choices": [
              "listen quietly to the coach",
              "brag or act boastful to get attention",
              "put away the balls after practice",
              "help a fallen player stand up"
            ],
            "ans": "B",
            "clue": "Doing flashy things just to brag in front of others."
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "lose",
            "type": "Blank",
            "context": "Even if we _____ today's match, we will shake hands and try again.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "listen",
              "lose",
              "respect",
              "win"
            ],
            "ans": "B",
            "clue": "The opposite of winning a game."
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "player",
            "type": "Synonym",
            "context": "A good <u>player</u> passes the ball and cheers for friends.",
            "prompt": "What is another word for a <u>player</u> in a sport?",
            "choices": [
              "athlete",
              "rulebook",
              "trophy",
              "whistle"
            ],
            "ans": "A",
            "clue": "Someone who plays in a match or sport."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "listen",
            "type": "Blank",
            "context": "Before the game begins, _____ closely to the coach's plan.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "cheat",
              "lose",
              "listen",
              "show off"
            ],
            "ans": "C",
            "clue": "Use your ears to pay attention!"
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "carefully",
            "type": "Synonym",
            "context": "The team listened <u>carefully</u> to every safety tip.",
            "prompt": "What is another way to say <u>carefully</u>?",
            "choices": [
              "sleepily and slowly",
              "loudly and angrily",
              "quickly without looking",
              "closely and thoughtfully"
            ],
            "ans": "D",
            "clue": "Paying close attention so you don't miss anything."
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "coach",
            "type": "Paraphrase",
            "context": "The <u>coach</u> showed the kids how to pass the ball.",
            "prompt": "What does a <u>coach</u> do?",
            "choices": [
              "Teaches and guides a sports team",
              "Sells snacks outside the park",
              "Blows the whistle to call fouls",
              "Paints white lines on the grass"
            ],
            "ans": "A",
            "clue": "This person trains and leads the team."
          }
        ],
        "logVol": "BR100NF-L2 U04"
      },
      {
        "num": 5,
        "id": "u05",
        "title": "Can You Eat Green?",
        "theme": "mint",
        "intro": "Explore plant-based foods and what makes a healthy diet!",
        "words": [
          {
            "num": 1,
            "word": "meat",
            "pos": "n.",
            "meaning": "food that comes from animals, like beef or chicken",
            "example": "Vegetarians choose not to eat meat like pork or beef.",
            "hint": "Also: animal food"
          },
          {
            "num": 2,
            "word": "vegetable",
            "pos": "n.",
            "meaning": "a healthy plant food like carrots, broccoli, or spinach",
            "example": "Try to put a colorful vegetable on your plate at lunch.",
            "hint": "Also: plant food"
          },
          {
            "num": 3,
            "word": "grain",
            "pos": "n.",
            "meaning": "tiny plant seeds like rice, wheat, or oats",
            "example": "Bread and rice are foods made from healthy grain.",
            "hint": "Also: rice / wheat"
          },
          {
            "num": 4,
            "word": "nut",
            "pos": "n.",
            "meaning": "a crunchy seed inside a hard shell, like a walnut",
            "example": "A handful of nuts makes a crunchy, healthy snack.",
            "hint": "Also: almond / peanut"
          },
          {
            "num": 5,
            "word": "bean",
            "pos": "n.",
            "meaning": "a small plant seed that grows in a pod and has protein",
            "example": "Black beans and kidney beans help build strong muscles.",
            "hint": "Also: protein seed"
          },
          {
            "num": 6,
            "word": "dairy",
            "pos": "adj.",
            "meaning": "made from milk, such as cheese or yogurt",
            "example": "Some vegetarians still eat dairy foods like milk and cheese.",
            "hint": "Also: milk foods"
          },
          {
            "num": 7,
            "word": "diet",
            "pos": "n.",
            "meaning": "the kinds of food a person eats every day",
            "example": "A balanced diet includes fruits, vegetables, and grains.",
            "hint": "Also: daily food"
          },
          {
            "num": 8,
            "word": "pain",
            "pos": "n.",
            "meaning": "a hurting feeling in the body",
            "example": "Some people avoid meat because they do not want animals to feel pain.",
            "hint": "Syn: hurt / ache"
          },
          {
            "num": 9,
            "word": "vegetarian",
            "pos": "n.",
            "meaning": "a person who eats plant foods and does not eat meat",
            "example": "A vegetarian eats meals made of veggies, beans, and grains.",
            "hint": "Also: plant eater"
          },
          {
            "num": 10,
            "word": "healthy",
            "pos": "adj.",
            "meaning": "good for your body; strong and well",
            "example": "Eating fresh veggies every day keeps your body healthy.",
            "hint": "Opp: unhealthy / sick"
          },
          {
            "num": 11,
            "word": "energy",
            "pos": "n.",
            "meaning": "the power your body needs to move, play, and think",
            "example": "Good food gives you energy to run and learn at school.",
            "hint": "Syn: power"
          },
          {
            "num": 12,
            "word": "feeling",
            "pos": "n.",
            "meaning": "an emotion inside you, like joy or kindness",
            "example": "Helping animals and the Earth gives many people a good feeling.",
            "hint": "Also: emotion"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "meat",
            "type": "Inference",
            "context": "Emma is a vegetarian, so she eats beans instead of <u>meat</u>.",
            "prompt": "Where does <u>meat</u> come from?",
            "choices": [
              "From animals like cows or chickens",
              "From sweet berries on a bush",
              "From crunchy seeds in the dirt",
              "From tall trees in an orchard"
            ],
            "ans": "A",
            "clue": "Think of foods like beef, pork, and chicken."
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "vegetable",
            "type": "Blank",
            "context": "Carrots, spinach, and broccoli are each a tasty _____.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "pain",
              "meat",
              "vegetable",
              "dairy"
            ],
            "ans": "C",
            "clue": "These green and orange foods grow as plants."
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "grain",
            "type": "Direct",
            "context": "Oats, corn, and wheat are kinds of <u>grain</u>.",
            "prompt": "What is <u>grain</u>?",
            "choices": [
              "A sweet snack full of sugar",
              "A juicy fruit from a vine",
              "Plant seeds used to make foods like bread and rice",
              "Milk and cheese from a farm"
            ],
            "ans": "C",
            "clue": "Think of rice, oats, and wheat used for bread."
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "nut",
            "type": "Paraphrase",
            "context": "Almonds and walnuts are crunchy <u>nuts</u> that give you power.",
            "prompt": "What is a <u>nut</u>?",
            "choices": [
              "A soft soup served in a bowl",
              "A green leaf used in salads",
              "A sweet juice poured in a glass",
              "A dry, crunchy food that grows in a hard shell"
            ],
            "ans": "D",
            "clue": "Almonds, walnuts, and cashews are examples."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "bean",
            "type": "Blank",
            "context": "Vegetarians often eat a warm bowl of _____ soup for protein.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "feeling",
              "pain",
              "diet",
              "bean"
            ],
            "ans": "D",
            "clue": "Small round plant seeds like black beans or soy."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "dairy",
            "type": "Paraphrase",
            "context": "Yogurt, butter, and cheese are <u>dairy</u> foods.",
            "prompt": "What does <u>dairy</u> mean?",
            "choices": [
              "Grown underground in dirt",
              "Made from milk",
              "Baked only with salt",
              "Picked from an apple tree"
            ],
            "ans": "B",
            "clue": "Milk, cheese, and yogurt belong in this food group."
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "diet",
            "type": "Paraphrase",
            "context": "Eating lots of plants is part of a green <u>diet</u>.",
            "prompt": "What is a person's <u>diet</u>?",
            "choices": [
              "The books they read before bed",
              "The kinds of food they usually eat",
              "The clothes they wear in winter",
              "The sports they play at school"
            ],
            "ans": "B",
            "clue": "It is what you regularly eat each day."
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "pain",
            "type": "Synonym",
            "context": "People care about animals and do not want them in <u>pain</u>.",
            "prompt": "What is another word for <u>pain</u>?",
            "choices": [
              "hurt",
              "energy",
              "joy",
              "rest"
            ],
            "ans": "A",
            "clue": "It is the uncomfortable feeling when something hurts."
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "vegetarian",
            "type": "Inference",
            "context": "As a <u>vegetarian</u>, Mia ordered a salad and bean soup instead of chicken.",
            "prompt": "What does a <u>vegetarian</u> NOT eat?",
            "choices": [
              "Rice and bread",
              "Apples and nuts",
              "Meat from animals",
              "Carrots and peas"
            ],
            "ans": "C",
            "clue": "They choose plant foods over animal meat."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "healthy",
            "type": "Opposite",
            "context": "Fresh fruit and beans help you stay <u>healthy</u> and strong.",
            "prompt": "Which word means the OPPOSITE of <u>healthy</u>?",
            "choices": [
              "well",
              "fresh",
              "strong",
              "sick"
            ],
            "ans": "D",
            "clue": "Healthy means feeling strong and well—find the opposite."
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "energy",
            "type": "Blank",
            "context": "Grains and nuts give your body the _____ it needs to play all afternoon.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "pain",
              "energy",
              "dairy",
              "meat"
            ],
            "ans": "B",
            "clue": "Food acts like fuel to give you power."
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "feeling",
            "type": "Synonym",
            "context": "Some people believe animals have <u>feelings</u> just like we do.",
            "prompt": "What is another word for a <u>feeling</u>?",
            "choices": [
              "an emotion",
              "a kitchen",
              "a vegetable",
              "a sandwich"
            ],
            "ans": "A",
            "clue": "Happy, sad, and scared are examples."
          }
        ],
        "logVol": "BR100NF-L2 U05"
      },
      {
        "num": 6,
        "id": "u06",
        "title": "Let's Make Black Bean Burgers!",
        "theme": "peach",
        "intro": "Follow a yummy recipe to cook veggie burgers step by step!",
        "words": [
          {
            "num": 1,
            "word": "imagine",
            "pos": "v.",
            "meaning": "to make a picture of something in your mind",
            "example": "Can you imagine biting into a burger made from black beans?",
            "hint": "Syn: picture"
          },
          {
            "num": 2,
            "word": "mash",
            "pos": "v.",
            "meaning": "to crush soft food until it is smooth",
            "example": "Use a fork to mash the soft black beans in a bowl.",
            "hint": "Also: squish / crush"
          },
          {
            "num": 3,
            "word": "chop",
            "pos": "v.",
            "meaning": "to cut food into small pieces with a knife",
            "example": "Ask an adult to chop the onion and garlic safely.",
            "hint": "Syn: cut up"
          },
          {
            "num": 4,
            "word": "stir",
            "pos": "v.",
            "meaning": "to move a spoon around to mix things together",
            "example": "Stir the mashed beans, spices, and breadcrumbs well.",
            "hint": "Syn: mix"
          },
          {
            "num": 5,
            "word": "breadcrumb",
            "pos": "n.",
            "meaning": "tiny dry pieces of crushed bread",
            "example": "Add a spoonful of breadcrumbs so the bean mix holds together.",
            "hint": "Also: dry bread bits"
          },
          {
            "num": 6,
            "word": "patty",
            "pos": "n.",
            "meaning": "a flat, round cake of food cooked for a burger",
            "example": "Shape the bean mix with your hands into a round patty.",
            "hint": "Also: burger round"
          },
          {
            "num": 7,
            "word": "lettuce",
            "pos": "n.",
            "meaning": "crisp green leaves eaten in salads and burgers",
            "example": "Put a crunchy leaf of green lettuce on top of your burger.",
            "hint": "Also: salad leaf"
          },
          {
            "num": 8,
            "word": "bun",
            "pos": "n.",
            "meaning": "a small, soft, round bread roll",
            "example": "Place the warm bean patty right inside a toasted bun.",
            "hint": "Also: burger bread"
          },
          {
            "num": 9,
            "word": "recipe",
            "pos": "n.",
            "meaning": "a list of foods and steps for making a dish",
            "example": "Read the recipe first so you know every step to follow.",
            "hint": "Also: cooking guide"
          },
          {
            "num": 10,
            "word": "onion",
            "pos": "n.",
            "meaning": "a round root vegetable with layers and a strong smell",
            "example": "Chopped onion adds a yummy savory flavor to the patty.",
            "hint": "Also: layered veggie"
          },
          {
            "num": 11,
            "word": "tomato",
            "pos": "n.",
            "meaning": "a soft, juicy red fruit used in salads and burgers",
            "example": "Add a bright red slice of tomato on top of the lettuce.",
            "hint": "Also: juicy red slice"
          },
          {
            "num": 12,
            "word": "garlic",
            "pos": "n.",
            "meaning": "a small white plant bulb with a strong, tasty smell",
            "example": "A tiny bit of chopped garlic makes the bean burger smell great.",
            "hint": "Also: savory bulb"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "imagine",
            "type": "Paraphrase",
            "context": "<u>Imagine</u> a burger made with beans instead of beef!",
            "prompt": "When you <u>imagine</u> something, you ---.",
            "choices": [
              "picture it in your mind",
              "slice it with a sharp knife",
              "throw it in the trash",
              "hide it inside the fridge"
            ],
            "ans": "A",
            "clue": "Use your mind to picture an idea."
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "mash",
            "type": "Inference",
            "context": "Use the back of a fork to <u>mash</u> the cooked beans into a soft paste.",
            "prompt": "What happens when you <u>mash</u> beans?",
            "choices": [
              "You count them one by one.",
              "You wash them with cold water.",
              "You crush and squish them flat.",
              "You freeze them into ice cubes."
            ],
            "ans": "C",
            "clue": "Like making mashed potatoes with a fork!"
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "chop",
            "type": "Blank",
            "context": "Carefully _____ the fresh onion into tiny pieces before mixing.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "stir",
              "imagine",
              "bun",
              "chop"
            ],
            "ans": "D",
            "clue": "Use a knife on a cutting board to cut into small bits."
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "stir",
            "type": "Synonym",
            "context": "Use a big wooden spoon to <u>stir</u> all the burger bits together.",
            "prompt": "What is another word for <u>stir</u>?",
            "choices": [
              "slice",
              "mix",
              "bake",
              "chop"
            ],
            "ans": "B",
            "clue": "You swirl a spoon around a bowl to blend food."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "breadcrumb",
            "type": "Direct",
            "context": "We added <u>breadcrumbs</u> to help the soft bean burger stick together.",
            "prompt": "What is a <u>breadcrumb</u>?",
            "choices": [
              "A metal pan for cooking",
              "A tiny dry piece of crushed bread",
              "A round slice of red tomato",
              "A green leaf from a garden"
            ],
            "ans": "B",
            "clue": "Think of little crumbs left from dry bread."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "patty",
            "type": "Blank",
            "context": "Press the bean mix into a flat, round _____ and cook it in a pan.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "lettuce",
              "recipe",
              "patty",
              "garlic"
            ],
            "ans": "C",
            "clue": "The round middle part that goes inside a burger bun."
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "lettuce",
            "type": "Paraphrase",
            "context": "Add fresh green <u>lettuce</u> for a nice crunch in your burger.",
            "prompt": "What is <u>lettuce</u>?",
            "choices": [
              "A crisp green leaf vegetable",
              "A sharp kitchen knife",
              "A sweet round bread roll",
              "A spicy yellow sauce"
            ],
            "ans": "A",
            "clue": "Crunchy green leaves you often see in salads."
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "bun",
            "type": "Inference",
            "context": "Hold the top and bottom of the soft <u>bun</u> so the burger won't slip out.",
            "prompt": "What is a <u>bun</u>?",
            "choices": [
              "A hot frying pan on a stove",
              "A round bread roll for a burger",
              "A wooden spoon for stirring",
              "A red fruit sliced for soup"
            ],
            "ans": "B",
            "clue": "It is the soft round bread on the top and bottom of a burger."
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "recipe",
            "type": "Paraphrase",
            "context": "Follow this easy <u>recipe</u> to make black bean burgers at home.",
            "prompt": "What does a <u>recipe</u> give you?",
            "choices": [
              "A map of a grocery store",
              "A plate and fork for dinner",
              "A list of games to play outside",
              "Steps and ingredients to cook a dish"
            ],
            "ans": "D",
            "clue": "Cooks read it to know what to add and what to do next."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "onion",
            "type": "Inference",
            "context": "Chopping a sharp-smelling <u>onion</u> can sometimes make your eyes water!",
            "prompt": "Which food is an <u>onion</u>?",
            "choices": [
              "A soft white slice of bread",
              "A crunchy green leaf",
              "A sweet pink berry",
              "A round layered veggie with a strong smell"
            ],
            "ans": "D",
            "clue": "Peeling its papery skin shows white rings inside."
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "tomato",
            "type": "Blank",
            "context": "Top the veggie patty with green lettuce and a juicy red slice of _____.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "tomato",
              "recipe",
              "garlic",
              "breadcrumb"
            ],
            "ans": "A",
            "clue": "A soft, juicy red slice that goes great on burgers."
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "garlic",
            "type": "Paraphrase",
            "context": "Mix a little minced <u>garlic</u> into the beans for extra flavor.",
            "prompt": "What is <u>garlic</u> used for in cooking?",
            "choices": [
              "To make bread taste like candy",
              "To wash dishes after dinner",
              "To add a strong, savory flavor to food",
              "To chill soup with ice"
            ],
            "ans": "C",
            "clue": "Small white cloves that give food a strong, tasty smell."
          }
        ],
        "logVol": "BR100NF-L2 U06"
      },
      {
        "num": 7,
        "id": "u07",
        "title": "Animals with Jobs",
        "theme": "sky",
        "intro": "Meet smart animals that help people stay safe every day!",
        "words": [
          {
            "num": 1,
            "word": "fear",
            "pos": "n.",
            "meaning": "the scared feeling when something seems dangerous",
            "example": "A calm guide horse helps its owner walk without fear.",
            "hint": "Opp: bravery / Syn: fright"
          },
          {
            "num": 2,
            "word": "blind",
            "pos": "adj.",
            "meaning": "not able to see",
            "example": "Guide horses and dogs help blind people cross busy streets.",
            "hint": "Also: cannot see"
          },
          {
            "num": 3,
            "word": "eyesight",
            "pos": "n.",
            "meaning": "the ability to see clearly",
            "example": "Horses have great eyesight and can spot things on both sides.",
            "hint": "Also: vision"
          },
          {
            "num": 4,
            "word": "danger",
            "pos": "n.",
            "meaning": "a chance of getting hurt or harmed",
            "example": "Helper dolphins warn sailors when danger hides under the sea.",
            "hint": "Opp: safety"
          },
          {
            "num": 5,
            "word": "guard",
            "pos": "n.",
            "meaning": "someone who watches over and keeps a place safe",
            "example": "A brave helper monkey or watch dog can act like a guard.",
            "hint": "Also: protector"
          },
          {
            "num": 6,
            "word": "navy",
            "pos": "n.",
            "meaning": "the part of a country's team that works on ships at sea",
            "example": "The navy trains smart dolphins to search deep ocean water.",
            "hint": "Also: sea team"
          },
          {
            "num": 7,
            "word": "enemy",
            "pos": "n.",
            "meaning": "someone who tries to fight or harm you",
            "example": "Trained dolphins can spot an enemy swimmer hiding near a ship.",
            "hint": "Opp: friend"
          },
          {
            "num": 8,
            "word": "bomb",
            "pos": "n.",
            "meaning": "a dangerous object that can blow up",
            "example": "Smart dolphins can find a hidden bomb underwater so sailors stay safe.",
            "hint": "Also: explosive"
          },
          {
            "num": 9,
            "word": "monkey",
            "pos": "n.",
            "meaning": "a smart animal with a long tail that uses its hands well",
            "example": "A helper monkey can turn on lights and open bottles for people.",
            "hint": "Also: clever helper"
          },
          {
            "num": 10,
            "word": "horse",
            "pos": "n.",
            "meaning": "a large, gentle four-legged animal people can ride or train",
            "example": "A mini guide horse is gentle and lives a long life.",
            "hint": "Also: guide animal"
          },
          {
            "num": 11,
            "word": "dolphin",
            "pos": "n.",
            "meaning": "a smart, friendly sea animal that swims fast",
            "example": "A trained dolphin uses sound clicks to find lost things in the sea.",
            "hint": "Also: sea mammal"
          },
          {
            "num": 12,
            "word": "underwater",
            "pos": "adj.",
            "meaning": "found or happening below the top of the water",
            "example": "Dolphins search for hidden underwater objects near ships.",
            "hint": "Also: below water"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "fear",
            "type": "Opposite",
            "context": "With a helpful animal nearby, people can walk with bravery instead of <u>fear</u>.",
            "prompt": "Which word means the OPPOSITE of <u>fear</u>?",
            "choices": [
              "danger",
              "darkness",
              "noise",
              "bravery"
            ],
            "ans": "D",
            "clue": "Fear means feeling scared; what is the opposite?"
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "blind",
            "type": "Inference",
            "context": "A trained horse can lead a <u>blind</u> person safely around holes in the sidewalk.",
            "prompt": "If a person is <u>blind</u>, they ---.",
            "choices": [
              "cannot run very fast",
              "cannot see with their eyes",
              "cannot swim underwater",
              "cannot hear loud music"
            ],
            "ans": "B",
            "clue": "Guide animals act as their eyes."
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "eyesight",
            "type": "Paraphrase",
            "context": "A guide horse uses its strong <u>eyesight</u> to spot obstacles.",
            "prompt": "What is <u>eyesight</u>?",
            "choices": [
              "How loud a dolphin can click",
              "How fast an animal can swim",
              "How heavy a backpack is",
              "How well someone can see"
            ],
            "ans": "D",
            "clue": "Look at the two smaller words inside it: eye + sight!"
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "danger",
            "type": "Opposite",
            "context": "Trained animals warn people before <u>danger</u> comes near.",
            "prompt": "Which word means the OPPOSITE of <u>danger</u>?",
            "choices": [
              "safety",
              "enemy",
              "fear",
              "trouble"
            ],
            "ans": "A",
            "clue": "Danger means risk of harm; what means being safe?"
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "guard",
            "type": "Paraphrase",
            "context": "Dolphins work like a sea <u>guard</u> around navy ships.",
            "prompt": "What does a <u>guard</u> do?",
            "choices": [
              "Sleeps during the whole shift",
              "Watches over and protects a place",
              "Paints numbers on a boat",
              "Cooks lunch for the sailors"
            ],
            "ans": "B",
            "clue": "Their job is to watch and keep people safe."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "navy",
            "type": "Direct",
            "context": "Sailors in the <u>navy</u> work together with trained sea animals.",
            "prompt": "What is the <u>navy</u>?",
            "choices": [
              "A farm where horses eat hay",
              "A school club that plays soccer",
              "A team of people who protect a country at sea",
              "A jungle full of monkeys"
            ],
            "ans": "C",
            "clue": "They sail on big ships and protect the ocean."
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "enemy",
            "type": "Opposite",
            "context": "The dolphin alerted the sailors when an <u>enemy</u> diver came close.",
            "prompt": "Which word means the OPPOSITE of <u>enemy</u>?",
            "choices": [
              "guard",
              "danger",
              "shark",
              "friend"
            ],
            "ans": "D",
            "clue": "An enemy is on the opposing side—find the opposite!"
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "bomb",
            "type": "Inference",
            "context": "Sailors stay far back when a dolphin marks a dangerous <u>bomb</u> on the sea floor.",
            "prompt": "Why must sailors be careful near a <u>bomb</u>?",
            "choices": [
              "It can blow up and hurt people.",
              "It makes the water freeze.",
              "It swims away too quickly.",
              "It is a shiny toy for kids."
            ],
            "ans": "A",
            "clue": "Dolphins find these dangerous objects so ships stay safe."
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "monkey",
            "type": "Blank",
            "context": "A small, clever _____ can use its hands to turn pages for a person.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "navy",
              "monkey",
              "horse",
              "dolphin"
            ],
            "ans": "B",
            "clue": "Which helper animal has nimble fingers like hands?"
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "horse",
            "type": "Blank",
            "context": "A miniature _____ can wear tiny sneakers and guide a person indoors!",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "monkey",
              "bomb",
              "horse",
              "dolphin"
            ],
            "ans": "C",
            "clue": "A small version of a riding animal that wears little shoes."
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "dolphin",
            "type": "Paraphrase",
            "context": "A <u>dolphin</u> dives down deep to check the bottom of the ocean.",
            "prompt": "What is a <u>dolphin</u>?",
            "choices": [
              "A smart sea animal that swims in the ocean",
              "A wild cat with a golden mane",
              "A tall bird with bright tail feathers",
              "A dry toad that lives in the desert"
            ],
            "ans": "A",
            "clue": "This clever ocean mammal helps the navy."
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "underwater",
            "type": "Blank",
            "context": "Sailors cannot easily see _____ objects, so dolphins dive down to look.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "similar",
              "heavy",
              "underwater",
              "blind"
            ],
            "ans": "C",
            "clue": "Under + water = below the surface of the sea!"
          }
        ],
        "logVol": "BR100NF-L2 U07"
      },
      {
        "num": 8,
        "id": "u08",
        "title": "Interesting Jobs",
        "theme": "lavender",
        "intro": "Meet people with super cool jobs you might not expect!",
        "words": [
          {
            "num": 1,
            "word": "interesting",
            "pos": "adj.",
            "meaning": "fun to learn about; holding your attention",
            "example": "Testing ice cream or building toys sounds like an interesting job!",
            "hint": "Opp: boring"
          },
          {
            "num": 2,
            "word": "design",
            "pos": "v.",
            "meaning": "to plan and draw how something will look and work",
            "example": "A LEGO builder will design a giant spaceship before building it.",
            "hint": "Syn: plan"
          },
          {
            "num": 3,
            "word": "spaceship",
            "pos": "n.",
            "meaning": "a vehicle made to fly into outer space",
            "example": "The toy maker built a cool spaceship out of colorful bricks.",
            "hint": "Also: rocket craft"
          },
          {
            "num": 4,
            "word": "delicious",
            "pos": "adj.",
            "meaning": "tasting very, very good",
            "example": "An ice cream taster checks if a new flavor is delicious.",
            "hint": "Syn: yummy"
          },
          {
            "num": 5,
            "word": "ingredient",
            "pos": "n.",
            "meaning": "one of the foods mixed together to make a dish",
            "example": "Milk, cream, and fresh berries are each an ingredient in ice cream.",
            "hint": "Also: recipe item"
          },
          {
            "num": 6,
            "word": "display",
            "pos": "v.",
            "meaning": "to put something out where people can see it",
            "example": "Toy stores display giant brick models right in the front window.",
            "hint": "Syn: show"
          },
          {
            "num": 7,
            "word": "test",
            "pos": "v.",
            "meaning": "to try something out to see how well it works or tastes",
            "example": "Food experts test new ice cream flavors before stores sell them.",
            "hint": "Syn: try out"
          },
          {
            "num": 8,
            "word": "company",
            "pos": "n.",
            "meaning": "a business where people work to make or sell things",
            "example": "A toy company hires creative people to invent fun games.",
            "hint": "Also: business"
          },
          {
            "num": 9,
            "word": "nurse",
            "pos": "n.",
            "meaning": "a trained person who cares for sick or hurt people",
            "example": "A kind nurse helps doctors take care of patients.",
            "hint": "Also: hospital helper"
          },
          {
            "num": 10,
            "word": "police officer",
            "pos": "n.",
            "meaning": "a person whose job is to keep the town safe and enforce laws",
            "example": "A police officer helps keep roads and neighborhoods safe.",
            "hint": "Also: town protector"
          },
          {
            "num": 11,
            "word": "teach",
            "pos": "v.",
            "meaning": "to help someone learn new things",
            "example": "Master builders sometimes teach kids how to build better models.",
            "hint": "Also: show how"
          },
          {
            "num": 12,
            "word": "check",
            "pos": "v.",
            "meaning": "to look closely at something to be sure it is right",
            "example": "The taster will check the color, smell, and taste of every scoop.",
            "hint": "Syn: inspect"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "interesting",
            "type": "Opposite",
            "context": "Being a toy builder is an <u>interesting</u> job that makes kids curious.",
            "prompt": "Which word means the OPPOSITE of <u>interesting</u>?",
            "choices": [
              "boring",
              "exciting",
              "smart",
              "tasty"
            ],
            "ans": "A",
            "clue": "Interesting grabs your attention—what puts you to sleep?"
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "design",
            "type": "Paraphrase",
            "context": "First, the worker draws a sketch to <u>design</u> a new toy.",
            "prompt": "When you <u>design</u> something, you ---.",
            "choices": [
              "throw away the extra pieces",
              "eat it for lunch at work",
              "drive it to a hospital",
              "plan how it will look and work"
            ],
            "ans": "D",
            "clue": "You sketch and plan before you build."
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "spaceship",
            "type": "Direct",
            "context": "Kids cheered when they saw the giant brick <u>spaceship</u>.",
            "prompt": "What is a <u>spaceship</u>?",
            "choices": [
              "A long train on metal tracks",
              "A bicycle with two small wheels",
              "A vehicle built to travel in outer space",
              "A wooden boat on a quiet lake"
            ],
            "ans": "C",
            "clue": "Space + ship = a craft that flies beyond Earth!"
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "delicious",
            "type": "Synonym",
            "context": "The food taster smiled because the strawberry ice cream was <u>delicious</u>.",
            "prompt": "What is another word for <u>delicious</u>?",
            "choices": [
              "yummy",
              "salty",
              "broken",
              "boring"
            ],
            "ans": "A",
            "clue": "Food that tastes super good!"
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "ingredient",
            "type": "Blank",
            "context": "Before baking, check that you have every _____ like flour, eggs, and milk.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "company",
              "ingredient",
              "nurse",
              "spaceship"
            ],
            "ans": "B",
            "clue": "The separate foods that go into a recipe."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "display",
            "type": "Synonym",
            "context": "The museum will <u>display</u> the giant LEGO dragon in the lobby.",
            "prompt": "What is another word for <u>display</u>?",
            "choices": [
              "eat",
              "show",
              "hide",
              "drop"
            ],
            "ans": "B",
            "clue": "To place out in the open so everyone can look at it."
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "test",
            "type": "Inference",
            "context": "Workers <u>test</u> each new toy to make sure it will not break easily.",
            "prompt": "Why do workers <u>test</u> a new product?",
            "choices": [
              "To try it out and see if it is good and safe",
              "To lock it away forever",
              "To forget how it was made",
              "To give it a funny name"
            ],
            "ans": "A",
            "clue": "Trying something before customers buy it."
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "company",
            "type": "Paraphrase",
            "context": "Her uncle works at an ice cream <u>company</u>.",
            "prompt": "What is a <u>company</u>?",
            "choices": [
              "A quiet room for taking naps",
              "A small park behind a school",
              "A business that makes or sells goods",
              "A recipe book on a kitchen shelf"
            ],
            "ans": "C",
            "clue": "A workplace business with many workers."
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "nurse",
            "type": "Blank",
            "context": "At the clinic, a friendly _____ checked Sam's fever and gave him a bandage.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "company",
              "ingredient",
              "nurse",
              "spaceship"
            ],
            "ans": "C",
            "clue": "This medical helper cares for people who are sick or hurt."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "police officer",
            "type": "Paraphrase",
            "context": "Many kids know common jobs like a teacher or a <u>police officer</u>.",
            "prompt": "What is a <u>police officer</u>'s main job?",
            "choices": [
              "To swim with dolphins in the sea",
              "To design giant brick castles",
              "To taste new candy flavors",
              "To protect people and enforce laws"
            ],
            "ans": "D",
            "clue": "They patrol streets and help keep people safe."
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "teach",
            "type": "Blank",
            "context": "My favorite part of the job is getting to _____ kids how to build rockets.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "delicious",
              "display",
              "company",
              "teach"
            ],
            "ans": "D",
            "clue": "Helping others learn something new."
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "check",
            "type": "Inference",
            "context": "Before selling a new flavor, tasters <u>check</u> every batch carefully.",
            "prompt": "When you <u>check</u> something, you ---.",
            "choices": [
              "throw it out without looking",
              "look closely to make sure it is right",
              "hide it under the counter",
              "guess without trying it"
            ],
            "ans": "B",
            "clue": "Inspecting something to be sure there are no mistakes."
          }
        ],
        "logVol": "BR100NF-L2 U08"
      },
      {
        "num": 9,
        "id": "u09",
        "title": "Animal Skin",
        "theme": "mint",
        "intro": "Explore how wild animals use amazing skin to stay safe!",
        "words": [
          {
            "num": 1,
            "word": "skin",
            "pos": "n.",
            "meaning": "the outer covering of a person's or animal's body",
            "example": "Some animals have bumpy or spiky skin to protect themselves.",
            "hint": "Also: outer cover"
          },
          {
            "num": 2,
            "word": "stretchy",
            "pos": "adj.",
            "meaning": "able to pull longer or wider without breaking",
            "example": "A pelican has stretchy skin under its bill to hold fish.",
            "hint": "Opp: stiff"
          },
          {
            "num": 3,
            "word": "bill",
            "pos": "n.",
            "meaning": "the hard mouth part of a bird, like a beak",
            "example": "The pelican scooped up water and fish in its wide bill.",
            "hint": "Syn: beak"
          },
          {
            "num": 4,
            "word": "armor",
            "pos": "n.",
            "meaning": "a hard outer shell or cover that guards a body",
            "example": "An armadillo's tough skin works like hard armor.",
            "hint": "Also: tough shield"
          },
          {
            "num": 5,
            "word": "mood",
            "pos": "n.",
            "meaning": "the way someone or an animal feels right now",
            "example": "A chameleon's bright skin color can show its mood.",
            "hint": "Also: feeling state"
          },
          {
            "num": 6,
            "word": "spiky",
            "pos": "adj.",
            "meaning": "covered with sharp points sticking out",
            "example": "A pufferfish puffs up its spiky skin when scared.",
            "hint": "Opp: smooth"
          },
          {
            "num": 7,
            "word": "sharp",
            "pos": "adj.",
            "meaning": "having a thin point or edge that can cut or poke",
            "example": "Porcupines have sharp quills that keep big animals back.",
            "hint": "Opp: dull"
          },
          {
            "num": 8,
            "word": "attack",
            "pos": "v.",
            "meaning": "to try to hurt or catch another animal",
            "example": "A hungry hunter may try to attack a smaller animal.",
            "hint": "Opp: protect"
          },
          {
            "num": 9,
            "word": "predator",
            "pos": "n.",
            "meaning": "an animal that hunts and eats other animals",
            "example": "Thick armor skin helps an armadillo survive a hungry predator.",
            "hint": "Opp: prey"
          },
          {
            "num": 10,
            "word": "other",
            "pos": "pron.",
            "meaning": "a different person or animal from the first one",
            "example": "Some animals use armor, while others hide with colors.",
            "hint": "Also: different one"
          },
          {
            "num": 11,
            "word": "feel",
            "pos": "v.",
            "meaning": "to sense an emotion or touch something",
            "example": "When chameleons feel upset, their skin turns darker.",
            "hint": "Also: sense"
          },
          {
            "num": 12,
            "word": "knife",
            "pos": "n.",
            "meaning": "a sharp metal tool used for cutting",
            "example": "Some animal claws and scales feel as sharp as a knife!",
            "hint": "Also: cutting blade"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "skin",
            "type": "Paraphrase",
            "context": "A chameleon can change the color of its <u>skin</u>.",
            "prompt": "What is an animal's <u>skin</u>?",
            "choices": [
              "The hollow bone in its leg",
              "The loud sound it makes at night",
              "The sharp tooth inside its mouth",
              "The outer covering on its body"
            ],
            "ans": "D",
            "clue": "It covers the outside of an animal's body."
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "stretchy",
            "type": "Inference",
            "context": "The bird's throat pouch is <u>stretchy</u>, so it grows wide to hold lots of fish.",
            "prompt": "If skin is <u>stretchy</u>, it can ---.",
            "choices": [
              "freeze solid into thick ice",
              "glow brightly in the dark",
              "pull wider like a rubber band",
              "snap in half like dry chalk"
            ],
            "ans": "C",
            "clue": "Think of a rubber band or elastic waistband."
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "bill",
            "type": "Synonym",
            "context": "A pelican stores big fish in a pouch right under its <u>bill</u>.",
            "prompt": "What is another word for a bird's <u>bill</u>?",
            "choices": [
              "feather",
              "wing",
              "claw",
              "beak"
            ],
            "ans": "D",
            "clue": "A bird uses this hard mouth part to eat."
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "armor",
            "type": "Direct",
            "context": "An armadillo curls up inside its bony <u>armor</u>.",
            "prompt": "What is <u>armor</u>?",
            "choices": [
              "A soft blanket for a baby bird",
              "A hard outer cover that protects a body",
              "A quick trick used in a race",
              "A sweet snack hidden in grass"
            ],
            "ans": "B",
            "clue": "Knights wore metal shields like this to stay safe!"
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "mood",
            "type": "Paraphrase",
            "context": "When a lizard's <u>mood</u> changes, its skin color may shift too.",
            "prompt": "What is a <u>mood</u>?",
            "choices": [
              "The speed an animal runs",
              "The kind of food a lizard eats",
              "The place a bird builds a nest",
              "The way someone feels at that moment"
            ],
            "ans": "D",
            "clue": "Happy, angry, or calm are examples of this."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "spiky",
            "type": "Opposite",
            "context": "The scared fish turned into a round, <u>spiky</u> ball.",
            "prompt": "Which word means the OPPOSITE of <u>spiky</u>?",
            "choices": [
              "bumpy",
              "sharp",
              "smooth",
              "pointy"
            ],
            "ans": "C",
            "clue": "Spiky has sharp points sticking out—find the flat opposite!"
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "sharp",
            "type": "Blank",
            "context": "Hungry animals stay away from a pufferfish's _____ spines.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "other",
              "stretchy",
              "sharp",
              "mood"
            ],
            "ans": "C",
            "clue": "Pointy enough to poke or cut."
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "attack",
            "type": "Inference",
            "context": "When a big fish swims close to <u>attack</u>, the pufferfish swells up fast.",
            "prompt": "To <u>attack</u> means ---.",
            "choices": [
              "to swim peacefully together",
              "to try to hurt or strike",
              "to hide under a leaf",
              "to share a tasty meal"
            ],
            "ans": "B",
            "clue": "A hunter does this when chasing prey."
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "predator",
            "type": "Blank",
            "context": "A lion or shark that hunts other animals for food is a _____.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "predator",
              "bill",
              "armor",
              "knife"
            ],
            "ans": "A",
            "clue": "An animal hunter that chases prey."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "other",
            "type": "Blank",
            "context": "Some lizards turn bright red to warn _____ animals to stay back.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "other",
              "stretchy",
              "sharp",
              "spiky"
            ],
            "ans": "A",
            "clue": "Meaning different ones besides itself."
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "feel",
            "type": "Paraphrase",
            "context": "You can tell how some lizards <u>feel</u> by looking at their colors.",
            "prompt": "What does <u>feel</u> mean here?",
            "choices": [
              "To swallow a whole fish",
              "To sense an emotion inside",
              "To jump high into a tree",
              "To build a den of sticks"
            ],
            "ans": "B",
            "clue": "How an animal feels inside, like calm or scared."
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "knife",
            "type": "Paraphrase",
            "context": "A shark's tooth has edges as sharp as a <u>knife</u>.",
            "prompt": "Why does the story compare sharp animal parts to a <u>knife</u>?",
            "choices": [
              "Because a knife is very sharp and can cut",
              "Because a knife floats on ocean waves",
              "Because a knife is warm like soup",
              "Because a knife is soft like cotton"
            ],
            "ans": "A",
            "clue": "Think about what makes a kitchen blade dangerous."
          }
        ],
        "logVol": "BR100NF-L2 U09"
      },
      {
        "num": 10,
        "id": "u10",
        "title": "What Does Skin Do?",
        "theme": "peach",
        "intro": "Find out all the amazing jobs your skin does every day!",
        "words": [
          {
            "num": 1,
            "word": "cover",
            "pos": "v.",
            "meaning": "to spread over and protect the outside of something",
            "example": "Your skin stretches to cover your body from head to toe.",
            "hint": "Also: wrap over"
          },
          {
            "num": 2,
            "word": "muscle",
            "pos": "n.",
            "meaning": "the strong body part under your skin that helps you move",
            "example": "Skin protects each strong muscle in your arms and legs.",
            "hint": "Also: body mover"
          },
          {
            "num": 3,
            "word": "bone",
            "pos": "n.",
            "meaning": "a hard white part inside your body that forms your frame",
            "example": "Skin covers your hard bones so they stay safe inside.",
            "hint": "Also: skeleton part"
          },
          {
            "num": 4,
            "word": "organ",
            "pos": "n.",
            "meaning": "an important body part inside you, like your heart or lungs",
            "example": "Did you know your skin is actually the largest organ of your body?",
            "hint": "Also: body part"
          },
          {
            "num": 5,
            "word": "germ",
            "pos": "n.",
            "meaning": "a tiny living thing you cannot see that can make you sick",
            "example": "Healthy skin acts like a wall to keep bad germs out.",
            "hint": "Also: tiny bug"
          },
          {
            "num": 6,
            "word": "temperature",
            "pos": "n.",
            "meaning": "how hot or cold something is",
            "example": "Skin helps keep your body temperature just right.",
            "hint": "Also: heat level"
          },
          {
            "num": 7,
            "word": "sweat",
            "pos": "n.",
            "meaning": "salty water drops that come out of your skin to cool you",
            "example": "When you run hard, sweat cools your warm skin down.",
            "hint": "Also: cooling drops"
          },
          {
            "num": 8,
            "word": "sense",
            "pos": "n.",
            "meaning": "a way your body notices the world, like touch or sight",
            "example": "Your skin gives you the sense of touch so you feel hot and cold.",
            "hint": "Also: touch / sight"
          },
          {
            "num": 9,
            "word": "whole",
            "pos": "adj.",
            "meaning": "all of something; complete with no part missing",
            "example": "Skin wraps around your whole body from your head to your toes.",
            "hint": "Syn: entire / Opp: part"
          },
          {
            "num": 10,
            "word": "everything",
            "pos": "pron.",
            "meaning": "all things; every single part",
            "example": "Skin holds everything inside your body safely in place.",
            "hint": "Opp: nothing"
          },
          {
            "num": 11,
            "word": "hold",
            "pos": "v.",
            "meaning": "to keep something steady or in place",
            "example": "Your strong skin helps hold your bones and organs in place.",
            "hint": "Syn: keep in place"
          },
          {
            "num": 12,
            "word": "right",
            "pos": "adj.",
            "meaning": "just as it should be; suitable and correct",
            "example": "Sweating keeps your body at the right warmth.",
            "hint": "Syn: just good / proper"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "cover",
            "type": "Paraphrase",
            "context": "Skin helps <u>cover</u> all the soft parts inside your body.",
            "prompt": "To <u>cover</u> something means to ---.",
            "choices": [
              "break it into tiny pieces",
              "spread over the outside of it",
              "throw it high in the air",
              "wash it away with rain"
            ],
            "ans": "B",
            "clue": "Think of a blanket wrapping over a bed."
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "muscle",
            "type": "Blank",
            "context": "Your skin wraps safely around every bone and _____ inside you.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "germ",
              "sweat",
              "temperature",
              "muscle"
            ],
            "ans": "D",
            "clue": "The strong parts inside your arms and legs that help you lift and run."
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "bone",
            "type": "Paraphrase",
            "context": "Your skin shields every <u>bone</u> inside your arms and chest.",
            "prompt": "What is a <u>bone</u>?",
            "choices": [
              "A hard white part inside your body",
              "A drop of salty water on your face",
              "A tiny bug that makes you sick",
              "A warm jacket worn in snow"
            ],
            "ans": "A",
            "clue": "Hard parts inside that give your body its shape."
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "organ",
            "type": "Direct",
            "context": "Your heart, stomach, and skin are each an important <u>organ</u>.",
            "prompt": "What is an <u>organ</u>?",
            "choices": [
              "A loud musical horn in a parade",
              "A dry grain grown on a farm",
              "A cold wind blowing in winter",
              "A special body part with an important job"
            ],
            "ans": "D",
            "clue": "Hearts, lungs, and skin all do big jobs in your body."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "germ",
            "type": "Inference",
            "context": "Skin blocks dirty <u>germs</u> from getting inside a cut on your hand.",
            "prompt": "Why does your skin try to keep <u>germs</u> out?",
            "choices": [
              "Because germs are too heavy to carry",
              "Because germs shine like stars",
              "Because germs can make your body sick",
              "Because germs taste very sweet"
            ],
            "ans": "C",
            "clue": "Washing hands and healthy skin stop these tiny troublemakers."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "temperature",
            "type": "Paraphrase",
            "context": "When you play in the sun, your skin controls your body <u>temperature</u>.",
            "prompt": "What does <u>temperature</u> tell you?",
            "choices": [
              "How hot or cold something is",
              "How loud a whistle blows",
              "How fast a runner moves",
              "How tall a person is"
            ],
            "ans": "A",
            "clue": "Think of checking a thermometer!"
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "sweat",
            "type": "Blank",
            "context": "On a hot summer day, drops of _____ appear on your skin to cool you off.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "organ",
              "muscle",
              "bone",
              "sweat"
            ],
            "ans": "D",
            "clue": "Wet drops on your forehead when you get hot."
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "sense",
            "type": "Inference",
            "context": "Thanks to your skin's <u>sense</u> of touch, you pull back fast from a hot pan.",
            "prompt": "Which of these is a human <u>sense</u>?",
            "choices": [
              "Jacket",
              "Pencil",
              "Touch",
              "Helmet"
            ],
            "ans": "C",
            "clue": "Sight, hearing, smell, taste, and touch are the five of these."
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "whole",
            "type": "Synonym",
            "context": "Skin is like a cozy suit that protects your <u>whole</u> body.",
            "prompt": "What is another word for <u>whole</u>?",
            "choices": [
              "tiny",
              "empty",
              "entire",
              "broken"
            ],
            "ans": "C",
            "clue": "All of it—from top to bottom!"
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "everything",
            "type": "Opposite",
            "context": "Your skin keeps <u>everything</u> inside your body neatly together.",
            "prompt": "Which word means the OPPOSITE of <u>everything</u>?",
            "choices": [
              "nothing",
              "something",
              "whole",
              "all things"
            ],
            "ans": "A",
            "clue": "Everything means all of it; what means zero?"
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "hold",
            "type": "Blank",
            "context": "Skin acts like a strong bag to _____ all your inside parts safely together.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "sweat",
              "hold",
              "whole",
              "right"
            ],
            "ans": "B",
            "clue": "To keep things securely in place."
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "right",
            "type": "Paraphrase",
            "context": "Skin helps keep your body heat at the <u>right</u> level.",
            "prompt": "What does <u>right</u> mean in this sentence?",
            "choices": [
              "Too icy and freezing",
              "Just proper and comfortable",
              "Turning toward the east",
              "Broken into pieces"
            ],
            "ans": "B",
            "clue": "Not too hot and not too cold—just as it should be!"
          }
        ],
        "logVol": "BR100NF-L2 U10"
      },
      {
        "num": 11,
        "id": "u11",
        "title": "Electricity from the Sun!",
        "theme": "sky",
        "intro": "See how solar panels turn bright sunlight into clean power!",
        "words": [
          {
            "num": 1,
            "word": "electricity",
            "pos": "n.",
            "meaning": "the power that makes lights, TVs, and phones work",
            "example": "Solar panels turn bright sunlight into useful electricity.",
            "hint": "Also: electric power"
          },
          {
            "num": 2,
            "word": "collect",
            "pos": "v.",
            "meaning": "to gather things together in one place",
            "example": "Shiny solar panels collect sunlight all afternoon.",
            "hint": "Syn: gather"
          },
          {
            "num": 3,
            "word": "sunlight",
            "pos": "n.",
            "meaning": "the bright light that shines down from the sun",
            "example": "On clear days, solar panels soak up plenty of sunlight.",
            "hint": "Also: sun's rays"
          },
          {
            "num": 4,
            "word": "roof",
            "pos": "n.",
            "meaning": "the top cover on the outside of a house or building",
            "example": "Many eco-friendly houses have dark solar panels on the roof.",
            "hint": "Also: house top"
          },
          {
            "num": 5,
            "word": "calculator",
            "pos": "n.",
            "meaning": "a small machine that helps you do math problems",
            "example": "A tiny solar strip powers a classroom calculator.",
            "hint": "Also: math tool"
          },
          {
            "num": 6,
            "word": "charge",
            "pos": "v.",
            "meaning": "to put power back into a battery or device",
            "example": "You can use sunlight to charge a phone or power bank!",
            "hint": "Also: fill with power"
          },
          {
            "num": 7,
            "word": "battery",
            "pos": "n.",
            "meaning": "a small power pack that makes toys, watches, or phones run",
            "example": "A solar watch does not need you to buy a new battery.",
            "hint": "Also: power cell"
          },
          {
            "num": 8,
            "word": "run out",
            "pos": "phr.",
            "meaning": "to have none left; to become completely empty",
            "example": "The sun shines every day, so solar energy will not run out!",
            "hint": "Syn: be used up"
          },
          {
            "num": 9,
            "word": "solar",
            "pos": "adj.",
            "meaning": "coming from or powered by the sun",
            "example": "Our school put solar lights along the garden path.",
            "hint": "Also: sun-powered"
          },
          {
            "num": 10,
            "word": "watch",
            "pos": "n.",
            "meaning": "a small clock you wear around your wrist",
            "example": "My dad wears a solar watch that charges in the sunshine.",
            "hint": "Also: wrist clock"
          },
          {
            "num": 11,
            "word": "free",
            "pos": "adj.",
            "meaning": "costing no money at all",
            "example": "Best of all, sunlight from the sky is completely free!",
            "hint": "Opp: costly / paid"
          },
          {
            "num": 12,
            "word": "forever",
            "pos": "adv.",
            "meaning": "for all time; never ending",
            "example": "People love solar power because the sun seems to shine forever.",
            "hint": "Also: always / endless"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "electricity",
            "type": "Paraphrase",
            "context": "Homes use <u>electricity</u> to turn on lamps and fans.",
            "prompt": "What does <u>electricity</u> do in a house?",
            "choices": [
              "It grows green lettuce in dirt.",
              "It powers lights, fans, and machines.",
              "It paints stripes on a roof.",
              "It freezes water into snowballs."
            ],
            "ans": "B",
            "clue": "Flip a light switch—this power turns the bulb on!"
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "collect",
            "type": "Synonym",
            "context": "Big roof panels <u>collect</u> bright rays from the sun.",
            "prompt": "What is another word for <u>collect</u>?",
            "choices": [
              "hide",
              "drop",
              "waste",
              "gather"
            ],
            "ans": "D",
            "clue": "To bring and save things together."
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "sunlight",
            "type": "Blank",
            "context": "Solar panels on a roof soak up bright _____ to make clean power.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "calculator",
              "watch",
              "sunlight",
              "roof"
            ],
            "ans": "C",
            "clue": "Sun + light = bright rays from the sun!"
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "roof",
            "type": "Paraphrase",
            "context": "Workers placed shiny panels on the <u>roof</u> so the sun hits them all day.",
            "prompt": "Where is a building's <u>roof</u>?",
            "choices": [
              "At the very top of the building",
              "Inside a desk drawer",
              "Deep inside a dark basement",
              "Under the kitchen floor"
            ],
            "ans": "A",
            "clue": "It sits at the top of a house where sunshine hits."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "calculator",
            "type": "Direct",
            "context": "A small solar panel can even run a pocket <u>calculator</u>.",
            "prompt": "What is a <u>calculator</u>?",
            "choices": [
              "A vehicle that flies to space",
              "A soft blanket for cold nights",
              "A small machine that helps solve math problems",
              "A tall tower that holds rainwater"
            ],
            "ans": "C",
            "clue": "It has number buttons for adding and subtracting."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "charge",
            "type": "Inference",
            "context": "Plug in the solar pack to <u>charge</u> your tablet before it turns off.",
            "prompt": "When you <u>charge</u> a device, you ---.",
            "choices": [
              "drop it on the grass",
              "wash the screen with soap",
              "hide it inside a closet",
              "put electric power back into its battery"
            ],
            "ans": "D",
            "clue": "What you do when a phone battery gets low."
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "battery",
            "type": "Blank",
            "context": "When a toy's _____ is empty, the toy stops moving until you replace or charge it.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "forever",
              "sunlight",
              "battery",
              "roof"
            ],
            "ans": "C",
            "clue": "The little power pack inside a flashlight or remote."
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "run out",
            "type": "Inference",
            "context": "Unlike oil or coal, energy from the sun will not <u>run out</u> soon.",
            "prompt": "If something <u>runs out</u>, ---.",
            "choices": [
              "it jogs quickly around a park",
              "there is none of it left",
              "it grows twice as bright",
              "it turns into clean water"
            ],
            "ans": "B",
            "clue": "Think of a phone battery hitting 0%—nothing left!"
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "solar",
            "type": "Paraphrase",
            "context": "A <u>solar</u> car uses energy from the sun to roll forward.",
            "prompt": "What does <u>solar</u> mean?",
            "choices": [
              "Found deep under ice",
              "Used only at midnight",
              "Made of heavy wood",
              "Powered by the sun"
            ],
            "ans": "D",
            "clue": "It always connects to the sun!"
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "watch",
            "type": "Blank",
            "context": "Check your wrist _____ to see what time our science class starts.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "watch",
              "electricity",
              "roof",
              "calculator"
            ],
            "ans": "A",
            "clue": "A small timepiece strapped to your wrist."
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "free",
            "type": "Opposite",
            "context": "Sunlight is <u>free</u>, so no one has to pay for sunbeams.",
            "prompt": "Which word means the OPPOSITE of <u>free</u> here?",
            "choices": [
              "costly",
              "clean",
              "bright",
              "warm"
            ],
            "ans": "A",
            "clue": "Free costs $0; what means you have to pay a lot?"
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "forever",
            "type": "Synonym",
            "context": "Will the sun keep giving us light almost <u>forever</u>?",
            "prompt": "What is another way to say <u>forever</u>?",
            "choices": [
              "only on Tuesdays",
              "for all time",
              "for just one minute",
              "never at all"
            ],
            "ans": "B",
            "clue": "Something that lasts without ending."
          }
        ],
        "logVol": "BR100NF-L2 U11"
      },
      {
        "num": 12,
        "id": "u12",
        "title": "White and Polar Nights in Finland",
        "theme": "lavender",
        "intro": "Travel to Finland to see sunny midnights and dark winters!",
        "words": [
          {
            "num": 1,
            "word": "night",
            "pos": "n.",
            "meaning": "the dark time after the sun sets when most people sleep",
            "example": "In summer, Finland's white night stays bright like daytime!",
            "hint": "Opp: day"
          },
          {
            "num": 2,
            "word": "bright",
            "pos": "adj.",
            "meaning": "full of strong light; shining clearly",
            "example": "Even at midnight in July, the sky in Finland looks bright!",
            "hint": "Opp: dark"
          },
          {
            "num": 3,
            "word": "hike",
            "pos": "v.",
            "meaning": "to take a long walk outdoors in nature or hills",
            "example": "Because it stays sunny at night, families hike in the woods late!",
            "hint": "Also: nature walk"
          },
          {
            "num": 4,
            "word": "thick",
            "pos": "adj.",
            "meaning": "heavy and not thin; hard to see through",
            "example": "Families hang thick curtains so the midnight sun stays out.",
            "hint": "Opp: thin"
          },
          {
            "num": 5,
            "word": "block",
            "pos": "v.",
            "meaning": "to stop light or movement from getting through",
            "example": "Dark curtains block the bright sky so kids can fall asleep.",
            "hint": "Syn: stop / shut out"
          },
          {
            "num": 6,
            "word": "dark",
            "pos": "adj.",
            "meaning": "having little or no light",
            "example": "During Polar Nights in winter, the sky stays dark all day.",
            "hint": "Opp: bright"
          },
          {
            "num": 7,
            "word": "watch",
            "pos": "v.",
            "meaning": "to look at something carefully for a period of time",
            "example": "On cozy dark winter days, families stay inside and watch movies.",
            "hint": "Also: view"
          },
          {
            "num": 8,
            "word": "sauna",
            "pos": "n.",
            "meaning": "a warm wooden room filled with hot steam for relaxing",
            "example": "In icy winter, Finnish families warm up inside a cozy sauna.",
            "hint": "Also: steam room"
          },
          {
            "num": 9,
            "word": "winter",
            "pos": "n.",
            "meaning": "the coldest season of the year when snow often falls",
            "example": "Polar Nights happen during the freezing winter months.",
            "hint": "Opp: summer"
          },
          {
            "num": 10,
            "word": "difficult",
            "pos": "adj.",
            "meaning": "hard to do; not easy",
            "example": "Sleeping while the sun shines bright can feel difficult!",
            "hint": "Syn: hard / Opp: easy"
          },
          {
            "num": 11,
            "word": "curtain",
            "pos": "n.",
            "meaning": "a piece of cloth hung over a window",
            "example": "Pull the heavy curtain shut before you go to sleep.",
            "hint": "Also: window cloth"
          },
          {
            "num": 12,
            "word": "movie",
            "pos": "n.",
            "meaning": "a filmed story you watch on a screen",
            "example": "During dark afternoons, we popped corn and watched a movie.",
            "hint": "Syn: film"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "night",
            "type": "Opposite",
            "context": "During summer in northern Finland, the sky stays light all <u>night</u>.",
            "prompt": "Which word means the OPPOSITE of <u>night</u>?",
            "choices": [
              "winter",
              "movie",
              "day",
              "curtain"
            ],
            "ans": "C",
            "clue": "Night is bedtime; what is the bright half of the clock?"
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "bright",
            "type": "Opposite",
            "context": "In summer, the midnight sun makes the sky very <u>bright</u>.",
            "prompt": "Which word means the OPPOSITE of <u>bright</u>?",
            "choices": [
              "shiny",
              "warm",
              "thick",
              "dark"
            ],
            "ans": "D",
            "clue": "Full of light vs. having no light at all."
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "hike",
            "type": "Paraphrase",
            "context": "During White Nights, people in Finland even <u>hike</u> in the forest at 10 p.m.",
            "prompt": "When you <u>hike</u>, you ---.",
            "choices": [
              "take a long walk outdoors in nature",
              "cook dinner in a hot pan",
              "sleep for twelve straight hours",
              "sit still inside a dark closet"
            ],
            "ans": "A",
            "clue": "Put on walking shoes and explore trails outdoors!"
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "thick",
            "type": "Opposite",
            "context": "People close <u>thick</u> curtains to keep bright sunlight out of bedrooms.",
            "prompt": "Which word means the OPPOSITE of <u>thick</u>?",
            "choices": [
              "difficult",
              "thin",
              "dark",
              "heavy"
            ],
            "ans": "B",
            "clue": "Thick cloth blocks light; what cloth is very light and slim?"
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "block",
            "type": "Inference",
            "context": "Heavy window shades <u>block</u> the summer sun at bedtime.",
            "prompt": "When curtains <u>block</u> light, they ---.",
            "choices": [
              "paint stars on the ceiling",
              "stop the light from coming in",
              "make the sunshine twice as bright",
              "open the window to let wind in"
            ],
            "ans": "B",
            "clue": "Stopping something from passing through."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "dark",
            "type": "Blank",
            "context": "In winter, the sun barely rises in northern Finland, so noon still looks _____.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "difficult",
              "thick",
              "bright",
              "dark"
            ],
            "ans": "D",
            "clue": "No sunshine in the sky makes everything shadowy."
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "watch",
            "type": "Blank",
            "context": "When it is freezing outside, kids stay cozy indoors and _____ a funny film.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "watch",
              "block",
              "hike",
              "sauna"
            ],
            "ans": "A",
            "clue": "To look at a show or movie on a screen."
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "sauna",
            "type": "Direct",
            "context": "After playing in the snow, people in Finland relax in a hot <u>sauna</u>.",
            "prompt": "What is a <u>sauna</u>?",
            "choices": [
              "A thick snow coat with bright buttons",
              "A bright star in the night sky",
              "A long mountain trail for hiking",
              "A very warm room where people relax in heat"
            ],
            "ans": "D",
            "clue": "Finland is famous for these cozy hot wooden rooms!"
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "winter",
            "type": "Paraphrase",
            "context": "Days are super short and snowy in Finland's <u>winter</u>.",
            "prompt": "What is <u>winter</u>?",
            "choices": [
              "The coldest season of the year",
              "A morning walk after rain",
              "The hottest month at the beach",
              "A bright curtain on a window"
            ],
            "ans": "A",
            "clue": "The snowy, freezing season of the year."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "difficult",
            "type": "Synonym",
            "context": "It can be <u>difficult</u> to fall asleep when the sky is still sunny.",
            "prompt": "What is another word for <u>difficult</u>?",
            "choices": [
              "warm",
              "hard",
              "bright",
              "easy"
            ],
            "ans": "B",
            "clue": "Something that takes extra effort is not easy."
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "curtain",
            "type": "Blank",
            "context": "Pull the thick _____ across the window so the midnight sun stays outside.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "winter",
              "sauna",
              "curtain",
              "movie"
            ],
            "ans": "C",
            "clue": "Fabric hanging over a window."
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "movie",
            "type": "Paraphrase",
            "context": "On a snowy Polar Night, the family chose a fun <u>movie</u> to enjoy together.",
            "prompt": "What is a <u>movie</u>?",
            "choices": [
              "A bright sun in the summer sky",
              "A warm wooden room with steam",
              "A story shown with moving pictures on a screen",
              "A thick blanket for a bed"
            ],
            "ans": "C",
            "clue": "You watch it on a TV or theater screen."
          }
        ],
        "logVol": "BR100NF-L2 U12"
      },
      {
        "num": 13,
        "id": "u13",
        "title": "Start Your Morning Healthy",
        "theme": "mint",
        "intro": "Build simple morning habits to feel strong and ready!",
        "words": [
          {
            "num": 1,
            "word": "habit",
            "pos": "n.",
            "meaning": "something you do regularly, almost every day",
            "example": "Stretching right after waking up is a great morning habit.",
            "hint": "Also: daily routine"
          },
          {
            "num": 2,
            "word": "stiff",
            "pos": "adj.",
            "meaning": "tight and hard to bend or move easily",
            "example": "After sleeping all night, your arms and neck may feel stiff.",
            "hint": "Opp: loose / stretchy"
          },
          {
            "num": 3,
            "word": "stretch",
            "pos": "v.",
            "meaning": "to reach your arms or legs out wide to loosen your body",
            "example": "Stand up and stretch your arms high toward the ceiling!",
            "hint": "Also: reach out"
          },
          {
            "num": 4,
            "word": "exercise",
            "pos": "n.",
            "meaning": "active movement like jogging or jumping that keeps you fit",
            "example": "Five minutes of light exercise wakes up your brain and body.",
            "hint": "Also: workout"
          },
          {
            "num": 5,
            "word": "breakfast",
            "pos": "n.",
            "meaning": "the first meal you eat in the morning",
            "example": "Never skip breakfast—it gives your brain fuel for school!",
            "hint": "Also: morning meal"
          },
          {
            "num": 6,
            "word": "oatmeal",
            "pos": "n.",
            "meaning": "a warm, healthy breakfast food made from oats",
            "example": "A warm bowl of oatmeal with berries keeps you full.",
            "hint": "Also: warm oat bowl"
          },
          {
            "num": 7,
            "word": "salty",
            "pos": "adj.",
            "meaning": "tasting strongly of salt",
            "example": "Skip heavy, salty snacks first thing in the morning.",
            "hint": "Also: full of salt"
          },
          {
            "num": 8,
            "word": "sugary",
            "pos": "adj.",
            "meaning": "full of too much sweet sugar",
            "example": "Sugary snacks give quick energy, then make you feel tired.",
            "hint": "Also: overly sweet"
          },
          {
            "num": 9,
            "word": "morning",
            "pos": "n.",
            "meaning": "the early part of the day after the sun comes up",
            "example": "Drink a glass of water in the morning to feel fresh.",
            "hint": "Opp: night"
          },
          {
            "num": 10,
            "word": "better",
            "pos": "adj.",
            "meaning": "healthier, nicer, or improved compared to before",
            "example": "You will feel much better in class after stretching and eating well.",
            "hint": "Opp: worse"
          },
          {
            "num": 11,
            "word": "simple",
            "pos": "adj.",
            "meaning": "easy to understand or do; not hard",
            "example": "Waking up healthy takes just a few simple steps.",
            "hint": "Syn: easy / Opp: difficult"
          },
          {
            "num": 12,
            "word": "choice",
            "pos": "n.",
            "meaning": "picking one thing instead of another",
            "example": "Picking fresh fruit over candy is a smart choice.",
            "hint": "Also: pick / decision"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "habit",
            "type": "Paraphrase",
            "context": "Eating a healthy breakfast every day is a smart <u>habit</u>.",
            "prompt": "What is a <u>habit</u>?",
            "choices": [
              "Something you do regularly every day",
              "A loud alarm clock on a shelf",
              "A short nap on Sunday",
              "A sticky candy bar in a bag"
            ],
            "ans": "A",
            "clue": "A routine action you repeat again and again."
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "stiff",
            "type": "Inference",
            "context": "Right out of bed, your back may feel <u>stiff</u> until you move around.",
            "prompt": "When your body feels <u>stiff</u>, it feels ---.",
            "choices": [
              "super bouncy and fast",
              "hungry for sweet cake",
              "wet from taking a bath",
              "tight and hard to bend easily"
            ],
            "ans": "D",
            "clue": "Stretching helps loosen muscles that feel tight."
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "stretch",
            "type": "Blank",
            "context": "After you wake up, _____ your arms and legs to wake up your stiff muscles.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "stretch",
              "choice",
              "oatmeal",
              "salty"
            ],
            "ans": "A",
            "clue": "Reach tall to loosen tight muscles."
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "exercise",
            "type": "Paraphrase",
            "context": "Jumping jacks and stretching are easy morning <u>exercise</u>.",
            "prompt": "What is <u>exercise</u>?",
            "choices": [
              "Hiding under a warm blanket",
              "Watching cartoons for two hours",
              "Eating sugary donuts in bed",
              "Moving your body to stay strong and healthy"
            ],
            "ans": "D",
            "clue": "Active movement that builds strength and energy."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "breakfast",
            "type": "Blank",
            "context": "Eating a healthy _____ gives you energy for your morning classes.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "choice",
              "breakfast",
              "habit",
              "exercise"
            ],
            "ans": "B",
            "clue": "The very first meal after waking up."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "oatmeal",
            "type": "Direct",
            "context": "Try eating warm <u>oatmeal</u> instead of sweet frosted donuts.",
            "prompt": "What is <u>oatmeal</u>?",
            "choices": [
              "A crunchy bag of salty chips",
              "A fizzy drink full of sugar",
              "A warm, healthy food made from cooked oats",
              "A quick game played at recess"
            ],
            "ans": "C",
            "clue": "Look at the word 'oat' right at the start!"
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "salty",
            "type": "Paraphrase",
            "context": "Potato chips and bacon are often too <u>salty</u> for every morning.",
            "prompt": "If food is <u>salty</u>, it ---.",
            "choices": [
              "is made only of fresh apples",
              "is frozen like ice cubes",
              "has a lot of salt in it",
              "tastes like sweet honey"
            ],
            "ans": "C",
            "clue": "Salt + y = tasting of lots of salt!"
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "sugary",
            "type": "Inference",
            "context": "Eating a <u>sugary</u> donut makes you feel sleepy later in class.",
            "prompt": "What makes a food <u>sugary</u>?",
            "choices": [
              "It is hot and full of steam.",
              "It has a lot of sweet sugar in it.",
              "It tastes bitter like lemon peel.",
              "It is made from plain green leaves."
            ],
            "ans": "B",
            "clue": "Sugar + y = packed with lots of sugar!"
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "morning",
            "type": "Opposite",
            "context": "Starting your <u>morning</u> with fruit helps all day long.",
            "prompt": "Which word means the OPPOSITE time of day from <u>morning</u>?",
            "choices": [
              "breakfast",
              "sunrise",
              "night",
              "habit"
            ],
            "ans": "C",
            "clue": "Early start of the day vs. late bedtime."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "better",
            "type": "Opposite",
            "context": "Drinking water makes you feel <u>better</u> than drinking sweet soda.",
            "prompt": "Which word means the OPPOSITE of <u>better</u>?",
            "choices": [
              "strong",
              "simple",
              "healthy",
              "worse"
            ],
            "ans": "D",
            "clue": "Improved vs. feeling not as good."
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "simple",
            "type": "Synonym",
            "context": "Stretching for three minutes is a <u>simple</u> way to start the day.",
            "prompt": "What is another word for <u>simple</u>?",
            "choices": [
              "hard",
              "easy",
              "salty",
              "stiff"
            ],
            "ans": "B",
            "clue": "Not tricky or complicated at all!"
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "choice",
            "type": "Blank",
            "context": "Choosing oatmeal instead of sugary cereal is a healthy _____.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "choice",
              "stiff",
              "morning",
              "stretch"
            ],
            "ans": "A",
            "clue": "Deciding between two options."
          }
        ],
        "logVol": "BR100NF-L2 U13"
      },
      {
        "num": 14,
        "id": "u14",
        "title": "Have a Good Sleep",
        "theme": "peach",
        "intro": "Discover smart bedtime tips that help you sleep deeply!",
        "words": [
          {
            "num": 1,
            "word": "focus",
            "pos": "v.",
            "meaning": "to pay close attention to one thing without getting distracted",
            "example": "A full night's sleep helps you focus during math class.",
            "hint": "Also: concentrate"
          },
          {
            "num": 2,
            "word": "confident",
            "pos": "adj.",
            "meaning": "feeling sure of yourself and ready to try",
            "example": "Well-rested kids feel bright and confident at school.",
            "hint": "Opp: unsure / shy"
          },
          {
            "num": 3,
            "word": "active",
            "pos": "adj.",
            "meaning": "moving around a lot; full of lively energy",
            "example": "Being active and playing outdoors during the day helps you sleep at night.",
            "hint": "Opp: lazy / still"
          },
          {
            "num": 4,
            "word": "bath",
            "pos": "n.",
            "meaning": "washing and relaxing your body in a tub of warm water",
            "example": "Taking a warm bath before bed helps your body calm down.",
            "hint": "Also: tub soak"
          },
          {
            "num": 5,
            "word": "quiet",
            "pos": "adj.",
            "meaning": "making little or no noise; peaceful and calm",
            "example": "Keep your bedroom dark and quiet at bedtime.",
            "hint": "Opp: noisy / loud"
          },
          {
            "num": 6,
            "word": "nap",
            "pos": "n.",
            "meaning": "a short sleep during the daytime",
            "example": "Taking a long nap late in the afternoon can keep you awake at night.",
            "hint": "Also: short daytime rest"
          },
          {
            "num": 7,
            "word": "soda",
            "pos": "n.",
            "meaning": "a sweet, fizzy drink with bubbles",
            "example": "Do not drink soda at night because sugar and caffeine wake you up.",
            "hint": "Also: fizzy drink"
          },
          {
            "num": 8,
            "word": "snack",
            "pos": "n.",
            "meaning": "a small amount of food eaten between meals",
            "example": "Skip a big sugary snack right before brushing your teeth.",
            "hint": "Also: small bite"
          },
          {
            "num": 9,
            "word": "study",
            "pos": "n.",
            "meaning": "time spent reading and learning schoolwork",
            "example": "Good sleep helps your brain remember your daily study.",
            "hint": "Also: learning work"
          },
          {
            "num": 10,
            "word": "dinner",
            "pos": "n.",
            "meaning": "the main meal eaten in the evening",
            "example": "Try to finish dinner a few hours before going to sleep.",
            "hint": "Also: evening meal"
          },
          {
            "num": 11,
            "word": "smartphone",
            "pos": "n.",
            "meaning": "a handheld phone with a bright screen for games and apps",
            "example": "Turn off your smartphone before bed so bright light won't wake you.",
            "hint": "Also: mobile screen"
          },
          {
            "num": 12,
            "word": "bedtime",
            "pos": "n.",
            "meaning": "the regular time at night when you go to sleep",
            "example": "Going to sleep at the same bedtime every night builds a great routine.",
            "hint": "Also: sleep hour"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "focus",
            "type": "Paraphrase",
            "context": "When you sleep well, it is easier to <u>focus</u> on reading.",
            "prompt": "When you <u>focus</u>, you ---.",
            "choices": [
              "pay close attention to what you are doing",
              "fall asleep on top of your book",
              "forget where your pencil went",
              "run around the room shouting"
            ],
            "ans": "A",
            "clue": "Keeping your mind steady on one task."
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "confident",
            "type": "Inference",
            "context": "After a great night's rest, Maya felt <u>confident</u> raising her hand in class.",
            "prompt": "If you feel <u>confident</u>, you feel ---.",
            "choices": [
              "sleepy and too tired to talk",
              "angry about eating dinner",
              "scared of taking a bath",
              "sure of yourself and ready"
            ],
            "ans": "D",
            "clue": "Believing in yourself and feeling ready!"
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "active",
            "type": "Opposite",
            "context": "Kids who stay <u>active</u> during the day often fall asleep faster.",
            "prompt": "Which word means the OPPOSITE of <u>active</u>?",
            "choices": [
              "healthy",
              "lazy",
              "energetic",
              "confident"
            ],
            "ans": "B",
            "clue": "Active means moving and busy; what means sitting still doing nothing?"
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "bath",
            "type": "Blank",
            "context": "A warm, relaxing _____ in the evening helps you feel ready for bed.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "study",
              "smartphone",
              "soda",
              "bath"
            ],
            "ans": "D",
            "clue": "Soaking in a warm tub of water."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "quiet",
            "type": "Opposite",
            "context": "A calm, <u>quiet</u> bedroom helps your brain drift off to sleep.",
            "prompt": "Which word means the OPPOSITE of <u>quiet</u>?",
            "choices": [
              "peaceful",
              "active",
              "noisy",
              "warm"
            ],
            "ans": "C",
            "clue": "Quiet has no loud sounds—pick the loud opposite!"
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "nap",
            "type": "Direct",
            "context": "Avoid taking a late <u>nap</u> right before dinner.",
            "prompt": "What is a <u>nap</u>?",
            "choices": [
              "A sweet cup of fizzy soda",
              "A short sleep during the day",
              "A bright game on a phone",
              "A quiet walk in the morning"
            ],
            "ans": "B",
            "clue": "A quick daytime snooze."
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "soda",
            "type": "Paraphrase",
            "context": "Water is much better before bed than sweet, bubbly <u>soda</u>.",
            "prompt": "What is <u>soda</u>?",
            "choices": [
              "A warm bowl of oatmeal",
              "A cozy pillow for sleeping",
              "A sweet, fizzy drink",
              "A quiet storybook"
            ],
            "ans": "C",
            "clue": "Cola and sprite are fizzy examples of this drink."
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "snack",
            "type": "Blank",
            "context": "Eating a heavy _____ right before sleeping can make your tummy feel too full.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "bath",
              "snack",
              "study",
              "bedtime"
            ],
            "ans": "B",
            "clue": "A small bit of food you eat between meals."
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "study",
            "type": "Paraphrase",
            "context": "Rested students do much better in their school <u>study</u>.",
            "prompt": "What does <u>study</u> mean here?",
            "choices": [
              "Learning and doing schoolwork",
              "Drinking cold water",
              "Taking a hot bubble bath",
              "Playing tag in the backyard"
            ],
            "ans": "A",
            "clue": "Reading, practicing, and learning for school."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "dinner",
            "type": "Inference",
            "context": "After eating <u>dinner</u> with her family, Zoe put on her pajamas.",
            "prompt": "When do people usually eat <u>dinner</u>?",
            "choices": [
              "Right after waking up at 7 a.m.",
              "While taking a morning nap",
              "In the middle of math class",
              "In the evening"
            ],
            "ans": "D",
            "clue": "The big evening meal after school and work."
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "smartphone",
            "type": "Blank",
            "context": "Put away the bright _____ at night so your eyes can rest.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "bath",
              "dinner",
              "smartphone",
              "nap"
            ],
            "ans": "C",
            "clue": "A pocket phone with a glowing screen."
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "bedtime",
            "type": "Paraphrase",
            "context": "Sam puts down his book when the clock shows <u>bedtime</u>.",
            "prompt": "What is <u>bedtime</u>?",
            "choices": [
              "The time at night when you go to sleep",
              "The moment you jump out of bed",
              "The time you eat lunch at school",
              "The time you play soccer outside"
            ],
            "ans": "A",
            "clue": "Bed + time = when it is time to get into bed!"
          }
        ],
        "logVol": "BR100NF-L2 U14"
      },
      {
        "num": 15,
        "id": "u15",
        "title": "An Ocean Food Chain",
        "theme": "sky",
        "intro": "Follow how energy moves from kelp to sharks in the sea!",
        "words": [
          {
            "num": 1,
            "word": "food chain",
            "pos": "n.",
            "meaning": "the order showing who eats whom in nature",
            "example": "Kelp, sea urchins, otters, and sharks form an ocean food chain.",
            "hint": "Also: nature link"
          },
          {
            "num": 2,
            "word": "ocean",
            "pos": "n.",
            "meaning": "a huge body of salty water covering much of Earth",
            "example": "Giant kelp forests grow under the waves of the cool ocean.",
            "hint": "Syn: sea"
          },
          {
            "num": 3,
            "word": "kelp",
            "pos": "n.",
            "meaning": "tall brown seaweed that grows like an underwater forest",
            "example": "Sea urchins munch on leafy kelp near the ocean floor.",
            "hint": "Also: giant seaweed"
          },
          {
            "num": 4,
            "word": "sea otter",
            "pos": "n.",
            "meaning": "a furry ocean animal that floats on its back and eats urchins",
            "example": "A clever sea otter uses a rock to crack open spiky shells.",
            "hint": "Also: furry sea mammal"
          },
          {
            "num": 5,
            "word": "spike",
            "pos": "n.",
            "meaning": "a sharp, stiff point like a needle on an animal",
            "example": "A sea urchin is covered in long spikes to guard its body.",
            "hint": "Syn: sharp spine"
          },
          {
            "num": 6,
            "word": "break off",
            "pos": "phr.",
            "meaning": "to snap a piece away from something",
            "example": "A smart sea otter will break off an urchin's sharp spikes before eating.",
            "hint": "Also: snap away"
          },
          {
            "num": 7,
            "word": "shark",
            "pos": "n.",
            "meaning": "a large, fast ocean fish with rows of sharp teeth",
            "example": "A hungry shark sits near the top of the ocean food chain.",
            "hint": "Also: top sea predator"
          },
          {
            "num": 8,
            "word": "teeth",
            "pos": "n.",
            "meaning": "the hard white parts in a mouth used for biting and chewing",
            "example": "A shark uses its razor-sharp teeth to catch ocean prey.",
            "hint": "Also: plural of tooth"
          },
          {
            "num": 9,
            "word": "food",
            "pos": "n.",
            "meaning": "anything living things eat or make to stay alive",
            "example": "Kelp makes its own food using warm sunlight and water.",
            "hint": "Also: meal / nourishment"
          },
          {
            "num": 10,
            "word": "move",
            "pos": "v.",
            "meaning": "to go from one place to another",
            "example": "Energy can move up the food chain from kelp all the way to sharks.",
            "hint": "Also: travel / pass"
          },
          {
            "num": 11,
            "word": "make",
            "pos": "v.",
            "meaning": "to create or produce something",
            "example": "Green plants like kelp can make their own food with sunlight.",
            "hint": "Syn: create"
          },
          {
            "num": 12,
            "word": "delicious",
            "pos": "adj.",
            "meaning": "very tasty and enjoyable to eat",
            "example": "To a hungry sea otter, a crunchy sea urchin is a delicious meal!",
            "hint": "Syn: tasty / Opp: awful"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "food chain",
            "type": "Direct",
            "context": "In an ocean <u>food chain</u>, energy passes from plants to big hunters.",
            "prompt": "What is a <u>food chain</u>?",
            "choices": [
              "The order showing which living things eat each other",
              "A recipe for cooking fish soup",
              "A picnic basket carried to the beach",
              "A metal chain hanging from a boat"
            ],
            "ans": "A",
            "clue": "Like links in a chain: plant → eater → bigger eater!"
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "ocean",
            "type": "Synonym",
            "context": "Many amazing creatures live together in the deep blue <u>ocean</u>.",
            "prompt": "What is another word for <u>ocean</u>?",
            "choices": [
              "forest",
              "mountain",
              "sea",
              "desert"
            ],
            "ans": "C",
            "clue": "A massive salty body of water."
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "kelp",
            "type": "Paraphrase",
            "context": "Tall <u>kelp</u> uses sunlight to make its own food under the water.",
            "prompt": "What is <u>kelp</u>?",
            "choices": [
              "A fast shark with sharp teeth",
              "A dry rock on a desert hill",
              "A furry animal that floats on its back",
              "A kind of tall seaweed in the ocean"
            ],
            "ans": "D",
            "clue": "Underwater seaweed plants that feed sea animals."
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "sea otter",
            "type": "Blank",
            "context": "Floating on its back, the furry _____ cracks open a sea urchin for lunch.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "spike",
              "kelp",
              "shark",
              "sea otter"
            ],
            "ans": "D",
            "clue": "A cute furry ocean animal that loves eating sea urchins."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "spike",
            "type": "Inference",
            "context": "Sea urchins have sharp <u>spikes</u>, so sea otters must break them off first.",
            "prompt": "What is a <u>spike</u>?",
            "choices": [
              "A soft green leaf of seaweed",
              "A sharp, stiff point sticking out",
              "A gentle wave on the water",
              "A round bubble rising up"
            ],
            "ans": "B",
            "clue": "Sharp pointy needles covering a sea urchin."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "break off",
            "type": "Paraphrase",
            "context": "Sea otters bite and <u>break off</u> the sharp tips of an urchin.",
            "prompt": "What does <u>break off</u> mean?",
            "choices": [
              "To glue two pieces together",
              "To swim far away fast",
              "To snap a piece away",
              "To hide behind tall kelp"
            ],
            "ans": "C",
            "clue": "Snapping a sharp part right off."
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "shark",
            "type": "Blank",
            "context": "At the top of this ocean food chain, a big _____ hunts sea otters.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "spike",
              "shark",
              "kelp",
              "food"
            ],
            "ans": "B",
            "clue": "A huge, fast sea predator with many sharp teeth."
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "teeth",
            "type": "Paraphrase",
            "context": "Sharks have rows of sharp <u>teeth</u> for biting their food.",
            "prompt": "What are <u>teeth</u> used for?",
            "choices": [
              "Floating on top of waves",
              "Hearing sounds underwater",
              "Biting and chewing food",
              "Making sunlight from plants"
            ],
            "ans": "C",
            "clue": "More than one tooth inside the mouth!"
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "food",
            "type": "Blank",
            "context": "Every animal in the ocean needs _____ to stay alive and grow.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "food",
              "delicious",
              "teeth",
              "move"
            ],
            "ans": "A",
            "clue": "What living things eat for energy."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "move",
            "type": "Inference",
            "context": "When a shark eats an otter, energy <u>moves</u> from the otter to the shark.",
            "prompt": "What does <u>move</u> mean in this sentence?",
            "choices": [
              "To stop still and never change",
              "To pass or travel from one to another",
              "To disappear completely",
              "To freeze into hard ice"
            ],
            "ans": "B",
            "clue": "Energy travels step by step up the chain."
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "make",
            "type": "Synonym",
            "context": "Unlike animals, kelp can <u>make</u> its own food using the sun.",
            "prompt": "What is another word for <u>make</u> here?",
            "choices": [
              "bite",
              "chase",
              "hide",
              "create"
            ],
            "ans": "D",
            "clue": "Producing food from sunshine and water."
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "delicious",
            "type": "Opposite",
            "context": "Sea otters think sea urchins are <u>delicious</u>, even with spikes!",
            "prompt": "Which word means the OPPOSITE of <u>delicious</u>?",
            "choices": [
              "awful",
              "fresh",
              "sweet",
              "yummy"
            ],
            "ans": "A",
            "clue": "Delicious tastes super good; what tastes terrible?"
          }
        ],
        "logVol": "BR100NF-L2 U15"
      },
      {
        "num": 16,
        "id": "u16",
        "title": "Plastics in the Ocean",
        "theme": "lavender",
        "intro": "Learn how plastic harms sea life and how we can help!",
        "words": [
          {
            "num": 1,
            "word": "bottle",
            "pos": "n.",
            "meaning": "a tall container with a narrow neck for holding drinks",
            "example": "Use a reusable cup instead of throwing away a plastic bottle.",
            "hint": "Also: drink container"
          },
          {
            "num": 2,
            "word": "mask",
            "pos": "n.",
            "meaning": "a cover worn over your nose and mouth",
            "example": "Dropped face masks can blow into rivers and reach the ocean.",
            "hint": "Also: face cover"
          },
          {
            "num": 3,
            "word": "garbage",
            "pos": "n.",
            "meaning": "unwanted trash and waste that people throw away",
            "example": "Rainwater can wash street garbage straight into the sea.",
            "hint": "Syn: trash"
          },
          {
            "num": 4,
            "word": "live",
            "pos": "v.",
            "meaning": "to stay alive and make a home somewhere",
            "example": "Fish, turtles, and whales all live in the ocean.",
            "hint": "Also: make a home"
          },
          {
            "num": 5,
            "word": "break down",
            "pos": "phr.",
            "meaning": "to slowly fall apart into tiny natural pieces",
            "example": "Paper rots fast, but plastic takes hundreds of years to break down!",
            "hint": "Also: rot apart"
          },
          {
            "num": 6,
            "word": "paper",
            "pos": "n.",
            "meaning": "thin flat sheets made from wood pulp",
            "example": "A paper bag breaks down much faster than a plastic bag.",
            "hint": "Also: thin sheet"
          },
          {
            "num": 7,
            "word": "trap",
            "pos": "v.",
            "meaning": "to catch and hold an animal so it cannot escape",
            "example": "Floating plastic rings and nets can trap swimming sea turtles.",
            "hint": "Also: catch / tangle"
          },
          {
            "num": 8,
            "word": "pick up",
            "pos": "phr.",
            "meaning": "to lift something off the ground to clean it away",
            "example": "Let's pick up litter at the beach so it never reaches the waves!",
            "hint": "Syn: collect / lift"
          },
          {
            "num": 9,
            "word": "plastic",
            "pos": "n.",
            "meaning": "a light, man-made material used for bottles, bags, and straws",
            "example": "Too much plastic ends up floating in our oceans every year.",
            "hint": "Also: synthetic material"
          },
          {
            "num": 10,
            "word": "straw",
            "pos": "n.",
            "meaning": "a thin tube used for sipping a drink",
            "example": "Try sipping straight from your cup without a plastic straw!",
            "hint": "Also: drink tube"
          },
          {
            "num": 11,
            "word": "become",
            "pos": "v.",
            "meaning": "to change or turn into something else",
            "example": "Over time, big plastic bottles break up and become tiny microplastics.",
            "hint": "Syn: turn into"
          },
          {
            "num": 12,
            "word": "flow",
            "pos": "v.",
            "meaning": "to move smoothly like water in a river or stream",
            "example": "Litter dropped near a river can flow all the way to the ocean.",
            "hint": "Also: stream along"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "bottle",
            "type": "Blank",
            "context": "Do not drop an empty water _____ on the beach where waves can grab it.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "flow",
              "become",
              "bottle",
              "live"
            ],
            "ans": "C",
            "clue": "A container that holds water or juice."
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "mask",
            "type": "Paraphrase",
            "context": "Always put a used <u>mask</u> in a trash bin so sea birds don't get tangled.",
            "prompt": "What is a <u>mask</u>?",
            "choices": [
              "A cover worn over your nose and mouth",
              "A tall seaweed growing underwater",
              "A paper bag used for apples",
              "A shiny shell found in the sand"
            ],
            "ans": "A",
            "clue": "You wear it over your face with ear loops."
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "garbage",
            "type": "Synonym",
            "context": "Sea turtles get hurt when people leave <u>garbage</u> on the sand.",
            "prompt": "What is another word for <u>garbage</u>?",
            "choices": [
              "paper",
              "treasure",
              "kelp",
              "trash"
            ],
            "ans": "D",
            "clue": "Waste and litter that belong in a bin."
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "live",
            "type": "Paraphrase",
            "context": "Clean water helps millions of sea animals <u>live</u> safely.",
            "prompt": "What does <u>live</u> mean here?",
            "choices": [
              "To throw waste on the ground",
              "To float like plastic trash",
              "To snap into tiny bits",
              "To stay alive and have a home"
            ],
            "ans": "D",
            "clue": "Animals need clean seas to stay alive."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "break down",
            "type": "Inference",
            "context": "Plastic bags do not <u>break down</u> quickly, so they stay in the sea for years.",
            "prompt": "When trash <u>breaks down</u>, it ---.",
            "choices": [
              "grows bigger like a giant tree",
              "slowly falls apart into tiny pieces",
              "turns into shiny gold coins",
              "flies high into outer space"
            ],
            "ans": "B",
            "clue": "Think of how leaves rot away, while plastic stays forever."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "paper",
            "type": "Blank",
            "context": "Choosing a _____ bag instead of plastic creates less lasting ocean waste.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "paper",
              "flow",
              "become",
              "trap"
            ],
            "ans": "A",
            "clue": "Thin sheets made from trees that rot much faster than plastic."
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "trap",
            "type": "Inference",
            "context": "Loose plastic strings in the ocean can <u>trap</u> a young seal's flippers.",
            "prompt": "If plastic <u>traps</u> a sea animal, the animal ---.",
            "choices": [
              "swims twice as fast as before",
              "gets caught and cannot get free",
              "builds a safe coral home",
              "finds a tasty new lunch"
            ],
            "ans": "B",
            "clue": "Getting stuck or tangled with no way out."
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "pick up",
            "type": "Blank",
            "context": "Volunteers walk along the shore to _____ bottles and wrappers.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "break down",
              "flow",
              "pick up",
              "become"
            ],
            "ans": "C",
            "clue": "Lifting trash off the ground to put it in a bin."
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "plastic",
            "type": "Direct",
            "context": "Bottles, forks, and straws are often made of <u>plastic</u>.",
            "prompt": "What is <u>plastic</u>?",
            "choices": [
              "A soft green plant growing on land",
              "A furry animal swimming in kelp",
              "A light man-made material that lasts a very long time",
              "A salty drop of ocean spray"
            ],
            "ans": "C",
            "clue": "Light, bendable man-made material that stays in nature for years."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "straw",
            "type": "Paraphrase",
            "context": "Skipping a single-use <u>straw</u> helps protect sea turtles.",
            "prompt": "What is a <u>straw</u>?",
            "choices": [
              "A hard shell on a crab's back",
              "A big net used on a ship",
              "A deep hole in the sand",
              "A thin tube used for drinking"
            ],
            "ans": "D",
            "clue": "A skinny tube you sip juice or water through."
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "become",
            "type": "Synonym",
            "context": "Floating trash can <u>become</u> a big danger for hungry fish.",
            "prompt": "What is another way to say <u>become</u>?",
            "choices": [
              "turn into",
              "run away",
              "wash off",
              "pick up"
            ],
            "ans": "A",
            "clue": "Changing from one thing into another."
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "flow",
            "type": "Paraphrase",
            "context": "Rainwater carries street trash as streams <u>flow</u> toward the sea.",
            "prompt": "When rivers <u>flow</u>, the water ---.",
            "choices": [
              "jumps up into the clouds",
              "moves smoothly onward",
              "freezes into solid rocks",
              "stops completely in one spot"
            ],
            "ans": "B",
            "clue": "Smooth, steady water movement downstream."
          }
        ],
        "logVol": "BR100NF-L2 U16"
      }
    ]
  },
  {
    "id": "br100-l2",
    "logPrefix": "BR100-L2",
    "title": "Bricks Reading 100 · Level 2",
    "shortTitle": "100 Reading L2",
    "level": "Level 2 · Fiction & Topics",
    "badgeColor": "sky",
    "units": [
      {
        "num": 1,
        "id": "u01",
        "title": "Up, Up, Stop!",
        "theme": "sky",
        "intro": "Climb aboard fun rides at the amusement park!",
        "words": [
          {
            "num": 1,
            "word": "amusement park",
            "pos": "n.",
            "meaning": "a big fun place with roller coasters, games, and rides",
            "example": "On Saturday, we rode the roller coaster at the amusement park!",
            "hint": "Also: theme park"
          },
          {
            "num": 2,
            "word": "slow",
            "pos": "adj.",
            "meaning": "moving at a low speed; not fast",
            "example": "At first, the ride climbs up the track at a slow speed.",
            "hint": "Opp: fast"
          },
          {
            "num": 3,
            "word": "ride",
            "pos": "v.",
            "meaning": "to sit on or in something that carries you along",
            "example": "My friend and I want to ride the tallest roller coaster!",
            "hint": "Also: go on a ride"
          },
          {
            "num": 4,
            "word": "go up",
            "pos": "phr.",
            "meaning": "to move higher toward the top",
            "example": "Click, click, click—the coaster cars go up the tall track!",
            "hint": "Opp: go down"
          },
          {
            "num": 5,
            "word": "exciting",
            "pos": "adj.",
            "meaning": "making you feel super happy, thrilled, and full of energy",
            "example": "Zooming down the big drop is the most exciting part!",
            "hint": "Opp: boring"
          },
          {
            "num": 6,
            "word": "high",
            "pos": "adj.",
            "meaning": "very tall or far above the ground",
            "example": "From the high top of the coaster, the people below looked tiny.",
            "hint": "Opp: low"
          },
          {
            "num": 7,
            "word": "haunted house",
            "pos": "n.",
            "meaning": "a spooky pretend house filled with fake ghosts and surprises",
            "example": "We walked slowly into the dark haunted house at the park.",
            "hint": "Also: spooky ride"
          },
          {
            "num": 8,
            "word": "inside",
            "pos": "adv.",
            "meaning": "in the inner part of a building or room",
            "example": "It was cool and dark inside the haunted house.",
            "hint": "Opp: outside"
          },
          {
            "num": 9,
            "word": "scream",
            "pos": "n.",
            "meaning": "a sudden, very loud cry of fear or excitement",
            "example": "A loud scream echoed when the coaster zoomed straight down!",
            "hint": "Also: loud shout"
          },
          {
            "num": 10,
            "word": "ghost",
            "pos": "n.",
            "meaning": "a spooky pretend white figure seen in scary stories",
            "example": "A glowing pretend ghost popped out behind a curtain!",
            "hint": "Also: spooky spirit"
          },
          {
            "num": 11,
            "word": "slide",
            "pos": "v.",
            "meaning": "to move smoothly down a slick surface",
            "example": "We laugh as we slide quickly down the giant park chute!",
            "hint": "Also: glide down"
          },
          {
            "num": 12,
            "word": "scary",
            "pos": "adj.",
            "meaning": "making you feel a little frightened or spooky",
            "example": "The dark room looked scary at first, then made us laugh!",
            "hint": "Syn: spooky"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "amusement park",
            "type": "Direct",
            "context": "Our class went on roller coasters at the <u>amusement park</u>.",
            "prompt": "What is an <u>amusement park</u>?",
            "choices": [
              "A quiet library with tall bookshelves",
              "A snowy mountain with ski trails",
              "A kitchen where people bake bread",
              "A big outdoor park with fun rides and games"
            ],
            "ans": "D",
            "clue": "Think of roller coasters, Ferris wheels, and cotton candy!"
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "slow",
            "type": "Opposite",
            "context": "The roller coaster starts with a <u>slow</u> climb up the hill.",
            "prompt": "Which word means the OPPOSITE of <u>slow</u>?",
            "choices": [
              "scary",
              "high",
              "fast",
              "exciting"
            ],
            "ans": "C",
            "clue": "Slow takes its time; what zooms quickly?"
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "ride",
            "type": "Blank",
            "context": "Let's buckle our seat belts and _____ the giant Ferris wheel!",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "ride",
              "ghost",
              "slow",
              "scream"
            ],
            "ans": "A",
            "clue": "Sitting inside a coaster car as it moves."
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "go up",
            "type": "Opposite",
            "context": "Hold on tight as the roller coaster starts to <u>go up</u>!",
            "prompt": "Which phrase means the OPPOSITE of <u>go up</u>?",
            "choices": [
              "go inside",
              "go down",
              "go around",
              "go fast"
            ],
            "ans": "B",
            "clue": "Climbing higher vs. dropping lower!"
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "exciting",
            "type": "Synonym",
            "context": "Riding the fast roller coaster was so <u>exciting</u>!",
            "prompt": "What is another word for <u>exciting</u>?",
            "choices": [
              "thrilling",
              "sleepy",
              "quiet",
              "boring"
            ],
            "ans": "A",
            "clue": "Makes your heart race with fun!"
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "high",
            "type": "Inference",
            "context": "At the very <u>high</u> peak of the track, everyone paused before the drop!",
            "prompt": "When you are <u>high</u> up on a ride, you are ---.",
            "choices": [
              "standing under a wooden bench",
              "walking slowly on the grass",
              "waiting at the ticket gate",
              "far above the ground"
            ],
            "ans": "D",
            "clue": "Far up in the sky!"
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "haunted house",
            "type": "Paraphrase",
            "context": "Fake cobwebs hung inside the park's <u>haunted house</u>.",
            "prompt": "What is a <u>haunted house</u> at a park?",
            "choices": [
              "A bright tent with cute puppies",
              "A spooky attraction with pretend ghosts",
              "A tall slide into a swimming pool",
              "A sunny snack shop selling lemonade"
            ],
            "ans": "B",
            "clue": "A spooky attraction meant to give you fun chills!"
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "inside",
            "type": "Opposite",
            "context": "Take a deep breath before stepping <u>inside</u> the spooky ride.",
            "prompt": "Which word means the OPPOSITE of <u>inside</u>?",
            "choices": [
              "high",
              "outside",
              "slow",
              "under"
            ],
            "ans": "B",
            "clue": "In the building vs. out in the open air."
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "scream",
            "type": "Blank",
            "context": "When a plastic spider dropped down, Mia let out a surprised _____!",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "ride",
              "ghost",
              "scream",
              "slide"
            ],
            "ans": "C",
            "clue": "A sudden loud 'Ahhh!' sound."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "ghost",
            "type": "Paraphrase",
            "context": "A silly glowing <u>ghost</u> waved at us in the dark hallway.",
            "prompt": "What is a <u>ghost</u> in a haunted house?",
            "choices": [
              "A fast red race car",
              "A shiny blue ticket stub",
              "A sweet stick of cotton candy",
              "A spooky white pretend figure"
            ],
            "ans": "D",
            "clue": "A spooky white sheet-like figure that says 'Boo!'"
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "slide",
            "type": "Paraphrase",
            "context": "Kids climb the steps and <u>slide</u> smoothly to the bottom.",
            "prompt": "When you <u>slide</u> down a hill, you ---.",
            "choices": [
              "dig a deep hole in sand",
              "stop completely in the mud",
              "glide smoothly downward",
              "build a tall brick wall"
            ],
            "ans": "C",
            "clue": "Think of going down a playground slide!"
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "scary",
            "type": "Blank",
            "context": "Some rides feel a bit _____, while others are gentle and calm.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "scary",
              "inside",
              "slow",
              "slide"
            ],
            "ans": "A",
            "clue": "Spooky or frightening."
          }
        ],
        "logVol": "BR100-L2 U01"
      },
      {
        "num": 2,
        "id": "u02",
        "title": "Eating Food",
        "theme": "peach",
        "intro": "Discover how people around the world enjoy meals!",
        "words": [
          {
            "num": 1,
            "word": "fork",
            "pos": "n.",
            "meaning": "a small metal tool with pointed tips for picking up food",
            "example": "Twirl the warm noodles neatly around your fork.",
            "hint": "Also: eating tool"
          },
          {
            "num": 2,
            "word": "India",
            "pos": "n.",
            "meaning": "a large, colorful country in South Asia",
            "example": "In India, many people eat spicy rice and curry with their right hand.",
            "hint": "Also: Asian country"
          },
          {
            "num": 3,
            "word": "knife",
            "pos": "n.",
            "meaning": "a flat tool with a cutting edge for slicing food",
            "example": "Use a butter knife to cut soft pancakes into bite-size pieces.",
            "hint": "Also: slicing tool"
          },
          {
            "num": 4,
            "word": "use",
            "pos": "v.",
            "meaning": "to pick up and work with a tool to do something",
            "example": "People in Korea use chopsticks and spoons at mealtime.",
            "hint": "Also: work with"
          },
          {
            "num": 5,
            "word": "chopstick",
            "pos": "n.",
            "meaning": "one of a pair of thin sticks used to pick up food",
            "example": "Hold each chopstick steady to lift a piece of kimchi or rice.",
            "hint": "Also: eating stick"
          },
          {
            "num": 6,
            "word": "spoon",
            "pos": "n.",
            "meaning": "a tool with a small round bowl on a handle for soup or rice",
            "example": "Scoop up the hot noodle soup with your shiny spoon.",
            "hint": "Also: soup scoop"
          },
          {
            "num": 7,
            "word": "taste",
            "pos": "v.",
            "meaning": "to have a flavor when you eat or drink it",
            "example": "Curry, pasta, and kimchi all taste wonderful in their own way!",
            "hint": "Also: have flavor"
          },
          {
            "num": 8,
            "word": "same",
            "pos": "adj.",
            "meaning": "matching; exactly alike",
            "example": "People eat in different ways, yet everyone has the same happy smile!",
            "hint": "Opp: different"
          },
          {
            "num": 9,
            "word": "yummy",
            "pos": "adj.",
            "meaning": "super tasty and delicious",
            "example": "Mmm! This warm curry and rice smells so yummy!",
            "hint": "Syn: delicious"
          },
          {
            "num": 10,
            "word": "way",
            "pos": "n.",
            "meaning": "a method or style of doing something",
            "example": "Eating with chopsticks is one clever way to pick up food.",
            "hint": "Syn: method"
          },
          {
            "num": 11,
            "word": "enjoy",
            "pos": "v.",
            "meaning": "to like doing or eating something very much",
            "example": "Families around the world gather to enjoy tasty food together.",
            "hint": "Syn: love / like"
          },
          {
            "num": 12,
            "word": "different",
            "pos": "adj.",
            "meaning": "not the same; having variety",
            "example": "People in different countries use forks, chopsticks, or hands.",
            "hint": "Opp: same"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "fork",
            "type": "Blank",
            "context": "In many countries, people scoop pasta and salad with a _____.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "same",
              "fork",
              "way",
              "India"
            ],
            "ans": "B",
            "clue": "An eating tool with prongs on the end."
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "India",
            "type": "Paraphrase",
            "context": "People in <u>India</u> often enjoy warm flatbread and tasty curry.",
            "prompt": "What is <u>India</u>?",
            "choices": [
              "A country in Asia",
              "A metal spoon for soup",
              "A sweet kind of apple",
              "A wooden pair of sticks"
            ],
            "ans": "A",
            "clue": "Notice the capital 'I'—it is the name of a country!"
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "knife",
            "type": "Paraphrase",
            "context": "At dinner, he used a fork and a <u>knife</u> to slice his steak.",
            "prompt": "What is a <u>knife</u> used for at the table?",
            "choices": [
              "Pouring milk into a glass",
              "Cutting food into smaller pieces",
              "Wiping crumbs off your chin",
              "Drinking hot chicken soup"
            ],
            "ans": "B",
            "clue": "You hold it to cut food cleanly."
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "use",
            "type": "Blank",
            "context": "You can _____ a spoon to sip every drop of warm soup.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "use",
              "taste",
              "same",
              "yummy"
            ],
            "ans": "A",
            "clue": "To hold and work with a tool."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "chopstick",
            "type": "Direct",
            "context": "In Korea, China, and Japan, many families eat with <u>chopsticks</u>.",
            "prompt": "What is a <u>chopstick</u>?",
            "choices": [
              "A wide metal bowl for mixing salad",
              "A sweet dessert served after lunch",
              "A round plate painted with flowers",
              "One of a pair of thin sticks used to pick up food"
            ],
            "ans": "D",
            "clue": "Two thin sticks held in one hand to pick up food."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "spoon",
            "type": "Inference",
            "context": "Soup slips right through a fork, so you need a <u>spoon</u> instead.",
            "prompt": "Why is a <u>spoon</u> best for eating soup?",
            "choices": [
              "It plays music while you eat.",
              "Its sharp edge slices thick bread.",
              "Its small curved bowl holds liquid food.",
              "It is made of dry pasta."
            ],
            "ans": "C",
            "clue": "A curved scoop holds liquids without spilling!"
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "taste",
            "type": "Paraphrase",
            "context": "Whether you use a fork or your hands, good meals still <u>taste</u> great!",
            "prompt": "What does <u>taste</u> mean here?",
            "choices": [
              "To wash a plate in a sink",
              "To cook rice inside a pot",
              "To have a flavor in your mouth",
              "To set a table with napkins"
            ],
            "ans": "C",
            "clue": "Sweet, salty, or spicy—how food feels on your tongue!"
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "same",
            "type": "Opposite",
            "context": "We eat different dishes, but we enjoy food in the <u>same</u> happy way.",
            "prompt": "Which word means the OPPOSITE of <u>same</u>?",
            "choices": [
              "tasty",
              "different",
              "yummy",
              "alike"
            ],
            "ans": "B",
            "clue": "Same means matching; what means not alike?"
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "yummy",
            "type": "Synonym",
            "context": "Everyone cheered because the homemade dumplings were <u>yummy</u>.",
            "prompt": "What is another word for <u>yummy</u>?",
            "choices": [
              "sharp",
              "salty",
              "empty",
              "delicious"
            ],
            "ans": "D",
            "clue": "A cheerful kid-friendly word for very tasty!"
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "way",
            "type": "Paraphrase",
            "context": "Each culture has its own special <u>way</u> of enjoying dinner.",
            "prompt": "What does <u>way</u> mean in this sentence?",
            "choices": [
              "A hungry guest at a party",
              "A metal fork on a cloth",
              "A method or style of doing something",
              "A tall glass of cold water"
            ],
            "ans": "C",
            "clue": "How people do something—their style or method."
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "enjoy",
            "type": "Blank",
            "context": "No matter which tool you hold, it is fun to _____ a good meal!",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "use",
              "knife",
              "different",
              "enjoy"
            ],
            "ans": "D",
            "clue": "To feel happy liking your meal."
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "different",
            "type": "Inference",
            "context": "A fork, a chopstick, and a spoon are three <u>different</u> eating tools.",
            "prompt": "If tools are <u>different</u>, they are ---.",
            "choices": [
              "not the same as each other",
              "broken into tiny pieces",
              "all hidden inside one drawer",
              "made only of soft paper"
            ],
            "ans": "A",
            "clue": "Each one has its own shape and job."
          }
        ],
        "logVol": "BR100-L2 U02"
      },
      {
        "num": 3,
        "id": "u03",
        "title": "Two of Tony?",
        "theme": "mint",
        "intro": "Watch Tony make silly faces at his reflection in the mirror!",
        "words": [
          {
            "num": 1,
            "word": "brush",
            "pos": "v.",
            "meaning": "to clean your teeth using a toothbrush",
            "example": "Tony likes to brush his teeth every morning and night.",
            "hint": "Also: scrub clean"
          },
          {
            "num": 2,
            "word": "teeth",
            "pos": "n.",
            "meaning": "the hard white parts in your mouth used for biting",
            "example": "Brushing well keeps all of Tony's teeth clean and bright.",
            "hint": "Also: plural of tooth"
          },
          {
            "num": 3,
            "word": "funny",
            "pos": "adj.",
            "meaning": "silly and making people laugh",
            "example": "Tony pulled a funny face and laughed at his twin in the glass!",
            "hint": "Syn: silly"
          },
          {
            "num": 4,
            "word": "mirror",
            "pos": "n.",
            "meaning": "a smooth glass surface that shows your reflection",
            "example": "When Tony looked in the mirror, another Tony looked right back!",
            "hint": "Also: looking glass"
          },
          {
            "num": 5,
            "word": "in front of",
            "pos": "phr.",
            "meaning": "facing something on its front side",
            "example": "Tony stood right in front of the bathroom sink.",
            "hint": "Opp: behind"
          },
          {
            "num": 6,
            "word": "everything",
            "pos": "pron.",
            "meaning": "every single thing; all of it",
            "example": "The boy in the mirror copied everything Tony did!",
            "hint": "Opp: nothing"
          },
          {
            "num": 7,
            "word": "wink",
            "pos": "v.",
            "meaning": "to quickly close and open just one eye",
            "example": "Tony tried to wink one eye, and the mirror boy winked right back!",
            "hint": "Also: blink one eye"
          },
          {
            "num": 8,
            "word": "put down",
            "pos": "phr.",
            "meaning": "to place something you are holding onto a surface",
            "example": "Tony decided to put down his toothbrush on the counter.",
            "hint": "Opp: pick up"
          },
          {
            "num": 9,
            "word": "tongue",
            "pos": "n.",
            "meaning": "the soft pink moving part inside your mouth",
            "example": "Tony made a silly face and poked out his pink tongue!",
            "hint": "Also: mouth part"
          },
          {
            "num": 10,
            "word": "toothbrush",
            "pos": "n.",
            "meaning": "a small brush with a handle used for cleaning teeth",
            "example": "Squeeze a pea-sized dab of paste onto your toothbrush.",
            "hint": "Also: teeth brush"
          },
          {
            "num": 11,
            "word": "stick out",
            "pos": "phr.",
            "meaning": "to push something forward so it pokes out",
            "example": "Don't stick out your tongue at polite guests—only at mirrors!",
            "hint": "Also: poke forward"
          },
          {
            "num": 12,
            "word": "shake",
            "pos": "v.",
            "meaning": "to move back and forth quickly",
            "example": "Tony began to shake his head and hands in silly surprise!",
            "hint": "Also: wiggle fast"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "brush",
            "type": "Blank",
            "context": "After breakfast, remember to _____ your teeth until they sparkle!",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "shake",
              "wink",
              "brush",
              "mirror"
            ],
            "ans": "C",
            "clue": "Cleaning your teeth with paste and water."
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "teeth",
            "type": "Paraphrase",
            "context": "Tony smiled wide to check his shiny white <u>teeth</u>.",
            "prompt": "Where are your <u>teeth</u>?",
            "choices": [
              "At the ends of your fingers",
              "Behind your bathroom mirror",
              "On top of your head",
              "Inside your mouth"
            ],
            "ans": "D",
            "clue": "You brush them every morning and night!"
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "funny",
            "type": "Synonym",
            "context": "The boy in the mirror copied every <u>funny</u> face Tony made.",
            "prompt": "What is another word for <u>funny</u>?",
            "choices": [
              "quiet",
              "silly",
              "heavy",
              "scary"
            ],
            "ans": "B",
            "clue": "Something amusing that makes you giggle!"
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "mirror",
            "type": "Direct",
            "context": "Tony waved his hand, and the boy inside the <u>mirror</u> waved back.",
            "prompt": "What is a <u>mirror</u>?",
            "choices": [
              "A shiny glass that shows a reflection of what is in front of it",
              "A small brush used with toothpaste",
              "A soft towel hung near a sink",
              "A loud bell that rings in the morning"
            ],
            "ans": "A",
            "clue": "You look into it in the bathroom to see yourself!"
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "in front of",
            "type": "Opposite",
            "context": "Tony stood <u>in front of</u> the big glass to see himself clearly.",
            "prompt": "Which word means the OPPOSITE of <u>in front of</u>?",
            "choices": [
              "inside",
              "behind",
              "above",
              "beside"
            ],
            "ans": "B",
            "clue": "Facing the front vs. hiding at the back!"
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "everything",
            "type": "Inference",
            "context": "When Tony jumped, blinked, and smiled, his mirror twin did <u>everything</u> too!",
            "prompt": "What does <u>everything</u> mean here?",
            "choices": [
              "Nothing at all",
              "Only one quiet blink",
              "Every single action Tony did",
              "Only brushing his hair"
            ],
            "ans": "C",
            "clue": "Not just one thing—all of them!"
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "wink",
            "type": "Paraphrase",
            "context": "Tony smiled and gave his mirror twin a playful <u>wink</u>.",
            "prompt": "When you <u>wink</u>, you ---.",
            "choices": [
              "shout a loud hello",
              "quickly shut and open one eye",
              "clap both hands above your head",
              "jump up and down twice"
            ],
            "ans": "B",
            "clue": "Closing just ONE eye playfully!"
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "put down",
            "type": "Opposite",
            "context": "Finish brushing, rinse well, and <u>put down</u> your brush.",
            "prompt": "Which phrase means the OPPOSITE of <u>put down</u>?",
            "choices": [
              "run out",
              "go down",
              "stick out",
              "pick up"
            ],
            "ans": "D",
            "clue": "Setting something down vs. lifting it up!"
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "tongue",
            "type": "Blank",
            "context": "Tony giggled as he stuck out his pink _____ at the boy in the glass.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "mirror",
              "toothbrush",
              "tongue",
              "teeth"
            ],
            "ans": "C",
            "clue": "The soft pink part inside your mouth you use to taste."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "toothbrush",
            "type": "Blank",
            "context": "Every night, Tony grabs his blue _____ before stepping up to the sink.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "toothbrush",
              "mirror",
              "tongue",
              "wink"
            ],
            "ans": "A",
            "clue": "Tooth + brush = the tool for cleaning teeth!"
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "stick out",
            "type": "Inference",
            "context": "Tony decided to <u>stick out</u> his tongue to see if the other boy would copy him.",
            "prompt": "When you <u>stick out</u> your tongue, you ---.",
            "choices": [
              "push it forward out of your mouth",
              "wash your face with cold soap",
              "close both eyes tightly",
              "hide behind the bathroom door"
            ],
            "ans": "A",
            "clue": "Poking it out forward!"
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "shake",
            "type": "Paraphrase",
            "context": "Tony tried to <u>shake</u> his head fast, and the mirror twin shook too!",
            "prompt": "When you <u>shake</u> your head, you ---.",
            "choices": [
              "wash it under a shower",
              "rest it softly on a pillow",
              "hold it perfectly frozen still",
              "move it quickly side to side"
            ],
            "ans": "D",
            "clue": "Wiggling or moving back and forth fast."
          }
        ],
        "logVol": "BR100-L2 U03"
      },
      {
        "num": 4,
        "id": "u04",
        "title": "Summer and Winter Sports",
        "theme": "lavender",
        "intro": "Compare athletes who swim in summer and ski in winter!",
        "words": [
          {
            "num": 1,
            "word": "train",
            "pos": "v.",
            "meaning": "to exercise and prepare hard for a sport",
            "example": "Olympic athletes train every single day to get stronger.",
            "hint": "Syn: practice"
          },
          {
            "num": 2,
            "word": "sports",
            "pos": "n.",
            "meaning": "active games and physical contests like swimming or skiing",
            "example": "Swimming and skiing are two exciting Olympic sports.",
            "hint": "Also: athletic games"
          },
          {
            "num": 3,
            "word": "swim",
            "pos": "v.",
            "meaning": "to move through water using your arms and legs",
            "example": "In summer, athletes swim fast laps across the blue pool.",
            "hint": "Also: move in water"
          },
          {
            "num": 4,
            "word": "want",
            "pos": "v.",
            "meaning": "to wish for or hope to do something",
            "example": "Every athlete works hard because they want to do their best.",
            "hint": "Syn: wish / hope"
          },
          {
            "num": 5,
            "word": "win",
            "pos": "v.",
            "meaning": "to come in first place in a race or game",
            "example": "Skiers race down the snowy slope hoping to win a gold medal.",
            "hint": "Opp: lose"
          },
          {
            "num": 6,
            "word": "swimming pool",
            "pos": "n.",
            "meaning": "a large man-made tank of water made for swimming",
            "example": "Summer athletes dive straight into the clear swimming pool.",
            "hint": "Also: swim tank"
          },
          {
            "num": 7,
            "word": "Olympics",
            "pos": "n.",
            "meaning": "a famous world sports event held every few years",
            "example": "Athletes from all over the world gather for the Summer and Winter Olympics.",
            "hint": "Also: world games"
          },
          {
            "num": 8,
            "word": "wear",
            "pos": "v.",
            "meaning": "to have clothes or gear on your body",
            "example": "Winter skiers wear thick jackets, gloves, and warm helmets.",
            "hint": "Also: put on clothes"
          },
          {
            "num": 9,
            "word": "ski",
            "pos": "v.",
            "meaning": "to glide down snow wearing two long narrow boards on your boots",
            "example": "In winter, brave athletes ski fast down icy white slopes.",
            "hint": "Also: snow glide"
          },
          {
            "num": 10,
            "word": "swimsuit",
            "pos": "n.",
            "meaning": "special light clothing worn for swimming",
            "example": "Pack your towel, goggles, and bright swimsuit for pool day.",
            "hint": "Also: bathing suit"
          },
          {
            "num": 11,
            "word": "mountain",
            "pos": "n.",
            "meaning": "a very high, steep hill of rock and earth",
            "example": "Winter athletes ride a lift to the snowy top of a mountain.",
            "hint": "Also: tall peak"
          },
          {
            "num": 12,
            "word": "practice",
            "pos": "v.",
            "meaning": "to repeat a skill often so you improve",
            "example": "Both summer and winter stars practice every week without giving up.",
            "hint": "Syn: train"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "train",
            "type": "Synonym",
            "context": "Swimmers and skiers <u>train</u> for hours to get ready for big races.",
            "prompt": "What is another word for <u>train</u> here?",
            "choices": [
              "sleep",
              "cheer",
              "practice",
              "travel"
            ],
            "ans": "C",
            "clue": "Working out again and again to prepare for a sport."
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "sports",
            "type": "Blank",
            "context": "Do you prefer warm summer _____ or snowy winter ones?",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "sports",
              "swimsuit",
              "mountain",
              "train"
            ],
            "ans": "A",
            "clue": "Active games and races athletes compete in."
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "swim",
            "type": "Paraphrase",
            "context": "Put on your goggles and <u>swim</u> across the cool lane.",
            "prompt": "What do you do when you <u>swim</u>?",
            "choices": [
              "Climb up a rocky hill",
              "Move through water with your arms and legs",
              "Bounce a basketball on grass",
              "Glide down snow on two long boards"
            ],
            "ans": "B",
            "clue": "Moving through a pool or ocean!"
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "want",
            "type": "Paraphrase",
            "context": "Both Mia and Leo <u>want</u> to join the big race next year.",
            "prompt": "If you <u>want</u> something, you ---.",
            "choices": [
              "throw it into a basket",
              "forget all about it quickly",
              "hide it under a coat",
              "wish for it or hope to have it"
            ],
            "ans": "D",
            "clue": "Hoping or wishing for something."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "win",
            "type": "Opposite",
            "context": "After months of hard work, she was thrilled to <u>win</u> the race!",
            "prompt": "Which word means the OPPOSITE of <u>win</u>?",
            "choices": [
              "practice",
              "lose",
              "swim",
              "train"
            ],
            "ans": "B",
            "clue": "Finishing first vs. not winning."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "swimming pool",
            "type": "Blank",
            "context": "Because it is hot outside, the team practices laps inside the _____.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "Olympics",
              "swimming pool",
              "swimsuit",
              "mountain"
            ],
            "ans": "B",
            "clue": "A big water basin built for swimming."
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "Olympics",
            "type": "Direct",
            "context": "Countries send their best swimmers and skiers to the <u>Olympics</u>.",
            "prompt": "What are the <u>Olympics</u>?",
            "choices": [
              "A summer camp by a forest lake",
              "A warm jacket worn on snowy hills",
              "A huge international sports event with athletes from many countries",
              "A small race in one school gym"
            ],
            "ans": "C",
            "clue": "World-famous Summer and Winter Games!"
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "wear",
            "type": "Inference",
            "context": "Swimmers <u>wear</u> light goggles and caps, while skiers bundle up in coats.",
            "prompt": "What does <u>wear</u> mean?",
            "choices": [
              "To have clothes or gear on your body",
              "To pack snow into a round ball",
              "To blow a loud whistle",
              "To jump into cold water"
            ],
            "ans": "A",
            "clue": "Putting clothing or gear on yourself."
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "ski",
            "type": "Paraphrase",
            "context": "Bundle up warm before you <u>ski</u> down the snowy hill.",
            "prompt": "When you <u>ski</u>, you ---.",
            "choices": [
              "splash in a sunny blue pool",
              "swing a bat at home plate",
              "kick a soccer ball into a net",
              "glide over snow on long boards"
            ],
            "ans": "D",
            "clue": "A snowy winter sport on mountain slopes!"
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "swimsuit",
            "type": "Blank",
            "context": "Before jumping into the swimming pool, put on your _____.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "sports",
              "mountain",
              "Olympics",
              "swimsuit"
            ],
            "ans": "D",
            "clue": "Swim + suit = what you wear in the water!"
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "mountain",
            "type": "Inference",
            "context": "Because snow covers the high slopes, skiers train on a tall <u>mountain</u>.",
            "prompt": "What is a <u>mountain</u>?",
            "choices": [
              "A tiny puddle in a backyard",
              "A flat swimming pool indoors",
              "A very high natural peak of land",
              "A pair of rubber goggles"
            ],
            "ans": "C",
            "clue": "Much taller than a regular hill, often snowy on top!"
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "practice",
            "type": "Blank",
            "context": "Even champion skiers must _____ their turns every single day.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "practice",
              "want",
              "mountain",
              "wear"
            ],
            "ans": "A",
            "clue": "Doing something over and over to get great at it."
          }
        ],
        "logVol": "BR100-L2 U04"
      },
      {
        "num": 5,
        "id": "u05",
        "title": "Team Art",
        "theme": "sky",
        "intro": "See how classmates use teamwork to build a fun art project!",
        "words": [
          {
            "num": 1,
            "word": "group",
            "pos": "n.",
            "meaning": "a few people working or staying together as one team",
            "example": "Our art teacher put four classmates into each group.",
            "hint": "Also: team / bunch"
          },
          {
            "num": 2,
            "word": "ask",
            "pos": "v.",
            "meaning": "to say a question because you want an answer or help",
            "example": "If you need scissors or tape, just ask your teammate politely.",
            "hint": "Opp: answer"
          },
          {
            "num": 3,
            "word": "draw",
            "pos": "v.",
            "meaning": "to make a picture using a pencil, pen, or marker",
            "example": "Maya used a pencil to draw a cheerful jungle scene.",
            "hint": "Also: sketch"
          },
          {
            "num": 4,
            "word": "fruit",
            "pos": "n.",
            "meaning": "sweet foods that grow on plants, like bananas or apples",
            "example": "Ben painted yellow bananas and red apples in a big bowl of fruit.",
            "hint": "Also: sweet plant food"
          },
          {
            "num": 5,
            "word": "color",
            "pos": "v.",
            "meaning": "to fill in a drawing with crayons, markers, or paint",
            "example": "Let's color the leaves bright green and the sky soft blue!",
            "hint": "Also: shade in"
          },
          {
            "num": 6,
            "word": "like",
            "pos": "v.",
            "meaning": "to think something is nice or fun",
            "example": "All the students like working on art projects with friends.",
            "hint": "Opp: dislike / hate"
          },
          {
            "num": 7,
            "word": "write",
            "pos": "v.",
            "meaning": "to put letters and words onto paper",
            "example": "Don't forget to write every teammate's name at the bottom!",
            "hint": "Also: print words"
          },
          {
            "num": 8,
            "word": "monkey",
            "pos": "n.",
            "meaning": "a playful animal with a long tail that loves climbing trees",
            "example": "Our team drew a silly monkey swinging past the fruit!",
            "hint": "Also: jungle animal"
          },
          {
            "num": 9,
            "word": "giggle",
            "pos": "v.",
            "meaning": "to laugh in a light, silly, happy way",
            "example": "The silly monkey face made all four teammates giggle!",
            "hint": "Syn: chuckle"
          },
          {
            "num": 10,
            "word": "name",
            "pos": "v.",
            "meaning": "to give a title or special name to someone or something",
            "example": "Let's name our happy cartoon monkey 'Bobo'!",
            "hint": "Also: title / call"
          },
          {
            "num": 11,
            "word": "glue",
            "pos": "v.",
            "meaning": "to stick two things together with sticky paste",
            "example": "Carefully glue the paper stars onto the corner of the poster.",
            "hint": "Syn: stick / paste"
          },
          {
            "num": 12,
            "word": "teamwork",
            "pos": "n.",
            "meaning": "working together kindly so everyone helps finish a job",
            "example": "With great teamwork, our class poster turned out amazing!",
            "hint": "Also: working as one"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "group",
            "type": "Paraphrase",
            "context": "Everyone in our <u>group</u> had a special job on the poster.",
            "prompt": "What is a <u>group</u>?",
            "choices": [
              "A single sheet of white paper",
              "A quiet nap after art class",
              "Several people working together",
              "One crayon left on the floor"
            ],
            "ans": "C",
            "clue": "A small team of people together."
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "ask",
            "type": "Opposite",
            "context": "When Tim wasn't sure what to draw, he raised his hand to <u>ask</u>.",
            "prompt": "Which word means the OPPOSITE of <u>ask</u>?",
            "choices": [
              "draw",
              "answer",
              "write",
              "giggle"
            ],
            "ans": "B",
            "clue": "Asking a question vs. giving the reply!"
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "draw",
            "type": "Blank",
            "context": "First, use your pencil to _____ a funny animal on the big paper.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "draw",
              "fruit",
              "glue",
              "giggle"
            ],
            "ans": "A",
            "clue": "Sketching lines to make a picture."
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "fruit",
            "type": "Paraphrase",
            "context": "The team added bright <u>fruit</u> like mangoes and bananas next to the monkey.",
            "prompt": "Which of these is a <u>fruit</u>?",
            "choices": [
              "A metal pair of scissors",
              "A ripe yellow banana",
              "A plastic bottle of glue",
              "A gray piece of chalk"
            ],
            "ans": "B",
            "clue": "Apples, oranges, and bananas belong here!"
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "color",
            "type": "Inference",
            "context": "After Maya drew the lines, Sam grabbed crayons to <u>color</u> the picture.",
            "prompt": "When you <u>color</u> a drawing, you ---.",
            "choices": [
              "fold it into a paper boat",
              "hide it inside your backpack",
              "erase every pencil line",
              "fill it in with bright shades"
            ],
            "ans": "D",
            "clue": "Using crayons or markers to add bright shades!"
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "like",
            "type": "Opposite",
            "context": "Most kids really <u>like</u> painting bright posters together.",
            "prompt": "Which word means the OPPOSITE of <u>like</u>?",
            "choices": [
              "draw",
              "color",
              "enjoy",
              "dislike"
            ],
            "ans": "D",
            "clue": "Liking something vs. not liking it at all!"
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "write",
            "type": "Blank",
            "context": "Use a dark marker to _____ a fun title at the top of our poster.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "write",
              "giggle",
              "fruit",
              "monkey"
            ],
            "ans": "A",
            "clue": "Forming letters and words on paper."
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "monkey",
            "type": "Paraphrase",
            "context": "The class laughed at the cartoon <u>monkey</u> reaching for a banana.",
            "prompt": "What is a <u>monkey</u>?",
            "choices": [
              "A round brush used for watercolors",
              "A sticky white paste in a bottle",
              "A playful climbing animal with a long tail",
              "A square sheet of green paper"
            ],
            "ans": "C",
            "clue": "A cheeky jungle animal famous for loving bananas!"
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "giggle",
            "type": "Synonym",
            "context": "When Sam drew purple spots on the banana, everyone began to <u>giggle</u>.",
            "prompt": "What is another word for <u>giggle</u>?",
            "choices": [
              "whisper",
              "cry",
              "yell",
              "chuckle"
            ],
            "ans": "D",
            "clue": "A cute, happy little laugh!"
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "name",
            "type": "Inference",
            "context": "The group decided to <u>name</u> their finished artwork 'Banana Party.'",
            "prompt": "What does <u>name</u> mean as a verb here?",
            "choices": [
              "To wash paint off your hands",
              "To give something a title or name",
              "To glue glitter along the edge",
              "To cut a square out of paper"
            ],
            "ans": "B",
            "clue": "Choosing what to call your creation!"
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "glue",
            "type": "Blank",
            "context": "Put a tiny drop of paste on the back to _____ the paper leaf onto the tree.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "glue",
              "ask",
              "teamwork",
              "giggle"
            ],
            "ans": "A",
            "clue": "Using sticky paste so paper stays attached."
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "teamwork",
            "type": "Direct",
            "context": "Sharing ideas, crayons, and jobs showed wonderful <u>teamwork</u>.",
            "prompt": "What is <u>teamwork</u>?",
            "choices": [
              "Quitting before the poster is finished",
              "Hiding markers from your classmates",
              "Working together kindly to reach a shared goal",
              "Doing every single part all by yourself"
            ],
            "ans": "C",
            "clue": "Team + work = everyone helping together!"
          }
        ],
        "logVol": "BR100-L2 U05"
      },
      {
        "num": 6,
        "id": "u06",
        "title": "Paul Gets Lost",
        "theme": "peach",
        "intro": "Follow Paul's clever trail through the woods to find home!",
        "words": [
          {
            "num": 1,
            "word": "worried",
            "pos": "adj.",
            "meaning": "feeling nervous that something bad might happen",
            "example": "When Paul could not see his family, he felt worried.",
            "hint": "Opp: calm / Syn: anxious"
          },
          {
            "num": 2,
            "word": "lost",
            "pos": "adj.",
            "meaning": "not knowing where you are or how to get back",
            "example": "Paul wandered off the trail and realized he was lost!",
            "hint": "Opp: found"
          },
          {
            "num": 3,
            "word": "footprint",
            "pos": "n.",
            "meaning": "a mark left on dirt, mud, or snow by a shoe or foot",
            "example": "Aha! Paul spotted his own shoe footprint in the soft dirt!",
            "hint": "Also: shoe mark"
          },
          {
            "num": 4,
            "word": "idea",
            "pos": "n.",
            "meaning": "a smart plan or thought that pops into your head",
            "example": "Suddenly, Paul had a clever idea to trace his steps back!",
            "hint": "Syn: plan / thought"
          },
          {
            "num": 5,
            "word": "follow",
            "pos": "v.",
            "meaning": "to walk behind or go along a trail or clue",
            "example": "Paul began to follow the line of footprints back through the trees.",
            "hint": "Opp: lead"
          },
          {
            "num": 6,
            "word": "think",
            "pos": "v.",
            "meaning": "to use your brain carefully to solve a problem",
            "example": "Paul took a deep breath to stop and think calmly.",
            "hint": "Also: use your mind"
          },
          {
            "num": 7,
            "word": "berry",
            "pos": "n.",
            "meaning": "a small, juicy fruit that grows on a bush",
            "example": "Paul remembered picking a sweet wild berry beside a big rock.",
            "hint": "Also: small bush fruit"
          },
          {
            "num": 8,
            "word": "come",
            "pos": "v.",
            "meaning": "to move closer toward a person or place",
            "example": "Paul was relieved to see his dad come down the trail toward him!",
            "hint": "Opp: go"
          },
          {
            "num": 9,
            "word": "lock",
            "pos": "v.",
            "meaning": "to fasten a door or gate shut with a key or latch",
            "example": "Remember to lock the cabin door safely before heading out.",
            "hint": "Opp: unlock"
          },
          {
            "num": 10,
            "word": "next to",
            "pos": "phr.",
            "meaning": "right beside; very close to the side of something",
            "example": "The berry bush grew right next to the big gray boulder.",
            "hint": "Syn: beside"
          },
          {
            "num": 11,
            "word": "adventure",
            "pos": "n.",
            "meaning": "an exciting, unusual trip or experience",
            "example": "Getting lost was scary for a minute, yet it turned into quite an adventure!",
            "hint": "Also: exciting journey"
          },
          {
            "num": 12,
            "word": "safe",
            "pos": "adj.",
            "meaning": "out of danger; protected and okay",
            "example": "Back in his parents' arms, Paul finally felt warm and safe.",
            "hint": "Opp: in danger"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "worried",
            "type": "Inference",
            "context": "Paul looked around the quiet trees and felt <u>worried</u> because it was getting late.",
            "prompt": "If you feel <u>worried</u>, you feel ---.",
            "choices": [
              "ready to throw a big birthday party",
              "proud of winning a soccer cup",
              "sleepy after a huge breakfast",
              "nervous that something might go wrong"
            ],
            "ans": "D",
            "clue": "Feeling uneasy when a problem pops up."
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "lost",
            "type": "Opposite",
            "context": "Paul was <u>lost</u> in the woods until he spotted his family's path.",
            "prompt": "Which word means the OPPOSITE of <u>lost</u> here?",
            "choices": [
              "found",
              "worried",
              "scared",
              "locked"
            ],
            "ans": "A",
            "clue": "Missing your way vs. being discovered safely!"
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "footprint",
            "type": "Direct",
            "context": "Paul looked down at the muddy path and saw a clear <u>footprint</u>.",
            "prompt": "What is a <u>footprint</u>?",
            "choices": [
              "A bright lantern hanging by a door",
              "A mark left on the ground by a foot or shoe",
              "A tall pine tree in the forest",
              "A sweet red fruit growing on a bush"
            ],
            "ans": "B",
            "clue": "Foot + print = the shape your shoe stamps into dirt!"
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "idea",
            "type": "Synonym",
            "context": "Checking the ground for clues was a smart <u>idea</u>!",
            "prompt": "What is another word for an <u>idea</u>?",
            "choices": [
              "a lock",
              "a berry",
              "a bush",
              "a thought"
            ],
            "ans": "D",
            "clue": "A bright thought or plan inside your mind!"
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "follow",
            "type": "Blank",
            "context": "If you _____ the trail of muddy footprints, it will guide you right back.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "safe",
              "follow",
              "lock",
              "berry"
            ],
            "ans": "B",
            "clue": "Walking along the path behind clues."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "think",
            "type": "Paraphrase",
            "context": "Instead of panicking, Paul sat on a log to <u>think</u> about what to do.",
            "prompt": "When you <u>think</u>, you ---.",
            "choices": [
              "use your mind to figure something out",
              "drop your backpack on the path",
              "eat a basket of sour berries",
              "run blindly into dark bushes"
            ],
            "ans": "A",
            "clue": "Using your brain to make a smart choice."
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "berry",
            "type": "Paraphrase",
            "context": "A red <u>berry</u> bush beside the trail showed Paul he was on the right path!",
            "prompt": "What is a <u>berry</u>?",
            "choices": [
              "A small, round, juicy fruit from a bush",
              "A metal key that opens a cabin door",
              "A footprint pressed in deep snow",
              "A loud owl hooting in a tree"
            ],
            "ans": "A",
            "clue": "Strawberries, blueberries, and blackberries are examples!"
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "come",
            "type": "Opposite",
            "context": "When Paul called out, he saw his mom <u>come</u> running to hug him.",
            "prompt": "Which word means the OPPOSITE of <u>come</u>?",
            "choices": [
              "lock",
              "stay",
              "go",
              "think"
            ],
            "ans": "C",
            "clue": "Moving toward someone vs. moving away!"
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "lock",
            "type": "Blank",
            "context": "Once everyone was back inside, Dad turned the key to _____ the front door.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "come",
              "think",
              "lock",
              "lost"
            ],
            "ans": "C",
            "clue": "Shutting a door securely with a key."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "next to",
            "type": "Synonym",
            "context": "Paul found the wooden cabin standing right <u>next to</u> the tall pine tree.",
            "prompt": "What is another word for <u>next to</u>?",
            "choices": [
              "far from",
              "inside",
              "under",
              "beside"
            ],
            "ans": "D",
            "clue": "Right at the side of something!"
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "adventure",
            "type": "Inference",
            "context": "Exploring forest trails and finding clues felt like a real <u>adventure</u>.",
            "prompt": "What makes an outing an <u>adventure</u>?",
            "choices": [
              "It is quiet, plain, and the same every day.",
              "You never leave your bedroom chair.",
              "It is exciting, bold, and full of surprises.",
              "You sleep through the entire trip."
            ],
            "ans": "C",
            "clue": "An exciting journey with unexpected moments!"
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "safe",
            "type": "Blank",
            "context": "After following the clues all the way home, Paul was happy to be _____.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "lost",
              "safe",
              "worried",
              "footprint"
            ],
            "ans": "B",
            "clue": "Protected and free from harm."
          }
        ],
        "logVol": "BR100-L2 U06"
      },
      {
        "num": 7,
        "id": "u07",
        "title": "Dolls",
        "theme": "mint",
        "intro": "Explore cute dolls of different shapes and materials around the world!",
        "words": [
          {
            "num": 1,
            "word": "thin",
            "pos": "adj.",
            "meaning": "narrow and flat; not thick",
            "example": "Paper dolls are flat and thin, so you can cut them with scissors.",
            "hint": "Opp: thick"
          },
          {
            "num": 2,
            "word": "everywhere",
            "pos": "adv.",
            "meaning": "in all places; all around",
            "example": "Children love playing with dolls everywhere in the world!",
            "hint": "Opp: nowhere"
          },
          {
            "num": 3,
            "word": "round",
            "pos": "adj.",
            "meaning": "shaped like a circle or ball, with smooth curved sides",
            "example": "A Russian nesting doll has a smooth, round wooden head.",
            "hint": "Opp: square"
          },
          {
            "num": 4,
            "word": "laugh",
            "pos": "v.",
            "meaning": "to make happy sounds when something is funny or joyful",
            "example": "Playing puppet games with cute dolls makes kids laugh!",
            "hint": "Opp: cry"
          },
          {
            "num": 5,
            "word": "paper",
            "pos": "n.",
            "meaning": "thin flat sheets used for drawing, writing, or crafting",
            "example": "You can fold and cut colorful paper to make dress-up dolls.",
            "hint": "Also: craft sheet"
          },
          {
            "num": 6,
            "word": "square",
            "pos": "adj.",
            "meaning": "shaped like a box with four equal straight sides",
            "example": "Some block dolls have a funny square head like a little cube!",
            "hint": "Also: four-sided"
          },
          {
            "num": 7,
            "word": "interested",
            "pos": "adj.",
            "meaning": "wanting to learn or see more about something",
            "example": "Mia is very interested in collecting dolls from different countries.",
            "hint": "Opp: bored"
          },
          {
            "num": 8,
            "word": "body",
            "pos": "n.",
            "meaning": "the main whole form of a person, animal, or doll",
            "example": "The artist painted bright flowers all over the doll's wooden body.",
            "hint": "Also: main figure"
          },
          {
            "num": 9,
            "word": "wood",
            "pos": "n.",
            "meaning": "the hard natural material that comes from tree trunks",
            "example": "Many traditional dolls are carved from smooth, strong wood.",
            "hint": "Also: tree timber"
          },
          {
            "num": 10,
            "word": "inside",
            "pos": "prep.",
            "meaning": "enclosed within the inner part of something",
            "example": "Open the big Russian doll, and a smaller doll hides inside!",
            "hint": "Opp: outside"
          },
          {
            "num": 11,
            "word": "little",
            "pos": "adj.",
            "meaning": "very small in size",
            "example": "The tiniest little doll is no bigger than your thumb!",
            "hint": "Syn: small / Opp: big"
          },
          {
            "num": 12,
            "word": "fun",
            "pos": "adj.",
            "meaning": "enjoyable and making you feel happy",
            "example": "Making your own paper dolls at home is a fun craft!",
            "hint": "Opp: boring"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "thin",
            "type": "Opposite",
            "context": "A cutout paper doll is light and <u>thin</u> compared to a wooden one.",
            "prompt": "Which word means the OPPOSITE of <u>thin</u>?",
            "choices": [
              "little",
              "fun",
              "thick",
              "round"
            ],
            "ans": "C",
            "clue": "Flat and slim vs. wide and chunky!"
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "everywhere",
            "type": "Paraphrase",
            "context": "From Asia to Europe, you can find special dolls almost <u>everywhere</u>.",
            "prompt": "What does <u>everywhere</u> mean?",
            "choices": [
              "In only one tiny bedroom",
              "Only inside a toy factory",
              "In all places around the world",
              "Nowhere on Earth"
            ],
            "ans": "C",
            "clue": "Every + where = in all places!"
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "round",
            "type": "Opposite",
            "context": "Some wooden dolls have a <u>round</u> body with no sharp corners.",
            "prompt": "Which shape word is different from <u>round</u> because it has four straight corners?",
            "choices": [
              "oval",
              "circle",
              "ball",
              "square"
            ],
            "ans": "D",
            "clue": "A circle has curves; what shape has four straight sides and corners?"
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "laugh",
            "type": "Blank",
            "context": "Silly doll voices always make my little sister smile and _____.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "wood",
              "thin",
              "paper",
              "laugh"
            ],
            "ans": "D",
            "clue": "Making happy 'haha' sounds!"
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "paper",
            "type": "Blank",
            "context": "She used scissors and colored _____ to cut out tiny dresses for her doll.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "wood",
              "square",
              "paper",
              "body"
            ],
            "ans": "C",
            "clue": "Flat, thin craft sheets you can easily cut and fold."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "square",
            "type": "Direct",
            "context": "A wooden block doll can have a neat <u>square</u> shape.",
            "prompt": "What does <u>square</u> mean?",
            "choices": [
              "Curved smoothly like an orange",
              "Having four equal straight sides and four corners",
              "Very tiny and hard to see",
              "Soft and wet like pond mud"
            ],
            "ans": "B",
            "clue": "Four equal sides and four sharp corners!"
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "interested",
            "type": "Inference",
            "context": "Leo read three books about world dolls because he was so <u>interested</u>.",
            "prompt": "If you are <u>interested</u> in something, you ---.",
            "choices": [
              "want to learn and see more about it",
              "throw it into the trash",
              "want to run away and ignore it",
              "fall asleep right away"
            ],
            "ans": "A",
            "clue": "Curious and eager to discover more!"
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "body",
            "type": "Paraphrase",
            "context": "A matryoshka doll opens right in the middle of its painted <u>body</u>.",
            "prompt": "What is a doll's <u>body</u>?",
            "choices": [
              "The song you sing while playing",
              "The shelf where it sits at night",
              "The scissors used to cut paper",
              "Its main physical shape and figure"
            ],
            "ans": "D",
            "clue": "The main figure of the doll."
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "wood",
            "type": "Paraphrase",
            "context": "Carvers shape sturdy nesting dolls out of smooth <u>wood</u>.",
            "prompt": "Where does <u>wood</u> come from?",
            "choices": [
              "From trees",
              "From cotton clouds",
              "From salty ocean waves",
              "From shiny metal rocks"
            ],
            "ans": "A",
            "clue": "Tree trunks give us this strong natural material."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "inside",
            "type": "Blank",
            "context": "What a surprise—five tiny dolls fit neatly _____ the biggest wooden doll!",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "inside",
              "little",
              "round",
              "everywhere"
            ],
            "ans": "A",
            "clue": "Tucked within the hollow middle."
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "little",
            "type": "Synonym",
            "context": "Hidden at the very center is one <u>little</u> painted doll.",
            "prompt": "What is another word for <u>little</u>?",
            "choices": [
              "square",
              "small",
              "heavy",
              "huge"
            ],
            "ans": "B",
            "clue": "Tiny or small in size!"
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "fun",
            "type": "Synonym",
            "context": "Putting the nesting dolls in order from biggest to smallest is really <u>fun</u>.",
            "prompt": "What is another word for <u>fun</u>?",
            "choices": [
              "stiff",
              "enjoyable",
              "sad",
              "boring"
            ],
            "ans": "B",
            "clue": "Something playful that makes you smile."
          }
        ],
        "logVol": "BR100-L2 U07"
      },
      {
        "num": 8,
        "id": "u08",
        "title": "Night Sounds",
        "theme": "lavender",
        "intro": "Step outside after sunset and listen closely to nature's songs!",
        "words": [
          {
            "num": 1,
            "word": "grass",
            "pos": "n.",
            "meaning": "short green plants covering lawns, yards, and fields",
            "example": "Tiny crickets hide deep in the cool green grass at night.",
            "hint": "Also: green lawn"
          },
          {
            "num": 2,
            "word": "outside",
            "pos": "adv.",
            "meaning": "in the open air, not inside a building",
            "example": "Step outside on a warm summer night to hear nature sing!",
            "hint": "Opp: inside"
          },
          {
            "num": 3,
            "word": "sound",
            "pos": "n.",
            "meaning": "a noise or tone that you can hear with your ears",
            "example": "What is that buzzing sound coming from the dark oak tree?",
            "hint": "Also: noise / tone"
          },
          {
            "num": 4,
            "word": "listen to",
            "pos": "phr.",
            "meaning": "to pay attention with your ears to hear something",
            "example": "Stay still and listen to the night chorus in the backyard!",
            "hint": "Also: hear closely"
          },
          {
            "num": 5,
            "word": "high",
            "pos": "adj.",
            "meaning": "having a sharp, squeaky, or tall musical pitch",
            "example": "A tiny insect can make a surprisingly high chirping sound!",
            "hint": "Opp: low"
          },
          {
            "num": 6,
            "word": "ask",
            "pos": "v.",
            "meaning": "to speak a question to find out something",
            "example": "Mia whispered to ask her dad which animal made that howl.",
            "hint": "Also: question"
          },
          {
            "num": 7,
            "word": "short",
            "pos": "adj.",
            "meaning": "lasting only a quick moment; not long",
            "example": "The cricket made quick, short chirps: chirp-chirp-chirp!",
            "hint": "Opp: long"
          },
          {
            "num": 8,
            "word": "cicada",
            "pos": "n.",
            "meaning": "a noisy summer insect that buzzes loudly in trees",
            "example": "On warm summer evenings, a cicada buzzes high up in the branches.",
            "hint": "Also: buzzing bug"
          },
          {
            "num": 9,
            "word": "coyote",
            "pos": "n.",
            "meaning": "a wild dog-like animal that howls at night",
            "example": "Far across the hills, a wild coyote lifted its head and howled.",
            "hint": "Also: howling wild dog"
          },
          {
            "num": 10,
            "word": "come from",
            "pos": "phr.",
            "meaning": "to start in a place or be made by something",
            "example": "Where does that high buzzing noise come from?",
            "hint": "Also: begin at"
          },
          {
            "num": 11,
            "word": "long",
            "pos": "adj.",
            "meaning": "lasting a stretched-out amount of time",
            "example": "The coyote sang one long, echoing howl under the stars.",
            "hint": "Opp: short"
          },
          {
            "num": 12,
            "word": "beautiful",
            "pos": "adj.",
            "meaning": "very lovely and pleasing to hear or see",
            "example": "Together, the crickets and breeze made a beautiful night song.",
            "hint": "Syn: lovely / Opp: ugly"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "grass",
            "type": "Blank",
            "context": "At sunset, tiny bugs chirp from their hiding spots in the tall green _____.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "coyote",
              "grass",
              "sound",
              "ask"
            ],
            "ans": "B",
            "clue": "Soft green blades growing across a yard or field."
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "outside",
            "type": "Opposite",
            "context": "Let's walk <u>outside</u> onto the porch to listen to the night bugs.",
            "prompt": "Which word means the OPPOSITE of <u>outside</u>?",
            "choices": [
              "inside",
              "high",
              "long",
              "beautiful"
            ],
            "ans": "A",
            "clue": "Out in the open air vs. indoors!"
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "sound",
            "type": "Paraphrase",
            "context": "A soft chirping <u>sound</u> drifted through the open bedroom window.",
            "prompt": "How do you notice a <u>sound</u>?",
            "choices": [
              "By tasting with your tongue",
              "By smelling with your nose",
              "By touching with your toes",
              "By listening with your ears"
            ],
            "ans": "D",
            "clue": "Your ears hear noises, music, and animal calls."
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "listen to",
            "type": "Blank",
            "context": "Be very quiet so we can _____ the owls and crickets singing.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "listen to",
              "outside",
              "come from",
              "ask"
            ],
            "ans": "A",
            "clue": "Focus your ears on the night noises."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "high",
            "type": "Opposite",
            "context": "The cicada's buzz was very <u>high</u>, not a deep booming rumble.",
            "prompt": "Which word means the OPPOSITE pitch from <u>high</u>?",
            "choices": [
              "long",
              "short",
              "low",
              "beautiful"
            ],
            "ans": "C",
            "clue": "Squeaky and shrill vs. deep and booming!"
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "ask",
            "type": "Inference",
            "context": "Curious about the loud howl, Leo turned to <u>ask</u> his mom, 'What is that?'",
            "prompt": "Why did Leo <u>ask</u> his mom?",
            "choices": [
              "He already knew every single bug.",
              "He wanted to hide under the porch.",
              "He was trying to buzz like a cicada.",
              "He wanted to find out which animal made the noise."
            ],
            "ans": "D",
            "clue": "You say a question when you want to learn an answer."
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "short",
            "type": "Opposite",
            "context": "Some night bugs make <u>short</u> bursts of sound instead of drawn-out calls.",
            "prompt": "Which word means the OPPOSITE of <u>short</u>?",
            "choices": [
              "high",
              "long",
              "outside",
              "quiet"
            ],
            "ans": "B",
            "clue": "Quick and brief vs. stretching on for a while!"
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "cicada",
            "type": "Direct",
            "context": "A buzzing <u>cicada</u> makes a loud, ringing song in summer trees.",
            "prompt": "What is a <u>cicada</u>?",
            "choices": [
              "A tall blade of backyard grass",
              "A wild dog that howls at the moon",
              "A loud buzzing summer insect",
              "A dark cloud in the evening sky"
            ],
            "ans": "C",
            "clue": "Famous summer tree bugs with loud buzzing songs!"
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "coyote",
            "type": "Paraphrase",
            "context": "A long, spooky howl drifted across the valley from a <u>coyote</u>.",
            "prompt": "What is a <u>coyote</u>?",
            "choices": [
              "A tiny green cricket hiding in the lawn",
              "A wild animal like a small wolf that howls at night",
              "A bright firefly blinking in a bush",
              "A sleepy pet cat indoors"
            ],
            "ans": "B",
            "clue": "A wild cousin of wolves and dogs that howls at night."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "come from",
            "type": "Blank",
            "context": "Did that long howl _____ the hills behind our campsite?",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "listen to",
              "ask",
              "come from",
              "outside"
            ],
            "ans": "C",
            "clue": "Asking where a sound starts or begins."
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "long",
            "type": "Inference",
            "context": "The wolf-like howl was so <u>long</u> that it seemed to stretch on and on.",
            "prompt": "If a sound is <u>long</u>, it ---.",
            "choices": [
              "ends in a tiny blink",
              "comes only from a wooden spoon",
              "cannot be heard by anyone",
              "lasts for quite a stretch of time"
            ],
            "ans": "D",
            "clue": "The opposite of a brief, quick chirp!"
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "beautiful",
            "type": "Synonym",
            "context": "Listening to the peaceful night music felt truly <u>beautiful</u>.",
            "prompt": "What is another word for <u>beautiful</u>?",
            "choices": [
              "lovely",
              "short",
              "noisy",
              "scary"
            ],
            "ans": "A",
            "clue": "Pleasing, pretty, and wonderful to experience!"
          }
        ],
        "logVol": "BR100-L2 U08"
      },
      {
        "num": 9,
        "id": "u09",
        "title": "Camping with Dad",
        "theme": "sky",
        "intro": "Pitch a tent, go fishing, and roast dinner by a cozy fire!",
        "words": [
          {
            "num": 1,
            "word": "fishing",
            "pos": "n.",
            "meaning": "the fun activity of trying to catch fish with a rod",
            "example": "Early in the morning, Dad and I went fishing by the quiet water.",
            "hint": "Also: catching fish"
          },
          {
            "num": 2,
            "word": "camp",
            "pos": "v.",
            "meaning": "to sleep outdoors in a tent for a fun trip",
            "example": "My dad and I love to camp under the bright stars!",
            "hint": "Also: sleep in a tent"
          },
          {
            "num": 3,
            "word": "catch",
            "pos": "v.",
            "meaning": "to grab or hook a moving animal or fish",
            "example": "Hooray! Dad helped me catch a shiny silver fish!",
            "hint": "Also: hook / grab"
          },
          {
            "num": 4,
            "word": "excited",
            "pos": "adj.",
            "meaning": "feeling super happy and eager about something fun",
            "example": "I was so excited for our first overnight camping trip!",
            "hint": "Opp: bored"
          },
          {
            "num": 5,
            "word": "dinner",
            "pos": "n.",
            "meaning": "the main evening meal",
            "example": "Dad cooked our fresh fish over the campfire for dinner.",
            "hint": "Also: evening meal"
          },
          {
            "num": 6,
            "word": "lake",
            "pos": "n.",
            "meaning": "a large area of fresh water surrounded by land",
            "example": "We set up our blue tent right beside a calm, sparkling lake.",
            "hint": "Also: big pond"
          },
          {
            "num": 7,
            "word": "yell",
            "pos": "v.",
            "meaning": "to shout in a very loud voice",
            "example": "When a shadow moved near the tent, I wanted to yell!",
            "hint": "Syn: shout / Opp: whisper"
          },
          {
            "num": 8,
            "word": "delicious",
            "pos": "adj.",
            "meaning": "tasting super yummy and good",
            "example": "Campfire-cooked fish and roasted corn tasted so delicious!",
            "hint": "Syn: yummy"
          },
          {
            "num": 9,
            "word": "bright",
            "pos": "adj.",
            "meaning": "shining strongly with lots of light",
            "example": "The roaring campfire looked warm and bright in the dark woods.",
            "hint": "Opp: dark"
          },
          {
            "num": 10,
            "word": "warm",
            "pos": "adj.",
            "meaning": "pleasantly heated and cozy, not cold",
            "example": "Sitting close to the glowing fire kept our hands nice and warm.",
            "hint": "Opp: cool / cold"
          },
          {
            "num": 11,
            "word": "goblin",
            "pos": "n.",
            "meaning": "a mischievous, imaginary little monster from fairy tales",
            "example": "Dad told a funny campfire story about a silly forest goblin!",
            "hint": "Also: story monster"
          },
          {
            "num": 12,
            "word": "start",
            "pos": "v.",
            "meaning": "to begin doing something",
            "example": "As soon as the sun went down, Dad helped start the campfire.",
            "hint": "Syn: begin / Opp: finish"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "fishing",
            "type": "Paraphrase",
            "context": "We packed two poles and bait so we could go <u>fishing</u>.",
            "prompt": "What do you do when you go <u>fishing</u>?",
            "choices": [
              "Bake birthday cupcakes indoors",
              "Try to catch fish from a lake or river",
              "Climb up a snowy ski mountain",
              "Paint colorful pictures on paper"
            ],
            "ans": "B",
            "clue": "Using a pole and line beside a lake!"
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "camp",
            "type": "Blank",
            "context": "Every summer, our family packs tents and sleeping bags to _____ in the woods.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "warm",
              "lake",
              "yell",
              "camp"
            ],
            "ans": "D",
            "clue": "Staying overnight outdoors in a tent."
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "catch",
            "type": "Inference",
            "context": "When the fishing line tugged hard, I reeled fast to <u>catch</u> the fish.",
            "prompt": "When you <u>catch</u> a fish, you ---.",
            "choices": [
              "hide inside a sleeping bag",
              "fold up your tent and go home",
              "pull it out of the water on your line",
              "throw your hat into the campfire"
            ],
            "ans": "C",
            "clue": "Landing the fish with your rod!"
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "excited",
            "type": "Synonym",
            "context": "I could barely sleep the night before because I was so <u>excited</u> to go camping!",
            "prompt": "What is another word for <u>excited</u>?",
            "choices": [
              "sleepy",
              "bored",
              "thrilled",
              "worried"
            ],
            "ans": "C",
            "clue": "Bursting with happy energy about a fun event!"
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "dinner",
            "type": "Paraphrase",
            "context": "As the sky turned orange, we sat by the fire to eat <u>dinner</u>.",
            "prompt": "What is <u>dinner</u>?",
            "choices": [
              "A wooden pole used near water",
              "The main meal eaten in the evening",
              "A bright star twinkling overhead",
              "A silly green story monster"
            ],
            "ans": "B",
            "clue": "The big warm meal you eat at night."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "lake",
            "type": "Blank",
            "context": "After pitching the tent, we walked down to the peaceful _____ to cast our lines.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "dinner",
              "goblin",
              "bright",
              "lake"
            ],
            "ans": "D",
            "clue": "A big body of water surrounded by trees and land."
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "yell",
            "type": "Opposite",
            "context": "Please do not <u>yell</u> while we are fishing, or you will scare the fish!",
            "prompt": "Which word means the OPPOSITE of <u>yell</u>?",
            "choices": [
              "whisper",
              "start",
              "scream",
              "shout"
            ],
            "ans": "A",
            "clue": "Shouting loudly vs. speaking super softly!"
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "delicious",
            "type": "Synonym",
            "context": "Everyone asked for seconds because Dad's camp stew was <u>delicious</u>.",
            "prompt": "What is another word for <u>delicious</u>?",
            "choices": [
              "yummy",
              "loud",
              "spooky",
              "cold"
            ],
            "ans": "A",
            "clue": "Very, very tasty!"
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "bright",
            "type": "Opposite",
            "context": "Our flashlight made a <u>bright</u> beam across the dark forest path.",
            "prompt": "Which word means the OPPOSITE of <u>bright</u>?",
            "choices": [
              "shiny",
              "excited",
              "warm",
              "dark"
            ],
            "ans": "D",
            "clue": "Full of light vs. shadowy and dim."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "warm",
            "type": "Blank",
            "context": "Zip up your cozy sleeping bag so you stay _____ all night long.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "lake",
              "catch",
              "warm",
              "goblin"
            ],
            "ans": "C",
            "clue": "Nice and cozy, not chilly!"
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "goblin",
            "type": "Direct",
            "context": "Around the campfire, Dad made up a tale about a sneaky <u>goblin</u>.",
            "prompt": "What is a <u>goblin</u>?",
            "choices": [
              "A warm blanket inside a tent",
              "A pretend little trickster monster from stories",
              "A bright orange flame on wood",
              "A real silver fish from a lake"
            ],
            "ans": "B",
            "clue": "A silly pretend creature from fairy tales!"
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "start",
            "type": "Blank",
            "context": "Let's unpack the poles and _____ fishing before the sun gets too high!",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "start",
              "goblin",
              "warm",
              "delicious"
            ],
            "ans": "A",
            "clue": "To begin an activity."
          }
        ],
        "logVol": "BR100-L2 U09"
      },
      {
        "num": 10,
        "id": "u10",
        "title": "Small Things, Big Jobs",
        "theme": "peach",
        "intro": "Watch tiny ants, bees, and caterpillars do amazing work!",
        "words": [
          {
            "num": 1,
            "word": "dig",
            "pos": "v.",
            "meaning": "to scoop dirt out to make a tunnel or hole",
            "example": "Busy little ants dig long underground tunnels together.",
            "hint": "Also: tunnel"
          },
          {
            "num": 2,
            "word": "queen",
            "pos": "n.",
            "meaning": "the special female leader of a bee or ant colony",
            "example": "Every beehive and ant hill has a royal queen that lays eggs.",
            "hint": "Also: colony leader"
          },
          {
            "num": 3,
            "word": "nest",
            "pos": "n.",
            "meaning": "a safe home that animals or insects build for their young",
            "example": "Ants build a cozy nest full of rooms under the ground.",
            "hint": "Also: animal home"
          },
          {
            "num": 4,
            "word": "work",
            "pos": "v.",
            "meaning": "to do a useful job or task with effort",
            "example": "Ants and honeybees work together all day without complaining!",
            "hint": "Also: do a job"
          },
          {
            "num": 5,
            "word": "collect",
            "pos": "v.",
            "meaning": "to gather and bring things back to one place",
            "example": "Fuzzy honeybees fly from bloom to bloom to collect sweet nectar.",
            "hint": "Syn: gather"
          },
          {
            "num": 6,
            "word": "hard",
            "pos": "adv.",
            "meaning": "with lots of energy, effort, and focus",
            "example": "Small insects work very hard even though they are tiny!",
            "hint": "Opp: lazily"
          },
          {
            "num": 7,
            "word": "honey",
            "pos": "n.",
            "meaning": "thick, sweet golden syrup made by bees",
            "example": "Bees turn flower nectar into sweet, sticky honey inside the hive.",
            "hint": "Also: sweet bee food"
          },
          {
            "num": 8,
            "word": "ground",
            "pos": "n.",
            "meaning": "the dirt, grass, or earth beneath our feet",
            "example": "Ants tunnel down into the cool ground to stay safe.",
            "hint": "Also: earth / soil"
          },
          {
            "num": 9,
            "word": "caterpillar",
            "pos": "n.",
            "meaning": "a small crawling insect larva that turns into a butterfly",
            "example": "A hungry caterpillar munches leaves before turning into a butterfly!",
            "hint": "Also: young butterfly"
          },
          {
            "num": 10,
            "word": "build",
            "pos": "v.",
            "meaning": "to put materials together to make a home or structure",
            "example": "Bees build neat six-sided wax rooms inside their hive.",
            "hint": "Syn: make / construct"
          },
          {
            "num": 11,
            "word": "job",
            "pos": "n.",
            "meaning": "a special task or duty someone is responsible for",
            "example": "Even the tiniest bug in nature has an important job to do.",
            "hint": "Syn: task"
          },
          {
            "num": 12,
            "word": "butterfly",
            "pos": "n.",
            "meaning": "a colorful flying insect with two big patterned wings",
            "example": "After resting in its chrysalis, a gorgeous butterfly spreads its wings!",
            "hint": "Also: winged insect"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "dig",
            "type": "Paraphrase",
            "context": "Tiny worker ants <u>dig</u> deep rooms beneath the garden soil.",
            "prompt": "When ants <u>dig</u>, they ---.",
            "choices": [
              "drink sweet honey from a jar",
              "scoop dirt away to make holes and tunnels",
              "fly high above tall clouds",
              "paint colorful wings on leaves"
            ],
            "ans": "B",
            "clue": "Moving dirt to build underground tunnels!"
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "queen",
            "type": "Paraphrase",
            "context": "Worker bees bring sweet food straight to the <u>queen</u> inside the hive.",
            "prompt": "Who is the <u>queen</u> in a bee hive?",
            "choices": [
              "A tiny pebble on the dirt path",
              "A fuzzy worm munching a leaf",
              "A yellow flower in the grass",
              "The special female bee that leads and lays eggs"
            ],
            "ans": "D",
            "clue": "Just like a royal leader of the hive!"
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "nest",
            "type": "Blank",
            "context": "The busy insects carry bits of twigs and dirt to build a safe _____.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "hard",
              "nest",
              "butterfly",
              "honey"
            ],
            "ans": "B",
            "clue": "A cozy built home for birds, ants, or bees."
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "work",
            "type": "Blank",
            "context": "Tiny bees _____ together from morning to evening to feed their whole hive.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "work",
              "dig",
              "ground",
              "honey"
            ],
            "ans": "A",
            "clue": "Doing helpful jobs with steady effort."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "collect",
            "type": "Synonym",
            "context": "Worker bees travel across the meadow to <u>collect</u> flower nectar.",
            "prompt": "What is another word for <u>collect</u>?",
            "choices": [
              "gather",
              "hide",
              "drop",
              "break"
            ],
            "ans": "A",
            "clue": "Gathering things together to bring home!"
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "hard",
            "type": "Inference",
            "context": "Ants carry crumbs bigger than themselves because they work so <u>hard</u>.",
            "prompt": "When you work <u>hard</u>, you ---.",
            "choices": [
              "take a nap all afternoon",
              "play games instead of helping",
              "put in lots of strong effort",
              "give up after one second"
            ],
            "ans": "C",
            "clue": "Trying your very best with lots of effort!"
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "honey",
            "type": "Paraphrase",
            "context": "Inside the wax cells, bees store golden <u>honey</u> for winter food.",
            "prompt": "What is <u>honey</u>?",
            "choices": [
              "A hard shell around a bug",
              "Dry gray dirt dug from a tunnel",
              "A green leaf eaten by bugs",
              "Sweet golden food made by bees"
            ],
            "ans": "D",
            "clue": "Bees make this sweet golden treat!"
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "ground",
            "type": "Paraphrase",
            "context": "You can spot tiny ant hills poking up from the <u>ground</u>.",
            "prompt": "What is the <u>ground</u>?",
            "choices": [
              "The middle of a swimming pool",
              "The wing of a yellow butterfly",
              "The blue sky above the trees",
              "The earth and soil under our feet"
            ],
            "ans": "D",
            "clue": "The surface of the earth we walk on."
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "caterpillar",
            "type": "Direct",
            "context": "A green <u>caterpillar</u> eats leaves every day until it is ready to change.",
            "prompt": "What is a <u>caterpillar</u>?",
            "choices": [
              "A big brown bird with a nest",
              "A deep tunnel under the grass",
              "A small crawling insect that grows into a butterfly",
              "A royal bee that rules a beehive"
            ],
            "ans": "C",
            "clue": "A munching little crawler that later gets wings!"
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "build",
            "type": "Synonym",
            "context": "Thousands of tiny ants team up to <u>build</u> an underground city.",
            "prompt": "What is another word for <u>build</u>?",
            "choices": [
              "eat",
              "fly",
              "make",
              "sleep"
            ],
            "ans": "C",
            "clue": "Putting pieces together to create a structure!"
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "job",
            "type": "Blank",
            "context": "Each bee in the hive has a special _____, like cleaning, guarding, or gathering.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "queen",
              "job",
              "ground",
              "honey"
            ],
            "ans": "B",
            "clue": "A duty or task you do every day."
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "butterfly",
            "type": "Inference",
            "context": "The crawling caterpillar changed inside its shell and came out as a bright <u>butterfly</u>.",
            "prompt": "What can a <u>butterfly</u> do that a caterpillar cannot?",
            "choices": [
              "Fly through the air with colorful wings",
              "Dig deep tunnels in heavy mud",
              "Make jars of sweet yellow honey",
              "Live underwater with sharks"
            ],
            "ans": "A",
            "clue": "It unfolds big, colorful wings and flies!"
          }
        ],
        "logVol": "BR100-L2 U10"
      },
      {
        "num": 11,
        "id": "u11",
        "title": "Chicken Pox",
        "theme": "mint",
        "intro": "Learn what happens when someone gets itchy chicken pox spots!",
        "words": [
          {
            "num": 1,
            "word": "spot",
            "pos": "n.",
            "meaning": "a small round mark or red bump on the skin",
            "example": "Oh no! One tiny red spot on my arm turned into ten more!",
            "hint": "Syn: dot"
          },
          {
            "num": 2,
            "word": "feel",
            "pos": "v.",
            "meaning": "to notice a state inside your body or mind",
            "example": "When you catch chicken pox, you may feel tired and hot.",
            "hint": "Also: sense inside"
          },
          {
            "num": 3,
            "word": "itchy",
            "pos": "adj.",
            "meaning": "having an annoying tickly feeling that makes you want to scratch",
            "example": "Chicken pox bumps feel super itchy, so soothing lotion helps!",
            "hint": "Also: scratchy"
          },
          {
            "num": 4,
            "word": "other",
            "pos": "adj.",
            "meaning": "a different one; another",
            "example": "First a spot popped up on one hand, then on the other arm too.",
            "hint": "Also: second / different"
          },
          {
            "num": 5,
            "word": "terrible",
            "pos": "adj.",
            "meaning": "very bad or uncomfortable",
            "example": "With a fever and itchy bumps, Ben felt terrible on Monday.",
            "hint": "Syn: awful / Opp: wonderful"
          },
          {
            "num": 6,
            "word": "hospital",
            "pos": "n.",
            "meaning": "a place where doctors and nurses care for sick people",
            "example": "Mom took Ben to the hospital so a kind doctor could check his bumps.",
            "hint": "Also: clinic / medical center"
          },
          {
            "num": 7,
            "word": "put on",
            "pos": "phr.",
            "meaning": "to spread lotion or cream onto your skin",
            "example": "Mom gently helped me put on cool pink lotion over the spots.",
            "hint": "Also: apply / spread"
          },
          {
            "num": 8,
            "word": "scratch",
            "pos": "v.",
            "meaning": "to rub your skin hard with your fingernails",
            "example": "Even when bumps itch, try not to scratch them!",
            "hint": "Also: scrape with nails"
          },
          {
            "num": 9,
            "word": "cream",
            "pos": "n.",
            "meaning": "a smooth, soft lotion you rub on skin to help it heal",
            "example": "The cool white cream made the itchy spots calm down fast.",
            "hint": "Also: soothing lotion"
          },
          {
            "num": 10,
            "word": "help",
            "pos": "v.",
            "meaning": "to make a problem easier or make someone feel better",
            "example": "Plenty of rest and cool lotion help itchy spots heal faster.",
            "hint": "Syn: assist"
          },
          {
            "num": 11,
            "word": "healthy",
            "pos": "adj.",
            "meaning": "feeling well, strong, and no longer sick",
            "example": "After a week of resting, Ben was healthy and ready for school!",
            "hint": "Opp: sick"
          },
          {
            "num": 12,
            "word": "later",
            "pos": "adv.",
            "meaning": "after some time has passed",
            "example": "One week later, every single red bump was completely gone!",
            "hint": "Opp: earlier / now"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "spot",
            "type": "Synonym",
            "context": "The doctor looked closely at each red <u>spot</u> on Ben's cheek.",
            "prompt": "What is another word for a <u>spot</u>?",
            "choices": [
              "spoon",
              "pillow",
              "cream",
              "dot"
            ],
            "ans": "D",
            "clue": "A small round mark or dot."
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "feel",
            "type": "Blank",
            "context": "Ben stayed under his blanket because he did not _____ well today.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "hospital",
              "spot",
              "scratch",
              "feel"
            ],
            "ans": "D",
            "clue": "Noticing if your body is well, tired, or itchy."
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "itchy",
            "type": "Inference",
            "context": "The red bumps felt so <u>itchy</u> that Mia wanted to rub her arm nonstop.",
            "prompt": "When your skin feels <u>itchy</u>, you ---.",
            "choices": [
              "cannot hear loud music",
              "feel a tickly urge to scratch it",
              "want to run a fast race",
              "feel hungry for a big apple"
            ],
            "ans": "B",
            "clue": "Like a mosquito bite that makes you want to scratch!"
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "other",
            "type": "Blank",
            "context": "He stayed home from school so _____ classmates would not catch chicken pox.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "terrible",
              "itchy",
              "healthy",
              "other"
            ],
            "ans": "D",
            "clue": "Meaning the rest of the kids besides himself."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "terrible",
            "type": "Opposite",
            "context": "On day two, Ben felt <u>terrible</u>, but by Friday he felt wonderful again!",
            "prompt": "Which word means the OPPOSITE of <u>terrible</u>?",
            "choices": [
              "wonderful",
              "awful",
              "sick",
              "itchy"
            ],
            "ans": "A",
            "clue": "Very bad vs. feeling super great!"
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "hospital",
            "type": "Direct",
            "context": "When red spots covered his arms, Ben visited a doctor at the <u>hospital</u>.",
            "prompt": "What is a <u>hospital</u>?",
            "choices": [
              "A fun park with roller coasters and games",
              "A place where doctors and nurses care for sick or hurt people",
              "A sunny beach with waves and sand",
              "A bakery that sells warm bread buns"
            ],
            "ans": "B",
            "clue": "Doctors and nurses help patients get better here!"
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "put on",
            "type": "Paraphrase",
            "context": "The doctor told Mom to <u>put on</u> gentle cream twice a day.",
            "prompt": "What does <u>put on</u> mean here?",
            "choices": [
              "To hide under a warm quilt",
              "To spread cream onto the skin",
              "To throw a bottle in the trash",
              "To scratch a red bump hard"
            ],
            "ans": "B",
            "clue": "Spreading soothing lotion onto itchy skin!"
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "scratch",
            "type": "Inference",
            "context": "The nurse warned, 'Do not <u>scratch</u> the bumps, or they will hurt more!'",
            "prompt": "What does <u>scratch</u> mean?",
            "choices": [
              "To rub or scrape skin with fingernails",
              "To drink a cup of sweet orange juice",
              "To take a peaceful afternoon nap",
              "To wash hands gently with warm soap"
            ],
            "ans": "A",
            "clue": "Using fingernails on itchy skin—which doctors warn against!"
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "cream",
            "type": "Blank",
            "context": "Mom rubbed cool soothing _____ on the red spots so they stopped itching.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "hospital",
              "later",
              "cream",
              "spot"
            ],
            "ans": "C",
            "clue": "Smooth medical lotion squeezed from a tube or bottle."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "help",
            "type": "Paraphrase",
            "context": "Rest, water, and kind care <u>help</u> your body fight off sickness.",
            "prompt": "When medicine <u>helps</u> you, it ---.",
            "choices": [
              "makes you feel better and heal",
              "makes your bumps itch twice as much",
              "turns your blanket bright green",
              "keeps you awake all night"
            ],
            "ans": "A",
            "clue": "Supporting you so you feel better!"
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "healthy",
            "type": "Opposite",
            "context": "Once the spots faded away, Ben felt strong and <u>healthy</u> again.",
            "prompt": "Which word means the OPPOSITE of <u>healthy</u>?",
            "choices": [
              "strong",
              "calm",
              "sick",
              "clean"
            ],
            "ans": "C",
            "clue": "Well and strong vs. ill with a fever!"
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "later",
            "type": "Paraphrase",
            "context": "A few days <u>later</u>, the spots stopped itching and started to fade.",
            "prompt": "What does <u>later</u> mean?",
            "choices": [
              "Never at any time",
              "Right at this exact second",
              "After some time has passed",
              "Long before you were born"
            ],
            "ans": "C",
            "clue": "Afterward, once time goes by!"
          }
        ],
        "logVol": "BR100-L2 U11"
      },
      {
        "num": 12,
        "id": "u12",
        "title": "A School Play",
        "theme": "lavender",
        "intro": "Step backstage and watch a funny mix-up before the school play!",
        "words": [
          {
            "num": 1,
            "word": "play",
            "pos": "n.",
            "meaning": "a story acted out live on a stage for an audience",
            "example": "Our class practiced for weeks to perform a fun school play!",
            "hint": "Also: stage show"
          },
          {
            "num": 2,
            "word": "everyone",
            "pos": "pron.",
            "meaning": "every person; all the people in a group",
            "example": "Everyone in the audience smiled when the kids took a bow.",
            "hint": "Syn: everybody / Opp: nobody"
          },
          {
            "num": 3,
            "word": "stage",
            "pos": "n.",
            "meaning": "the raised platform where actors perform in front of people",
            "example": "Actors walked onto the bright stage when the music began.",
            "hint": "Also: theater platform"
          },
          {
            "num": 4,
            "word": "behind",
            "pos": "prep.",
            "meaning": "at the back side of something, out of sight from the front",
            "example": "The actors waited quietly behind the thick red curtain.",
            "hint": "Opp: in front of"
          },
          {
            "num": 5,
            "word": "clothes",
            "pos": "n.",
            "meaning": "shirts, dresses, pants, or costumes people wear",
            "example": "Where did I put my special king clothes for the play?",
            "hint": "Also: outfits / garments"
          },
          {
            "num": 6,
            "word": "find",
            "pos": "v.",
            "meaning": "to discover something you were searching for",
            "example": "Hooray! We managed to find the missing hat just in time!",
            "hint": "Opp: lose"
          },
          {
            "num": 7,
            "word": "forget",
            "pos": "v.",
            "meaning": "to fail to remember something",
            "example": "Don't worry if you forget one line—your friend will whisper a clue!",
            "hint": "Opp: remember"
          },
          {
            "num": 8,
            "word": "know",
            "pos": "v.",
            "meaning": "to have an answer or fact clear in your mind",
            "example": "Do you know where Sam put his shiny cardboard sword?",
            "hint": "Also: be sure of"
          },
          {
            "num": 9,
            "word": "curtain",
            "pos": "n.",
            "meaning": "a big hanging cloth that opens and closes across the front of a stage",
            "example": "Shhh! The heavy red curtain is opening—the play starts now!",
            "hint": "Also: stage drape"
          },
          {
            "num": 10,
            "word": "look for",
            "pos": "phr.",
            "meaning": "to search carefully to find something missing",
            "example": "Help me look for my costume hat before the show starts!",
            "hint": "Syn: search for"
          },
          {
            "num": 11,
            "word": "fall down",
            "pos": "phr.",
            "meaning": "to trip or drop suddenly to the floor",
            "example": "Watch out for the long cape so you don't trip and fall down!",
            "hint": "Also: tumble"
          },
          {
            "num": 12,
            "word": "ready",
            "pos": "adj.",
            "meaning": "all prepared and set to begin",
            "example": "Costumes on, smiles bright—everyone is ready for the school play!",
            "hint": "Also: prepared"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "play",
            "type": "Direct",
            "context": "Parents clapped loudly at the end of our class <u>play</u>.",
            "prompt": "What is a <u>play</u> here?",
            "choices": [
              "A story acted out on a stage by actors",
              "A heavy velvet curtain on a window",
              "A plastic water bottle in a backpack",
              "A quick nap during afternoon recess"
            ],
            "ans": "A",
            "clue": "Actors wear costumes and perform a story on stage!"
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "everyone",
            "type": "Opposite",
            "context": "<u>Everyone</u> in class cheered when the show was a huge hit!",
            "prompt": "Which word means the OPPOSITE of <u>everyone</u>?",
            "choices": [
              "everybody",
              "someone",
              "anyone",
              "nobody"
            ],
            "ans": "D",
            "clue": "All the people vs. zero people!"
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "stage",
            "type": "Blank",
            "context": "Take a deep breath and walk bravely out onto the _____ when it is your turn!",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "curtain",
              "stage",
              "clothes",
              "ready"
            ],
            "ans": "B",
            "clue": "The raised floor in front of the audience where actors stand."
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "behind",
            "type": "Opposite",
            "context": "Kids whispered excitedly <u>behind</u> the closed curtain before the show.",
            "prompt": "Which phrase means the OPPOSITE of <u>behind</u>?",
            "choices": [
              "under",
              "in front of",
              "inside",
              "near"
            ],
            "ans": "B",
            "clue": "Hidden at the back vs. standing out in front!"
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "clothes",
            "type": "Paraphrase",
            "context": "Backstage, each actor changed into bright costume <u>clothes</u>.",
            "prompt": "What are <u>clothes</u>?",
            "choices": [
              "Wooden chairs lined up in a row",
              "Lines written on a sheet of paper",
              "Loud claps from happy parents",
              "Things you wear on your body, like shirts and costumes"
            ],
            "ans": "D",
            "clue": "Outfits, shirts, pants, and costumes you wear!"
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "find",
            "type": "Opposite",
            "context": "After searching backstage, Mia was relieved to <u>find</u> her missing crown.",
            "prompt": "Which word means the OPPOSITE of <u>find</u>?",
            "choices": [
              "know",
              "discover",
              "lose",
              "ready"
            ],
            "ans": "C",
            "clue": "Spotting what was missing vs. misplacing it!"
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "forget",
            "type": "Opposite",
            "context": "He practiced his lines ten times so he would not <u>forget</u> them on stage.",
            "prompt": "Which word means the OPPOSITE of <u>forget</u>?",
            "choices": [
              "fall down",
              "remember",
              "look for",
              "know"
            ],
            "ans": "B",
            "clue": "Slipping from your mind vs. keeping it in your mind!"
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "know",
            "type": "Paraphrase",
            "context": "Since Mia practiced every night, she <u>knows</u> all her lines by heart.",
            "prompt": "When you <u>know</u> your lines, you ---.",
            "choices": [
              "never read them before the show",
              "drop them on the classroom floor",
              "hide them behind a curtain",
              "remember them clearly in your mind"
            ],
            "ans": "D",
            "clue": "Having the information stored clearly in your head!"
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "curtain",
            "type": "Blank",
            "context": "When the big red _____ slid open, the audience saw the painted castle!",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "clothes",
              "play",
              "curtain",
              "stage"
            ],
            "ans": "C",
            "clue": "The giant fabric drape at the front of a stage."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "look for",
            "type": "Synonym",
            "context": "Five minutes before the show, Sam had to <u>look for</u> his missing cape.",
            "prompt": "What is another way to say <u>look for</u>?",
            "choices": [
              "search for",
              "forget",
              "put on",
              "fall down"
            ],
            "ans": "A",
            "clue": "Checking all around to locate a lost item!"
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "fall down",
            "type": "Inference",
            "context": "The loose backdrop wobbled and began to <u>fall down</u> with a funny crash!",
            "prompt": "When something <u>falls down</u>, it ---.",
            "choices": [
              "sings a happy song",
              "floats up to the ceiling",
              "drops to the floor",
              "turns bright purple"
            ],
            "ans": "C",
            "clue": "Tumbling or collapsing onto the ground!"
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "ready",
            "type": "Blank",
            "context": "The teacher whispered, 'Places, everyone! Are you _____ for the curtain to open?'",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "ready",
              "forget",
              "behind",
              "play"
            ],
            "ans": "A",
            "clue": "All set and prepared to start!"
          }
        ],
        "logVol": "BR100-L2 U12"
      },
      {
        "num": 13,
        "id": "u13",
        "title": "A Funny Fun Day!",
        "theme": "sky",
        "intro": "Cheer for both teams during a silly tug-of-war on field day!",
        "words": [
          {
            "num": 1,
            "word": "field trip",
            "pos": "n.",
            "meaning": "a fun school outing to a park, museum, or outdoor spot",
            "example": "Our whole grade went to the big park for a sunny field trip!",
            "hint": "Also: school outing"
          },
          {
            "num": 2,
            "word": "tug-of-war",
            "pos": "n.",
            "meaning": "a team game where two sides pull opposite ends of a long rope",
            "example": "Grab the thick rope—it is time for the big tug-of-war!",
            "hint": "Also: rope-pull game"
          },
          {
            "num": 3,
            "word": "pull",
            "pos": "v.",
            "meaning": "to hold onto something and tug it toward yourself",
            "example": "Heave-ho! Pull the rope back with all your strength!",
            "hint": "Opp: push"
          },
          {
            "num": 4,
            "word": "team",
            "pos": "n.",
            "meaning": "a group of players working together on the same side",
            "example": "Every kid on our team cheered and pulled at the same time.",
            "hint": "Also: squad / side"
          },
          {
            "num": 5,
            "word": "rope",
            "pos": "n.",
            "meaning": "a thick, strong cord twisted from many fibers",
            "example": "Hold the rough rope with both hands so it doesn't slide away!",
            "hint": "Also: thick cord"
          },
          {
            "num": 6,
            "word": "line",
            "pos": "n.",
            "meaning": "a long straight mark drawn on the ground as a boundary",
            "example": "Don't let the other side drag your team over the white line!",
            "hint": "Also: ground mark"
          },
          {
            "num": 7,
            "word": "win",
            "pos": "v.",
            "meaning": "to beat the other side and come out on top",
            "example": "Both sides pulled hard, eager to win the funny contest!",
            "hint": "Opp: lose"
          },
          {
            "num": 8,
            "word": "fast",
            "pos": "adv.",
            "meaning": "at a quick speed",
            "example": "Suddenly the rope zoomed fast when the front player slipped!",
            "hint": "Syn: quickly / Opp: slowly"
          },
          {
            "num": 9,
            "word": "slip",
            "pos": "v.",
            "meaning": "to accidentally slide your feet and lose your balance",
            "example": "Watch out for damp grass so your sneakers don't slip!",
            "hint": "Also: slide by accident"
          },
          {
            "num": 10,
            "word": "go off",
            "pos": "phr.",
            "meaning": "to step or slide out past the edge of a mark or path",
            "example": "Oops! When they slipped, their feet went right off the line!",
            "hint": "Also: stray away"
          },
          {
            "num": 11,
            "word": "lose",
            "pos": "v.",
            "meaning": "to not win a game or match",
            "example": "Even when you lose a silly tug-of-war, laughing together is the best part!",
            "hint": "Opp: win"
          },
          {
            "num": 12,
            "word": "fall",
            "pos": "v.",
            "meaning": "to tumble down onto the grass or ground",
            "example": "Plop! The whole team tumbled backward to fall into a giggling pile!",
            "hint": "Also: drop down"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "field trip",
            "type": "Direct",
            "context": "On Friday, our class boarded a yellow bus for a fun <u>field trip</u>.",
            "prompt": "What is a <u>field trip</u>?",
            "choices": [
              "A rainy day spent taking a math test",
              "A painted white stripe on grass",
              "A special school trip away from the classroom to learn or play",
              "A long thick rope tied in a knot"
            ],
            "ans": "C",
            "clue": "Going out with your class to explore or have fun day!"
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "tug-of-war",
            "type": "Paraphrase",
            "context": "Blue Team and Red Team lined up on each side of the rope for <u>tug-of-war</u>.",
            "prompt": "How do you play <u>tug-of-war</u>?",
            "choices": [
              "Teams paint big pictures on long paper.",
              "Kids hide behind trees while one person counts.",
              "Players bounce a small ball over a tall net.",
              "Two teams pull opposite ends of a rope across a center line."
            ],
            "ans": "D",
            "clue": "'Tug' means pull—two teams pulling one long rope!"
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "pull",
            "type": "Opposite",
            "context": "Our coach shouted, 'Grip tight and <u>pull</u> together on three!'",
            "prompt": "Which word means the OPPOSITE of <u>pull</u>?",
            "choices": [
              "fall",
              "push",
              "slip",
              "tug"
            ],
            "ans": "B",
            "clue": "Dragging toward yourself vs. shoving away!"
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "team",
            "type": "Blank",
            "context": "Working together as one strong _____ makes tug-of-war much more fun!",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "rope",
              "team",
              "fast",
              "line"
            ],
            "ans": "B",
            "clue": "A group of players on the same side."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "rope",
            "type": "Blank",
            "context": "Both teams gripped the thick, heavy _____ tightly before the whistle blew.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "rope",
              "field trip",
              "slip",
              "line"
            ],
            "ans": "A",
            "clue": "The long, strong braided cord pulled in tug-of-war."
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "line",
            "type": "Paraphrase",
            "context": "If the red ribbon crosses the chalk <u>line</u>, the game is over!",
            "prompt": "What is the <u>line</u> in tug-of-war?",
            "choices": [
              "A silly joke told on a school bus",
              "A soft shoe worn on grass",
              "A straight mark on the ground showing the winning boundary",
              "A cold bottle of water for players"
            ],
            "ans": "C",
            "clue": "The center stripe marked on the grass!"
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "win",
            "type": "Opposite",
            "context": "We hoped to <u>win</u> the tug-of-war, even when our shoes slipped!",
            "prompt": "Which word means the OPPOSITE of <u>win</u>?",
            "choices": [
              "pull",
              "cheer",
              "slip",
              "lose"
            ],
            "ans": "D",
            "clue": "Finishing first vs. being beaten in a game."
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "fast",
            "type": "Synonym",
            "context": "The red ribbon moved super <u>fast</u> toward the chalk line!",
            "prompt": "What is another word for <u>fast</u>?",
            "choices": [
              "quietly",
              "quickly",
              "softly",
              "slowly"
            ],
            "ans": "B",
            "clue": "Moving with lots of speed!"
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "slip",
            "type": "Inference",
            "context": "When Tim's shoes hit wet mud, his feet began to <u>slip</u> out from under him!",
            "prompt": "What happens when you <u>slip</u>?",
            "choices": [
              "Your feet slide and you almost lose your balance.",
              "You tie a neat double knot in your laces.",
              "You jump straight over a tall fence.",
              "You win a shiny gold ribbon."
            ],
            "ans": "A",
            "clue": "Like stepping on a wet floor or slippery grass!"
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "go off",
            "type": "Paraphrase",
            "context": "Stay steady on the field and try not to <u>go off</u> the grassy path.",
            "prompt": "What does <u>go off</u> mean here?",
            "choices": [
              "To hold onto a rope with two hands",
              "To paint a bright yellow sign",
              "To sit quietly on a wooden bench",
              "To move away from or step past the edge"
            ],
            "ans": "D",
            "clue": "Stepping or sliding outside the set path or mark!"
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "lose",
            "type": "Blank",
            "context": "We did not mind if we happened to _____ because everyone was laughing so hard!",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "pull",
              "team",
              "lose",
              "rope"
            ],
            "ans": "C",
            "clue": "The opposite of winning."
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "fall",
            "type": "Paraphrase",
            "context": "When the other team let go, everyone started to <u>fall</u> onto the soft grass!",
            "prompt": "When players <u>fall</u> onto the grass, they ---.",
            "choices": [
              "tumble down to the ground",
              "climb high up an oak tree",
              "stand tall in a straight line",
              "run fast around the track"
            ],
            "ans": "A",
            "clue": "Dropping down onto the soft lawn!"
          }
        ],
        "logVol": "BR100-L2 U13"
      },
      {
        "num": 14,
        "id": "u14",
        "title": "Super Animals",
        "theme": "peach",
        "intro": "Meet amazing real animals and magical storybook creatures!",
        "words": [
          {
            "num": 1,
            "word": "sharp",
            "pos": "adj.",
            "meaning": "having a thin cutting edge or pointy tip",
            "example": "Storybook dragons have gleaming, sharp claws and teeth.",
            "hint": "Opp: dull"
          },
          {
            "num": 2,
            "word": "world",
            "pos": "n.",
            "meaning": "the whole Earth and all the places and people on it",
            "example": "People all around the world love telling stories about magical creatures!",
            "hint": "Also: Earth / globe"
          },
          {
            "num": 3,
            "word": "breathe",
            "pos": "v.",
            "meaning": "to pull air in and push air out through your nose or mouth",
            "example": "In fairy tales, mighty dragons breathe bright golden fire!",
            "hint": "Also: inhale / blow out"
          },
          {
            "num": 4,
            "word": "real",
            "pos": "adj.",
            "meaning": "actually living or existing in life, not pretend",
            "example": "Lions and fish are real, while dragons and mermaids live only in stories.",
            "hint": "Opp: pretend / fake"
          },
          {
            "num": 5,
            "word": "horn",
            "pos": "n.",
            "meaning": "a hard pointed part growing on an animal's head",
            "example": "A unicorn in stories has one glowing spiral horn on its forehead.",
            "hint": "Also: pointed head spike"
          },
          {
            "num": 6,
            "word": "dragon",
            "pos": "n.",
            "meaning": "a giant pretend lizard with wings that breathes fire in legends",
            "example": "The huge green dragon flapped its wings above the castle tower.",
            "hint": "Also: mythical beast"
          },
          {
            "num": 7,
            "word": "mane",
            "pos": "n.",
            "meaning": "long flowing hair along a horse's or lion's neck",
            "example": "A white unicorn has a silky, sparkling mane flowing down its neck.",
            "hint": "Also: neck hair"
          },
          {
            "num": 8,
            "word": "tail",
            "pos": "n.",
            "meaning": "the long back part on a fish, mermaid, or animal",
            "example": "A storybook mermaid swims swiftly with her shimmering fish tail!",
            "hint": "Also: swimming fin end"
          },
          {
            "num": 9,
            "word": "magic",
            "pos": "n.",
            "meaning": "pretend wonder power that makes impossible things happen",
            "example": "Fairy-tale creatures use special magic to fly or grant wishes.",
            "hint": "Also: wizard power"
          },
          {
            "num": 10,
            "word": "voice",
            "pos": "n.",
            "meaning": "the sound you make with your throat when talking or singing",
            "example": "Legends say a mermaid sings with a sweet, gentle voice.",
            "hint": "Also: singing sound"
          },
          {
            "num": 11,
            "word": "mermaid",
            "pos": "n.",
            "meaning": "a pretend sea creature that is half human and half fish",
            "example": "The storybook mermaid sat on a rock combing her hair above the waves.",
            "hint": "Also: half-fish legend"
          },
          {
            "num": 12,
            "word": "amazing",
            "pos": "adj.",
            "meaning": "so wonderful and surprising that it makes you say 'Wow!'",
            "example": "Both real wildlife and storybook beasts are truly amazing!",
            "hint": "Syn: wonderful"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "sharp",
            "type": "Opposite",
            "context": "A fierce dragon in legends breathes fire and has <u>sharp</u> teeth.",
            "prompt": "Which word means the OPPOSITE of <u>sharp</u>?",
            "choices": [
              "pointy",
              "real",
              "amazing",
              "dull"
            ],
            "ans": "D",
            "clue": "Able to poke or cut vs. blunt and flat!"
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "world",
            "type": "Paraphrase",
            "context": "Legends of dragons and mermaids exist in countries across the <u>world</u>.",
            "prompt": "What is the <u>world</u>?",
            "choices": [
              "The entire Earth and all its lands",
              "A single tiny pond in a backyard",
              "One colorful scale on a fish tail",
              "A sharp horn on a unicorn"
            ],
            "ans": "A",
            "clue": "Our whole planet Earth!"
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "breathe",
            "type": "Blank",
            "context": "People need clean air to _____, while storybook dragons blow out fire!",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "magic",
              "breathe",
              "horn",
              "real"
            ],
            "ans": "B",
            "clue": "Taking air into your lungs and blowing it out."
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "real",
            "type": "Opposite",
            "context": "Unicorns are fun to draw, yet they are pretend rather than <u>real</u>.",
            "prompt": "Which word means the OPPOSITE of <u>real</u>?",
            "choices": [
              "true",
              "sharp",
              "fake",
              "amazing"
            ],
            "ans": "C",
            "clue": "Actually existing vs. made-up or pretend!"
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "horn",
            "type": "Paraphrase",
            "context": "People imagine a unicorn as a white horse with one shiny <u>horn</u>.",
            "prompt": "Where does an animal's <u>horn</u> grow?",
            "choices": [
              "Under its front paws",
              "Inside its swimming fins",
              "On its head",
              "At the tip of its tail"
            ],
            "ans": "C",
            "clue": "Rhinos, bulls, and storybook unicorns have one on their head!"
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "dragon",
            "type": "Direct",
            "context": "In old legends, a giant winged <u>dragon</u> guards piles of gold.",
            "prompt": "What is a <u>dragon</u>?",
            "choices": [
              "A small real frog from a pond",
              "A bright coral shell on a beach",
              "A tiny insect with six legs",
              "A giant pretend winged reptile from legends"
            ],
            "ans": "D",
            "clue": "A famous fire-breathing winged creature from stories!"
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "mane",
            "type": "Blank",
            "context": "The magical horse shook its shimmering white _____ in the breeze.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "world",
              "mane",
              "breathe",
              "voice"
            ],
            "ans": "B",
            "clue": "Long silky hair running along the neck of a horse or lion."
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "tail",
            "type": "Paraphrase",
            "context": "Instead of legs, a mermaid has a sparkling blue <u>tail</u>.",
            "prompt": "What helps a mermaid swim in fairy tales?",
            "choices": [
              "A sharp metal horn",
              "A thick wooden cane",
              "Her shimmering fish tail",
              "A heavy pair of boots"
            ],
            "ans": "C",
            "clue": "The scaly back fin part of a fish or mermaid!"
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "magic",
            "type": "Inference",
            "context": "Because unicorns only live in fairy tales, people say their horns hold <u>magic</u>.",
            "prompt": "What does <u>magic</u> do in stories?",
            "choices": [
              "Makes impossible, wondrous things happen",
              "Sweeps dust off a classroom floor",
              "Cooks black bean burgers in a pan",
              "Teaches math with a pocket calculator"
            ],
            "ans": "A",
            "clue": "Wondrous storybook power!"
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "voice",
            "type": "Blank",
            "context": "Sailors in old tales listened to the mermaid's soft, musical _____.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "mane",
              "dragon",
              "horn",
              "voice"
            ],
            "ans": "D",
            "clue": "The sound someone makes when speaking or singing."
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "mermaid",
            "type": "Paraphrase",
            "context": "A <u>mermaid</u> swims deep underwater with a shiny fish tail.",
            "prompt": "What is a <u>mermaid</u>?",
            "choices": [
              "A real whale that jumps out of the ocean",
              "A pretend sea creature that is half person and half fish",
              "A fire-breathing beast in a dark cave",
              "A snowy mountain with tall trees"
            ],
            "ans": "B",
            "clue": "Half human on top, shimmering fish tail below!"
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "amazing",
            "type": "Synonym",
            "context": "Seeing whales leap out of the real ocean is just as <u>amazing</u> as a fairy tale!",
            "prompt": "What is another word for <u>amazing</u>?",
            "choices": [
              "wonderful",
              "dull",
              "boring",
              "sleepy"
            ],
            "ans": "A",
            "clue": "Awesome and full of wonder!"
          }
        ],
        "logVol": "BR100-L2 U14"
      },
      {
        "num": 15,
        "id": "u15",
        "title": "A Change for the Better",
        "theme": "mint",
        "intro": "Watch a tricky wizard learn to use magic to help his town!",
        "words": [
          {
            "num": 1,
            "word": "steal",
            "pos": "v.",
            "meaning": "to take something that belongs to someone else without asking",
            "example": "At first, the naughty wizard tried to steal apples from the market!",
            "hint": "Also: take unfairly"
          },
          {
            "num": 2,
            "word": "town",
            "pos": "n.",
            "meaning": "a community with houses, shops, and streets, smaller than a city",
            "example": "Everyone in the friendly little town knew each other by name.",
            "hint": "Also: village / community"
          },
          {
            "num": 3,
            "word": "scare",
            "pos": "v.",
            "meaning": "to make someone feel frightened or startled",
            "example": "The wizard used to play spooky tricks to scare the neighbors.",
            "hint": "Syn: frighten"
          },
          {
            "num": 4,
            "word": "people",
            "pos": "n.",
            "meaning": "men, women, and children living together in a place",
            "example": "Soon, the kind wizard wanted to make the people in town smile.",
            "hint": "Also: folks / neighbors"
          },
          {
            "num": 5,
            "word": "wizard",
            "pos": "n.",
            "meaning": "a storybook person who knows how to cast magic spells",
            "example": "The tall wizard waved his wooden staff and turned rocks into flowers!",
            "hint": "Also: magic caster"
          },
          {
            "num": 6,
            "word": "move",
            "pos": "v.",
            "meaning": "to shift or carry something from one place to another",
            "example": "The heavy boulder blocked the road, and no one could move it alone.",
            "hint": "Also: shift"
          },
          {
            "num": 7,
            "word": "change",
            "pos": "v.",
            "meaning": "to become different or make something turn into a new form",
            "example": "The grumpy wizard decided to change his ways and become kind!",
            "hint": "Also: transform"
          },
          {
            "num": 8,
            "word": "Saturday",
            "pos": "n.",
            "meaning": "the sixth day of the week, right between Friday and Sunday",
            "example": "Every Saturday, the neighbors hold a cheerful market in the town square.",
            "hint": "Also: weekend day"
          },
          {
            "num": 9,
            "word": "cane",
            "pos": "n.",
            "meaning": "a sturdy stick that helps someone keep balance while walking",
            "example": "Grandpa tapped his smooth wooden cane along the stone lane.",
            "hint": "Also: walking stick"
          },
          {
            "num": 10,
            "word": "pick up",
            "pos": "phr.",
            "meaning": "to lift something up from the ground",
            "example": "The wizard hurried over to pick up Grandpa's dropped apples.",
            "hint": "Opp: put down"
          },
          {
            "num": 11,
            "word": "stone",
            "pos": "n.",
            "meaning": "a hard rock lying on the ground or road",
            "example": "Watch your step so you don't trip over a loose stone on the path!",
            "hint": "Syn: rock"
          },
          {
            "num": 12,
            "word": "need",
            "pos": "v.",
            "meaning": "to require something important that you cannot do without",
            "example": "Whenever the neighbors need a hand, the kind wizard happily helps!",
            "hint": "Also: require"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "steal",
            "type": "Inference",
            "context": "The townspeople were upset when a sneaky thief tried to <u>steal</u> fresh bread.",
            "prompt": "When someone <u>steals</u> something, they ---.",
            "choices": [
              "take what is not theirs without permission",
              "bake extra muffins to share",
              "sweep the sidewalk cleanly",
              "pay fairly with shiny coins"
            ],
            "ans": "A",
            "clue": "Taking someone else's things without asking!"
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "town",
            "type": "Paraphrase",
            "context": "The wizard lived in a tall tower on the edge of a small <u>town</u>.",
            "prompt": "What is a <u>town</u>?",
            "choices": [
              "A place with houses, shops, and neighbors",
              "A day right before Sunday",
              "A gray rock lying on a road",
              "A wooden walking stick for hiking"
            ],
            "ans": "A",
            "clue": "Smaller than a big city, with homes and shops."
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "scare",
            "type": "Synonym",
            "context": "Booming thunder spells used to <u>scare</u> everyone on the street!",
            "prompt": "What is another word for <u>scare</u>?",
            "choices": [
              "cheer",
              "frighten",
              "help",
              "heal"
            ],
            "ans": "B",
            "clue": "Making people jump in fright!"
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "people",
            "type": "Blank",
            "context": "When the wizard started helping instead of tricking, all the _____ cheered!",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "stone",
              "Saturday",
              "cane",
              "people"
            ],
            "ans": "D",
            "clue": "The neighbors and townsfolk living there."
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "wizard",
            "type": "Direct",
            "context": "With a pointed hat and twinkling eyes, the <u>wizard</u> cast a helpful spell.",
            "prompt": "Who is a <u>wizard</u>?",
            "choices": [
              "A nurse working at a clinic",
              "A swimmer racing in a blue pool",
              "A farmer who grows carrots and beans",
              "A storybook character who performs magic spells"
            ],
            "ans": "D",
            "clue": "A magical character with a wand, hat, or staff!"
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "move",
            "type": "Paraphrase",
            "context": "The wizard used gentle magic to <u>move</u> the giant rock out of the way.",
            "prompt": "What does <u>move</u> mean here?",
            "choices": [
              "To shift something to a different spot",
              "To break a cane into two halves",
              "To hide inside a dark cave",
              "To sleep until afternoon"
            ],
            "ans": "A",
            "clue": "Shifting something from one spot to another!"
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "change",
            "type": "Inference",
            "context": "After seeing how happy kindness made everyone, the wizard chose to <u>change</u>.",
            "prompt": "When a person <u>changes</u> for the better, they ---.",
            "choices": [
              "never talk to anyone again",
              "throw rocks onto the path",
              "become kinder and act in a new, better way",
              "stay grumpy and keep doing bad tricks"
            ],
            "ans": "C",
            "clue": "Turning into something different and better!"
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "Saturday",
            "type": "Paraphrase",
            "context": "On <u>Saturday</u> morning, kids don't have school and visit the town park.",
            "prompt": "When is <u>Saturday</u>?",
            "choices": [
              "The middle day of a busy school week",
              "The coldest season of the year",
              "The first day of the weekend, after Friday",
              "A magic wand made of wood"
            ],
            "ans": "C",
            "clue": "Friday → ___ → Sunday!"
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "cane",
            "type": "Blank",
            "context": "The gentle grandfather leaned on his wooden _____ as he walked to the market.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "town",
              "cane",
              "wizard",
              "steal"
            ],
            "ans": "B",
            "clue": "A helpful walking stick held in one hand."
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "pick up",
            "type": "Opposite",
            "context": "Kind neighbors bent down to <u>pick up</u> the fallen fruit.",
            "prompt": "Which phrase means the OPPOSITE of <u>pick up</u>?",
            "choices": [
              "look for",
              "come from",
              "go up",
              "put down"
            ],
            "ans": "D",
            "clue": "Lifting off the ground vs. setting back down!"
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "stone",
            "type": "Synonym",
            "context": "The helpful wizard cleared every bumpy <u>stone</u> off the narrow road.",
            "prompt": "What is another word for a <u>stone</u>?",
            "choices": [
              "cloud",
              "rock",
              "leaf",
              "cane"
            ],
            "ans": "B",
            "clue": "A hard little piece of rock!"
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "need",
            "type": "Blank",
            "context": "That basket is much too heavy for one person—you _____ a friend to help carry it!",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "scare",
              "stone",
              "need",
              "steal"
            ],
            "ans": "C",
            "clue": "Requiring help or something necessary."
          }
        ],
        "logVol": "BR100-L2 U15"
      },
      {
        "num": 16,
        "id": "u16",
        "title": "Our Friend",
        "theme": "lavender",
        "intro": "Look up at the glowing night sky and learn cool facts about the Moon!",
        "words": [
          {
            "num": 1,
            "word": "Moon",
            "pos": "n.",
            "meaning": "the bright round neighbor in space that circles Earth",
            "example": "At night, our bright friend the Moon lights up the dark sky!",
            "hint": "Also: Earth's satellite"
          },
          {
            "num": 2,
            "word": "gray",
            "pos": "adj.",
            "meaning": "a color made by mixing black and white, like dusty rocks",
            "example": "Up close, the dusty surface of the Moon looks dusty gray.",
            "hint": "Also: silver-ash color"
          },
          {
            "num": 3,
            "word": "Earth",
            "pos": "n.",
            "meaning": "the blue and green planet where we all live",
            "example": "Seen from space, planet Earth glows with blue oceans and white clouds.",
            "hint": "Also: our planet"
          },
          {
            "num": 4,
            "word": "always",
            "pos": "adv.",
            "meaning": "every single time; without ever stopping",
            "example": "Even when clouds hide it, the Moon is always circling up there!",
            "hint": "Opp: never"
          },
          {
            "num": 5,
            "word": "letter",
            "pos": "n.",
            "meaning": "a written symbol of the alphabet, like C or D",
            "example": "Sometimes the glowing crescent Moon curves just like the letter C!",
            "hint": "Also: alphabet symbol"
          },
          {
            "num": 6,
            "word": "half",
            "pos": "n.",
            "meaning": "one of two equal parts of a whole",
            "example": "Tonight we can see just half of the bright round Moon!",
            "hint": "Also: 1/2 of a whole"
          },
          {
            "num": 7,
            "word": "space",
            "pos": "n.",
            "meaning": "the vast dark sky far beyond Earth's air where planets and stars float",
            "example": "Rockets blast off past the clouds into quiet outer space.",
            "hint": "Also: outer sky"
          },
          {
            "num": 8,
            "word": "around",
            "pos": "prep.",
            "meaning": "moving in a circle on all sides of something",
            "example": "The Moon moves smoothly around Earth again and again.",
            "hint": "Also: circling"
          },
          {
            "num": 9,
            "word": "deep",
            "pos": "adj.",
            "meaning": "going far down from the top surface",
            "example": "Big space rocks crashed long ago and left deep craters on the Moon!",
            "hint": "Opp: shallow"
          },
          {
            "num": 10,
            "word": "hit",
            "pos": "v.",
            "meaning": "to strike or crash hard against something",
            "example": "Long ago, flying space rocks hit the Moon and left round pits.",
            "hint": "Syn: strike"
          },
          {
            "num": 11,
            "word": "hole",
            "pos": "n.",
            "meaning": "an empty pit or hollow dip in a surface",
            "example": "Each giant space rock left a round crater hole in the gray dust.",
            "hint": "Also: crater pit"
          },
          {
            "num": 12,
            "word": "look up",
            "pos": "phr.",
            "meaning": "to tilt your head and gaze toward the sky above",
            "example": "Step outside tonight and look up to wave hello to our Moon!",
            "hint": "Opp: look down"
          }
        ],
        "questions": [
          {
            "id": "Q1",
            "q": 1,
            "word": "Moon",
            "type": "Paraphrase",
            "context": "The <u>Moon</u> travels in a big circle around Earth every month.",
            "prompt": "What is the <u>Moon</u>?",
            "choices": [
              "The bright rocky body in space that circles Earth",
              "A flat white cloud floating low",
              "A giant hot star at the center of our solar system",
              "A deep blue ocean full of sharks"
            ],
            "ans": "A",
            "clue": "Look up at night to see our glowing neighbor in space!"
          },
          {
            "id": "Q2",
            "q": 2,
            "word": "gray",
            "type": "Blank",
            "context": "Astronaut footprints show clearly in the soft, dusty _____ moon dirt.",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "around",
              "gray",
              "always",
              "hit"
            ],
            "ans": "B",
            "clue": "The pale color between black and white!"
          },
          {
            "id": "Q3",
            "q": 3,
            "word": "Earth",
            "type": "Direct",
            "context": "All people, animals, and plants share a home on planet <u>Earth</u>.",
            "prompt": "What is <u>Earth</u>?",
            "choices": [
              "The planet in space where we live",
              "A deep round crater on a rock",
              "A shiny letter in the alphabet",
              "A bright telescope on a roof"
            ],
            "ans": "A",
            "clue": "Our very own blue-and-green home planet!"
          },
          {
            "id": "Q4",
            "q": 4,
            "word": "always",
            "type": "Opposite",
            "context": "The Moon <u>always</u> stays near Earth like a loyal friend in space.",
            "prompt": "Which word means the OPPOSITE of <u>always</u>?",
            "choices": [
              "around",
              "forever",
              "deep",
              "never"
            ],
            "ans": "D",
            "clue": "Every single time vs. not even once!"
          },
          {
            "id": "Q5",
            "q": 5,
            "word": "letter",
            "type": "Inference",
            "context": "When only a thin slice of Moon shines, it looks like the curved <u>letter</u> C.",
            "prompt": "Which of these is a <u>letter</u>?",
            "choices": [
              "gray",
              "C",
              "9",
              "hole"
            ],
            "ans": "B",
            "clue": "A, B, C, D are symbols of the alphabet!"
          },
          {
            "id": "Q6",
            "q": 6,
            "word": "half",
            "type": "Paraphrase",
            "context": "When the Moon looks like a glowing letter D, we see one <u>half</u> of it lit.",
            "prompt": "What is <u>half</u> of something?",
            "choices": [
              "The whole thing doubled twice",
              "One of two equal parts",
              "Zero pieces left over",
              "Ten tiny crumbs"
            ],
            "ans": "B",
            "clue": "Cut a round pie straight down the middle into two equal pieces!"
          },
          {
            "id": "Q7",
            "q": 7,
            "word": "space",
            "type": "Blank",
            "context": "No wind blows in outer _____, so astronauts' footprints stay for millions of years!",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "hole",
              "half",
              "space",
              "letter"
            ],
            "ans": "C",
            "clue": "The giant starry area beyond Earth's sky."
          },
          {
            "id": "Q8",
            "q": 8,
            "word": "around",
            "type": "Paraphrase",
            "context": "Our Moon orbits <u>around</u> our planet like a steady companion.",
            "prompt": "When the Moon moves <u>around</u> Earth, it ---.",
            "choices": [
              "stops forever behind one mountain",
              "hides inside a deep tunnel",
              "travels in a big circle all the way about Earth",
              "crashes straight into the ocean"
            ],
            "ans": "C",
            "clue": "Going in a full circle about something!"
          },
          {
            "id": "Q9",
            "q": 9,
            "word": "deep",
            "type": "Opposite",
            "context": "Some round craters on the Moon are very wide and <u>deep</u>.",
            "prompt": "Which word means the OPPOSITE of <u>deep</u>?",
            "choices": [
              "tall",
              "gray",
              "always",
              "shallow"
            ],
            "ans": "D",
            "clue": "Going far down vs. staying near the surface!"
          },
          {
            "id": "Q10",
            "q": 10,
            "word": "hit",
            "type": "Synonym",
            "context": "Fast-moving rocks from space <u>hit</u> the Moon's surface long ago.",
            "prompt": "What is another word for <u>hit</u> here?",
            "choices": [
              "struck",
              "circled",
              "looked",
              "glowed"
            ],
            "ans": "A",
            "clue": "Crashing or banging hard into a surface!"
          },
          {
            "id": "Q11",
            "q": 11,
            "word": "hole",
            "type": "Blank",
            "context": "Look through a telescope and you can spot each big round crater _____ on the Moon!",
            "prompt": "Choose the best word to fill in the blank.",
            "choices": [
              "Earth",
              "letter",
              "gray",
              "hole"
            ],
            "ans": "D",
            "clue": "A round pit or hollow dip in the Moon's surface."
          },
          {
            "id": "Q12",
            "q": 12,
            "word": "look up",
            "type": "Opposite",
            "context": "Tonight the sky is clear, so let's <u>look up</u> at the glowing Moon!",
            "prompt": "Which phrase means the OPPOSITE of <u>look up</u>?",
            "choices": [
              "go up",
              "pick up",
              "look down",
              "look for"
            ],
            "ans": "C",
            "clue": "Gazing up at the sky vs. glancing at your shoes!"
          }
        ],
        "logVol": "BR100-L2 U16"
      }
    ]
  }
];
