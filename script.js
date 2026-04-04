/* ═══════════════════════════════════════════════════════════
   MANGA ARCHIVES — script.js
   Real manga data, star ratings, reviews, modal, filters
   ═══════════════════════════════════════════════════════════ */

'use strict';

// ── MANGA DATABASE ──────────────────────────────────────────
const MANGA_DB = [
  // ── YOUR PICKS ──
  {
    id: 'berserk',
    title: 'Berserk',
    author: 'Kentaro Miura',
    year: 1989,
    volumes: 41,
    status: 'Continuing (Studio)',
    categories: ['dark', 'seinen'],
    cover: 'https://i.pinimg.com/originals/bc/a4/33/bca43380ff24e8527e665a5407a99ce2.jpg',
    synopsis: 'Guts, a lone mercenary, travels a dark medieval-fantasy world with his massive sword. Haunted by a demonic Brand, he fights supernatural enemies while pursuing Griffith — his former ally turned god-like being — who sacrificed their comrades for power. Berserk is the defining dark fantasy manga: brutal, heartbreaking, and achingly beautiful in its panel work.',
    editorial: 'Miura\'s linework is unlike anything else in the medium. Single pages took weeks. The Eclipse arc remains the most harrowing sequence in manga history. This is the ceiling.',
    editorRating: 5,
  },
  {
    id: 'vinland-saga',
    title: 'Vinland Saga',
    author: 'Makoto Yukimura',
    year: 2005,
    volumes: 27,
    status: 'Ongoing',
    categories: ['seinen', 'classic'],
    cover: 'https://tse1.mm.bing.net/th/id/OIP.RuDi3LfIKtjeRBTweQFCUQHaKl?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Young Thorfinn witnesses his father\'s murder and dedicates his life to revenge, serving the killer as a mercenary in 11th-century Viking-age Europe. What begins as a revenge thriller evolves into a profound meditation on violence, manhood, faith, and what it truly means to be a warrior. The second arc is one of the greatest pacifist stories ever told.',
    editorial: 'Yukimura commits fully to his thesis — war is not glory — and earns every emotional beat. The Farmland arc is patience rewarded beyond imagination.',
    editorRating: 5,
  },
  {
    id: 'chainsaw-man',
    title: 'Chainsaw Man',
    author: 'Tatsuki Fujimoto',
    year: 2018,
    volumes: 17,
    status: 'Ongoing (Part 2)',
    categories: ['dark', 'shonen'],
    cover: 'https://tse4.mm.bing.net/th/id/OIP.-5_HX9y5Q72VvIq2hVaS8QHaLo?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Denji, a broke kid merged with a chainsaw devil, becomes a devil hunter for the government — then gets pulled into conspiracies that rewrite the rules of his world. Fujimoto weaponizes reader expectations as a tool: every time you think you understand the story, he chainsaws through it. Part 2 pushes even further into genre deconstruction.',
    editorial: 'Cinema-brained and genuinely funny before it devastates you. Fujimoto is the most formally adventurous mangaka working today. Mandatory reading.',
    editorRating: 5,
  },
  {
    id: 'dungeon-meshi',
    title: 'Dungeon Meshi',
    author: 'Ryoko Kui',
    year: 2014,
    volumes: 14,
    status: 'Complete',
    categories: ['isekai', 'seinen'],
    cover: 'https://tse4.mm.bing.net/th/id/OIP.Etr7nzXMwnW5Me2CB7XDnQHaJK?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'After his sister is devoured by a dragon, Laios leads his party deeper into a dungeon — cooking and eating the monsters they defeat to survive. What sounds like a gimmick becomes the most thoughtful worldbuilding in the genre. Kui uses food to explore ecology, culture, identity, and trauma with unusual grace.',
    editorial: 'The most complete manga of the 2010s. Every chapter does at least three things: feeds you, teaches you something, and advances character. Kui\'s economy of storytelling is extraordinary.',
    editorRating: 5,
  },
  {
    id: 'jujutsu-kaisen',
    title: 'Jujutsu Kaisen',
    author: 'Gege Akutami',
    year: 2018,
    volumes: 26,
    status: 'Complete',
    categories: ['shonen'],
    cover: 'https://tse3.mm.bing.net/th/id/OIP.k4TdnAta_aOIOfEC4v2g5AHaLR?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'High school student Yuji Itadori swallows a cursed finger of the world\'s most dangerous entity to save a friend and becomes host to a demon king. The story escalates relentlessly through increasingly unhinged battles, betrayals, and deaths that Akutami dishes out without remorse. An action manga that took the premise of stakes seriously.',
    editorial: 'Akutami refuses to protect anyone. The Shibuya Incident arc broke readers and proved shonen can carry genuine tragedy without retreating.',
    editorRating: 4,
  },
  {
    id: 'vagabond',
    title: 'Vagabond',
    author: 'Takehiko Inoue',
    year: 1998,
    volumes: 37,
    status: 'Hiatus (2015)',
    categories: ['seinen', 'classic'],
    cover: 'https://vignette.wikia.nocookie.net/vagabond/images/4/4c/Vagabond_-_Volume_1.png/revision/latest?cb=20131125041200',
    synopsis: 'A fictionalized account of Miyamoto Musashi, Japan\'s most legendary swordsman, and his lifelong pursuit of "the way of the sword." Inoue\'s brushwork is among the finest ever committed to manga pages. The battle sequences feel like woodblock prints come alive; the quieter scenes are deeply meditative. The hiatus since 2015 remains the medium\'s great open wound.',
    editorial: 'The greatest sports manga ever made, somehow also the greatest samurai manga ever made. Inoue\'s art alone warrants its place in any serious collection.',
    editorRating: 5,
  },
  {
    id: 'oyasumi-punpun',
    title: 'Oyasumi Punpun',
    author: 'Inio Asano',
    year: 2007,
    volumes: 13,
    status: 'Complete',
    categories: ['dark', 'seinen'],
    cover: 'https://tse4.mm.bing.net/th/id/OIP.helkFAmw9lsx90uznGlEsAHaKp?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'A coming-of-age story following Punpun Punyama — depicted as a childlike bird doodle — from childhood through a fractured adulthood. Deceptively cute in presentation, devastating in content. Asano charts depression, obsessive love, family dysfunction, and the way our earliest wounds follow us into every relationship. It will sit with you for years.',
    editorial: 'The most honest manga ever made about how people destroy themselves and each other in slow motion. Not recommended for bad mental health days. Essential reading for everyone else.',
    editorRating: 5,
  },
  {
    id: 'one-piece',
    title: 'One Piece',
    author: 'Eiichiro Oda',
    year: 1997,
    volumes: 108,
    status: 'Ongoing',
    categories: ['shonen', 'classic'],
    cover: 'https://tse1.mm.bing.net/th/id/OIP.HTv0LVwTZ33SGhtdWQSEuAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Monkey D. Luffy and his crew sail the Grand Line seeking the legendary treasure One Piece and the title of King of the Pirates. Twenty-seven years and counting, Oda\'s sprawling adventure manga remains one of the best-selling publications in history. Its worldbuilding is unrivaled; its emotional payoffs — earned over hundreds of chapters — hit harder than almost anything in the medium.',
    editorial: 'Absurd in scale, miraculous in coherence. Oda plants seeds in chapter 1 that bloom in chapter 900. Marineford arc is peak shonen. Wano is peak spectacle. The whole thing defies comprehension.',
    editorRating: 5,
  },
  {
    id: 'blue-period',
    title: 'Blue Period',
    author: 'Tsubasa Yamaguchi',
    year: 2017,
    volumes: 16,
    status: 'Ongoing',
    categories: ['seinen'],
    cover: 'https://tse4.mm.bing.net/th/id/OIP.xQntI8G2y2nAwX64W99yPQHaKj?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Yatora Yaguchi, a popular but hollow high schooler, discovers painting and becomes obsessed with earning a spot at Tokyo University of the Arts — one of Japan\'s most competitive art schools. A rare manga about creative obsession, artistic theory, and what it costs to pursue something you love with full seriousness. Genuinely teaches you to see differently.',
    editorial: 'The best manga about making art. Yamaguchi communicates the feeling of a painting clicking — or failing — with uncomfortable accuracy. Required reading for anyone creative.',
    editorRating: 4,
  },
  {
    id: 'monster',
    title: 'Monster',
    author: 'Naoki Urasawa',
    year: 1994,
    volumes: 18,
    status: 'Complete',
    categories: ['seinen', 'classic'],
    cover: 'https://tse4.mm.bing.net/th/id/OIP.cjRE3yVo4agpRi4ZNI1yHgHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Dr. Kenzo Tenma, a brilliant Japanese surgeon in Germany, saves a boy\'s life over a politician\'s — a moral decision that destroys his career. Years later, that same boy has grown into a serial killer. Urasawa\'s psychological thriller is meticulously plotted, morally serious, and features one of manga\'s greatest antagonists.',
    editorial: 'Urasawa\'s pacing is surgical. Every chapter earns its tension. Johan Liebert is the most terrifying villain in manga precisely because you never quite understand him. Absolute must-read.',
    editorRating: 5,
  },
  {
    id: 'pluto',
    title: 'Pluto',
    author: 'Naoki Urasawa',
    year: 2003,
    volumes: 8,
    status: 'Complete',
    categories: ['seinen', 'classic'],
    cover: 'https://tse3.mm.bing.net/th/id/OIP.5I2_rl74QAR5DdHGYkUi4AHaKW?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'A reimagining of Osamu Tezuka\'s Astro Boy arc through an adult lens. The world\'s most powerful robots are being murdered one by one. Detective robot Gesicht investigates, uncovering a conspiracy that forces him — and us — to confront what separates humanity from machine, and whether robots can truly suffer. Eight volumes of perfect storytelling.',
    editorial: 'The most efficient manga ever made. Eight volumes that cover more emotional and thematic ground than most fifty-volume series. Urasawa at his most focused.',
    editorRating: 5,
  },
  {
    id: 'mushishi',
    title: 'Mushishi',
    author: 'Yuki Urushibara',
    year: 1999,
    volumes: 10,
    status: 'Complete',
    categories: ['seinen', 'classic'],
    cover: 'https://tse2.mm.bing.net/th/id/OIP.0Z2nBdEiWWFe1msxBhZ1tAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Ginko wanders feudal Japan studying "Mushi" — primitive life forms that exist on the boundary between life and death. Each chapter is a standalone story. Mushishi is the most purely meditative manga ever created: slow, atmospheric, steeped in folklore, and suffused with an overwhelming sense of natural mystery. It asks you to slow down.',
    editorial: 'Antidote manga. Read after anything intense and feel yourself decompress. Urushibara\'s world has its own physics, its own hush. One of the most quietly perfect works the medium has produced.',
    editorRating: 5,
  },

  // ── NEW ADDITIONS ──
  {
    id: 'naruto',
    title: 'Naruto',
    author: 'Masashi Kishimoto',
    year: 1999,
    volumes: 72,
    status: 'Complete',
    categories: ['shonen', 'classic'],
    cover: 'https://tse1.mm.bing.net/th/id/OIP.5y6QDrxDoqxfVmSEwCMtVgHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Naruto Uzumaki, a hyperactive ninja with the monstrous Nine-Tailed Fox sealed inside him, dreams of becoming Hokage — the leader of his village. Rejected by everyone around him, he fights his way from outcast to legend through sheer will, hard work, and an unshakeable belief in his friends. One of the defining shonen epics of its generation, Naruto spans childhood wonder to adult tragedy.',
    editorial: 'The Pain arc is some of the best shonen ever written. Kishimoto earns every emotional beat through 500-plus chapters of careful setup. The ending divides fans, but the journey is undeniable.',
    editorRating: 4,
  },
  {
    id: 'dragon-ball-z',
    title: 'Dragon Ball Z',
    author: 'Akira Toriyama',
    year: 1988,
    volumes: 26,
    status: 'Complete',
    categories: ['shonen', 'classic'],
    cover: 'https://tse4.mm.bing.net/th/id/OIP.XCf_UqIl4fTJUBnJfvzW3QHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'The second half of Akira Toriyama\'s Dragon Ball series follows adult Goku and his allies as they defend Earth from increasingly powerful alien threats, androids, and magical villains. DBZ invented the power-scaling arms race that defines battle shonen to this day, introduced the Super Saiyan transformation that defined a generation\'s idea of peak coolness, and remains the template every action manga still works against.',
    editorial: 'The Frieza saga alone changed manga forever. Toriyama\'s panel compositions during battles are still studied. An unavoidable cornerstone of the medium — and genuinely fun throughout.',
    editorRating: 5,
  },
  {
    id: 'attack-on-titan',
    title: 'Attack on Titan',
    author: 'Hajime Isayama',
    year: 2009,
    volumes: 34,
    status: 'Complete',
    categories: ['dark', 'seinen'],
    cover: 'https://tse4.mm.bing.net/th/id/OIP.mhAzxSzsTT0F23B2OshisgHaKW?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Humanity cowers behind massive walls as giant, mindless humanoids called Titans devour them for sport. Eren Yeager, whose mother is eaten before his eyes, enlists in the military to fight back — only to discover the truth behind the Titans is far more devastating than anyone imagined. Attack on Titan is a slow-burn geopolitical horror that spends years earning its shocking third-act reveals.',
    editorial: 'One of the most audacious narrative pivots in manga history. Isayama built a monster for four years then flipped the entire moral architecture of the story. Flawed, ambitious, unforgettable.',
    editorRating: 5,
  },
  {
    id: 'beastars',
    title: 'Beastars',
    author: 'Paru Itagaki',
    year: 2016,
    volumes: 22,
    status: 'Complete',
    categories: ['seinen', 'dark'],
    cover: 'https://tse1.mm.bing.net/th/id/OIP.yHzBCsFtq1LreCKh_KKSdAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'In a world of anthropomorphic animals, grey wolf Legoshi struggles with his carnivore nature after an accidental attack on a dwarf rabbit named Haru. Set against a high school drama backdrop, Beastars uses its animal premise to explore predatory instinct, identity, desire, racism, and what it means to suppress your nature for the sake of society. Far deeper than it looks.',
    editorial: 'Itagaki does something remarkable — uses talking animals to say things about human nature that would be too uncomfortable otherwise. The Legoshi-Haru dynamic is achingly real. Genuinely one of a kind.',
    editorRating: 4,
  },
  {
    id: 'demon-slayer',
    title: 'Demon Slayer',
    author: 'Koyoharu Gotouge',
    year: 2016,
    volumes: 23,
    status: 'Complete',
    categories: ['shonen'],
    cover: 'https://tse1.mm.bing.net/th/id/OIP.wrNOL3j0GYkdU_SDKU_o7QHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Tanjiro Kamado\'s family is slaughtered by a demon, his sister Nezuko transformed into one. He becomes a Demon Slayer to find a cure and avenge his family. Demon Slayer became a cultural phenomenon on the strength of its visual imagination and emotional sincerity. Gotouge\'s character design and breathing technique battles are spectacularly inventive.',
    editorial: 'The Mugen Train arc is legitimately one of the most moving shonen sequences in recent memory. The art is gorgeous. It\'s not the deepest story — but as a pure emotional experience, it hits hard.',
    editorRating: 4,
  },
  {
    id: 'my-hero-academia',
    title: 'My Hero Academia',
    author: 'Kōhei Horikoshi',
    year: 2014,
    volumes: 41,
    status: 'Complete',
    categories: ['shonen'],
    cover: 'https://tse2.mm.bing.net/th/id/OIP.s1Iu47nM76D_XC2RXMqEKgHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'In a world where most people have superpowers called "Quirks," quirkless boy Izuku Midoriya inherits the power of the world\'s greatest hero and enrolls in a high school for heroes-in-training. MHA is a love letter to superhero comics filtered through shonen manga sensibility, packed with a cast of dozens all with their own arcs and motivations.',
    editorial: 'Horikoshi draws some of the most expressive faces in the medium. The Sports Festival arc is peak shonen structure. The later arcs go darker and wilder than anyone expected from this premise.',
    editorRating: 4,
  },
  {
    id: 'fullmetal-alchemist',
    title: 'Fullmetal Alchemist',
    author: 'Hiromu Arakawa',
    year: 2001,
    volumes: 27,
    status: 'Complete',
    categories: ['shonen', 'classic'],
    cover: 'https://tse3.mm.bing.net/th/id/OIP.6x3v2F5k7D8O5sT7XA0DfwHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Brothers Edward and Alphonse Elric attempt human transmutation to resurrect their dead mother, losing limbs and Ed\'s body respectively. They seek the Philosopher\'s Stone to restore themselves while uncovering a vast government conspiracy. FMA: Brotherhood is widely considered the most perfectly constructed shonen manga ever published — tight, thematic, and emotionally earned throughout.',
    editorial: 'The gold standard of shonen structure. Arakawa never wastes a chapter. Every villain has motivation, every arc advances theme, and the ending is one of the most satisfying in the medium. Required reading.',
    editorRating: 5,
  },
  {
    id: 'hunter-x-hunter',
    title: 'Hunter x Hunter',
    author: 'Yoshihiro Togashi',
    year: 1998,
    volumes: 37,
    status: 'Ongoing (Hiatus)',
    categories: ['shonen', 'seinen'],
    cover: 'https://tse4.mm.bing.net/th/id/OIP.tBpx3yLXPf2j5lp3sAtCeAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Gon Freecss sets out to become a Hunter — a licensed elite with access to dangerous, secret parts of the world — to find his absent father. What starts as a classic adventure becomes one of manga\'s most strategically complex and emotionally mature epics. The Chimera Ant arc is a 60-chapter masterpiece that redefines what shonen can do.',
    editorial: 'Togashi is the most intelligent shonen writer alive, and HxH is his thesis. The Chimera Ant arc alone is worth the price of admission. The hiatus is legendary, painful, and ultimately irrelevant to its greatness.',
    editorRating: 5,
  },
  {
    id: 'bleach',
    title: 'Bleach',
    author: 'Tite Kubo',
    year: 2001,
    volumes: 74,
    status: 'Complete',
    categories: ['shonen', 'classic'],
    cover: 'https://tse2.mm.bing.net/th/id/OIP.r5sDVHKGSLyGK4k3OPx31AHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'High schooler Ichigo Kurosaki gains the powers of a Soul Reaper and is drawn into a hidden world of spirits, demons, and divine hierarchies. Bleach is famous for its extraordinary character design, iconic fashion sense, and some of the most stylish fight sequences in manga. Kubo made cool an art form.',
    editorial: 'No one in manga draws fabric and character silhouettes like Kubo. The Soul Society arc is near-perfect. The later arcs get messy but the Thousand-Year Blood War finale delivers. Bleach never stopped being stylish.',
    editorRating: 4,
  },
  {
    id: 'tokyo-ghoul',
    title: 'Tokyo Ghoul',
    author: 'Sui Ishida',
    year: 2011,
    volumes: 14,
    status: 'Complete',
    categories: ['dark', 'seinen'],
    cover: 'https://tse2.mm.bing.net/th/id/OIP.GUX_mYv2SXYP1p9L7vI9oQHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'College student Ken Kaneki is turned into a half-ghoul — a human-eating creature — after a date gone horribly wrong. Forced to navigate both human and ghoul society, he\'s caught between two worlds that both want him dead. Tokyo Ghoul starts as a horror identity story and evolves into a labyrinthine conspiracy epic with one of manga\'s most striking art styles.',
    editorial: 'Ishida\'s panel compositions are genuinely avant-garde — cryptic, layered, expressionistic. The original series is tighter and more devastating. Re: spirals into gorgeous chaos.',
    editorRating: 4,
  },
  {
    id: 'black-clover',
    title: 'Black Clover',
    author: 'Yūki Tabata',
    year: 2015,
    volumes: 36,
    status: 'Ongoing',
    categories: ['shonen'],
    cover: 'https://tse3.mm.bing.net/th/id/OIP.JkMiCKHDHZE31YcW3KZE9AHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Asta, born without any magic in a world defined by it, dreams of becoming the Wizard King. Armed with a rare anti-magic grimoire and sheer stubbornness, he fights his way through the ranks of the Black Bulls — the kingdom\'s most disreputable magic squad. Black Clover is old-school shonen energy executed with modern craft and an ever-expanding world.',
    editorial: 'Tabata draws fights that are genuinely exciting and kinetic. It takes time to hit its stride but the Spade Kingdom arc is high-tier shonen. Better than its reputation.',
    editorRating: 3,
  },
  {
    id: 'spy-x-family',
    title: 'Spy x Family',
    author: 'Tatsuya Endo',
    year: 2019,
    volumes: 14,
    status: 'Ongoing',
    categories: ['shonen'],
    cover: 'https://tse4.mm.bing.net/th/id/OIP.fG7vKGX-JVCCfYGnq0wLwQHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'A spy assembles a fake family for a mission — adopting a telepathic girl named Anya and wedding an assassin named Yor, neither knowing the other\'s secret. Anya, who can read minds, knows everything and finds it hilarious. One of manga\'s warmest, funniest series, Spy x Family uses its comedic premise to deliver genuinely moving family character work.',
    editorial: 'Anya is one of the greatest characters in modern manga. Endo makes every chapter feel like a gift. The tone is perfect — warm without being saccharine, funny without undermining the stakes.',
    editorRating: 4,
  },
  {
    id: 'dragon-ball',
    title: 'Dragon Ball',
    author: 'Akira Toriyama',
    year: 1984,
    volumes: 42,
    status: 'Complete',
    categories: ['shonen', 'classic'],
    cover: 'https://tse3.mm.bing.net/th/id/OIP.c8WUdsFkEBzKnEsZO15A2AHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Young Goku, a boy with a monkey tail and extraordinary strength, meets Bulma on a quest for the seven Dragon Balls that summon a wish-granting dragon. What starts as a goofy martial arts adventure draws from Dragon Ball Z\'s larger cosmology. The original Dragon Ball is looser, funnier, and arguably more charming than its famous sequel.',
    editorial: 'Toriyama at his most purely joyful. The early DB arcs have a breezy inventiveness that DBZ sacrificed for scale. Both are essential — Dragon Ball is the one that\'s actually fun to re-read.',
    editorRating: 5,
  },
  {
    id: 'death-note',
    title: 'Death Note',
    author: 'Tsugumi Ohba & Takeshi Obata',
    year: 2003,
    volumes: 12,
    status: 'Complete',
    categories: ['seinen', 'dark'],
    cover: 'https://tse1.mm.bing.net/th/id/OIP.g2JRzrPz_IKZ1c9TJY4bNgHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Genius student Light Yagami finds a supernatural notebook that kills anyone whose name he writes in it. Deciding to cleanse the world of criminals as a self-appointed god, he is pursued by the world\'s greatest detective, L. Death Note is a psychological cat-and-mouse thriller that burns white-hot for its first half and remains one of manga\'s most culturally impactful series.',
    editorial: 'The L arc is one of the tensest, most intellectually satisfying duels in fiction. Obata\'s art is immaculate. The second half dips, but the original run is an object lesson in escalating stakes.',
    editorRating: 5,
  },
  {
    id: 'kaiju-no-8',
    title: 'Kaiju No. 8',
    author: 'Naoya Matsumoto',
    year: 2020,
    volumes: 11,
    status: 'Ongoing',
    categories: ['shonen'],
    cover: 'https://tse2.mm.bing.net/th/id/OIP.Vx7mgk5WJcVXN11hNPGb5QHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Kafka Hibino, a 32-year-old cleaning crew worker who clears up kaiju wreckage, accidentally becomes a kaiju-human hybrid and gains monstrous power. He uses this to finally pursue his lifelong dream of joining the Defense Force to fight alongside his childhood friend. A modern shonen that earns its hype through genuine character depth and outstanding monster design.',
    editorial: 'Matsumoto draws kaiju like nobody else — they feel genuinely alien and terrifying. The late-career protagonist is a breath of fresh air. One of the best new-generation shonen running today.',
    editorRating: 4,
  },
  {
    id: 'one-punch-man',
    title: 'One-Punch Man',
    author: 'ONE & Yusuke Murata',
    year: 2012,
    volumes: 29,
    status: 'Ongoing',
    categories: ['shonen', 'seinen'],
    cover: 'https://tse4.mm.bing.net/th/id/OIP.EI1YBVbIRSExXUoMp5dBLwHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Saitama became a hero for fun and trained so hard he went bald — and now defeats every enemy with a single punch, which has made heroism completely hollow for him. ONE\'s satirical premise is elevated by Yusuke Murata\'s awe-inspiring artwork, some of the most technically accomplished drawing in the medium. A deconstruction of power fantasy that also delivers the greatest power fantasy sequences ever drawn.',
    editorial: 'Murata drawing Garou vs. God-level threats is as close to a religious experience as manga gets. ONE\'s writing keeps everything grounded and funny. The combination is unstoppable.',
    editorRating: 5,
  },
  {
    id: 'slam-dunk',
    title: 'Slam Dunk',
    author: 'Takehiko Inoue',
    year: 1990,
    volumes: 31,
    status: 'Complete',
    categories: ['shonen', 'classic'],
    cover: 'https://tse2.mm.bing.net/th/id/OIP.RN8E17DUEYHBvhz20oN9uQHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Delinquent high schooler Hanamichi Sakuragi joins the basketball team to impress a girl, discovers he has natural talent, and falls in love with the sport. Slam Dunk is Japan\'s greatest sports manga — a perfect comedy-drama that uses basketball to chart a young man\'s genuine growth. Its final tournament arc is among the most emotionally intense sequences in manga history.',
    editorial: 'The standard against which all sports manga is measured. Inoue made basketball feel cinematic before anyone else tried. The final game against Sannoh is manga at its peak.',
    editorRating: 5,
  },
  {
    id: 'fairy-tail',
    title: 'Fairy Tail',
    author: 'Hiro Mashima',
    year: 2006,
    volumes: 63,
    status: 'Complete',
    categories: ['shonen'],
    cover: 'https://tse1.mm.bing.net/th/id/OIP.Gf3kH0-nYGY22HFtJeqeNAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Lucy Heartfilia joins Fairy Tail, a guild of powerful wizards, and befriends fire dragon slayer Natsu and his talking cat Happy. Together they take on quests across a magic-filled world. Fairy Tail is unapologetically feel-good shonen — nakama power, flashy magic, and a relentless emotional warmth that makes it one of the most comforting long-running series in the genre.',
    editorial: 'Mashima doesn\'t reinvent anything, but what he does, he does with genuine joy. The camaraderie feels earned. Fairy Tail is the manga equivalent of comfort food — satisfying every time.',
    editorRating: 3,
  },
  {
    id: 'tokyo-revengers',
    title: 'Tokyo Revengers',
    author: 'Ken Wakui',
    year: 2017,
    volumes: 31,
    status: 'Complete',
    categories: ['shonen', 'dark'],
    cover: 'https://tse3.mm.bing.net/th/id/OIP.LTGlFyJSWWF_56XCp8VrtAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'Takemichi Hanagaki, a loser in his late 20s, discovers he can time-leap to his middle school years. He travels back trying to prevent the death of his ex-girlfriend, who was killed by the Tokyo Manji Gang — a gang he decides to infiltrate and reform from the inside. A time-travel gang drama that uses its premise to explore how small moments shape who we become.',
    editorial: 'The first half is gripping. Draken and Mikey are two of the best gang characters in modern manga. The time-loop mechanics get messy later, but Tokyo Revengers has genuine emotional gut-punches.',
    editorRating: 3,
  },
  {
    id: 'solo-leveling',
    title: 'Solo Leveling',
    author: 'Chugong (art: Dubu)',
    year: 2018,
    volumes: 8,
    status: 'Complete',
    categories: ['isekai'],
    cover: 'https://tse1.mm.bing.net/th/id/OIP.eNxK1N_1kXLKwGTrMHOomQHaLH?rs=1&pid=ImgDetMain&o=7&rm=3',
    synopsis: 'In a world where hunters fight monsters emerging from dimensional gates, Sung Jin-Woo is the weakest of all hunters. After surviving a double dungeon massacre, he awakens a mysterious system that allows only him to level up. Solo Leveling is pure power fantasy executed with exceptional pacing and some of the most dynamic battle artwork in the manhua/manhwa format.',
    editorial: 'The definitive power fantasy of its era. Dubu\'s action sequences are kinetic masterworks. It doesn\'t reinvent storytelling — it perfects a specific feeling. Impossible to put down.',
    editorRating: 4,
  },
];

// ── FIREBASE SETUP ───────────────────────────────────────────
// HOW TO SET UP (5 minutes, totally free):
//
//  1. Go to https://console.firebase.google.com
//  2. Click "Add project" → name it "manga-archives" → Continue
//  3. Disable Google Analytics (optional) → Create project
//  4. Click the Web icon </>  → name app "manga-archives" → Register app
//  5. Copy the firebaseConfig values shown and paste them below
//  6. Left sidebar → Build → Firestore Database → Create database
//     → Start in TEST MODE → pick any region → Enable
//  7. Save this file. Done — reviews sync across every device instantly!

import { initializeApp }
  from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy, serverTimestamp }
  from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey:            "PASTE_YOUR_API_KEY_HERE",
  authDomain:        "PASTE_YOUR_AUTH_DOMAIN_HERE",
  projectId:         "PASTE_YOUR_PROJECT_ID_HERE",
  storageBucket:     "PASTE_YOUR_STORAGE_BUCKET_HERE",
  messagingSenderId: "PASTE_YOUR_MESSAGING_SENDER_ID_HERE",
  appId:             "PASTE_YOUR_APP_ID_HERE",
};

const firebaseApp  = initializeApp(firebaseConfig);
const db           = getFirestore(firebaseApp);
const reviewsCol   = collection(db, 'reviews');

// ── STATE ───────────────────────────────────────────────────
let selectedRating = 0;
let activeFilter   = 'all';
let cachedReviews  = [];  // kept in sync by the live Firestore listener

// ── INIT ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  buildTicker();
  renderMangaGrid(MANGA_DB);
  populateMangaSelect();
  initFilters();
  initStarSelector();
  initReviewForm();
  initModal();
  initHeader();
  initMobileNav();
  initScrollObservers();
  initNavHighlight();

  // ── REAL-TIME LISTENER ──────────────────────────────────
  // Fires immediately on load (shows existing reviews) and again
  // every time anyone anywhere posts a new review.
  const q = query(reviewsCol, orderBy('timestamp', 'desc'));
  onSnapshot(q, (snapshot) => {
    cachedReviews = snapshot.docs.map(doc => ({ firestoreId: doc.id, ...doc.data() }));
    renderReviews();
    // Update star averages on the catalog grid
    const filtered = activeFilter === 'all'
      ? MANGA_DB
      : MANGA_DB.filter(m => m.categories.includes(activeFilter));
    renderMangaGrid(filtered);
  }, (err) => {
    console.error('Firestore error:', err);
    showBanner('⚠️ Could not connect to database. Check your firebaseConfig.', 'error');
  });
});

// ── TICKER ──────────────────────────────────────────────────
function buildTicker() {
  const track = document.getElementById('tickerTrack');
  const titles = MANGA_DB.map(m => m.title);
  const doubled = [...titles, ...titles];
  track.innerHTML = doubled.map(t =>
    `<span>${t}</span><span class="sep">·</span>`
  ).join('');
}

// ── MANGA GRID ───────────────────────────────────────────────
function renderMangaGrid(list) {
  const grid = document.getElementById('mangaGrid');
  grid.innerHTML = '';

  if (!list.length) {
    grid.innerHTML = `<p style="font-family:var(--font-mono);color:var(--muted);letter-spacing:.15em;padding:3rem 0;grid-column:1/-1;">No titles in this category yet.</p>`;
    return;
  }

  list.forEach((manga, i) => {
    const avgRating = getAvgRating(manga.id);
    const card = document.createElement('article');
    card.className = 'manga-card';
    card.dataset.id = manga.id;
    card.style.animationDelay = `${i * 0.05}s`;

    const tagsHtml = manga.categories.map(c =>
      `<span class="tag tag-${c}">${c.toUpperCase()}</span>`
    ).join('');

    card.innerHTML = `
      <div class="card-cover">
        <img class="card-cover-img" src="${manga.cover}" alt="${manga.title} cover"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"/>
        <div class="card-cover-fallback" style="display:none">${manga.title}</div>
        <div class="card-overlay">
          <span class="card-overlay-text">VIEW DETAILS →</span>
        </div>
      </div>
      <div class="card-body">
        <div class="card-tags">${tagsHtml}</div>
        <h3 class="card-title">${manga.title}</h3>
        <p class="card-author">${manga.author} · ${manga.year}</p>
        <div class="card-stars">
          <div class="stars-display">${renderStarDisplay(avgRating.avg)}</div>
          <span class="stars-count">${avgRating.count > 0 ? `(${avgRating.count} review${avgRating.count !== 1 ? 's' : ''})` : 'No reviews yet'}</span>
        </div>
      </div>
    `;

    card.addEventListener('click', () => openModal(manga.id));
    grid.appendChild(card);
    setTimeout(() => cardRevealObserver.observe(card), 0);
  });
}

const cardRevealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); cardRevealObserver.unobserve(e.target); }
  });
}, { threshold: 0.1 });

// ── STAR DISPLAY ─────────────────────────────────────────────
function renderStarDisplay(avg) {
  return [1,2,3,4,5].map(i => {
    if (avg >= i)        return '★';
    if (avg >= i - 0.5)  return '½';
    return '☆';
  }).join('');
}

// ── RATINGS (from cached Firestore data) ─────────────────────
function getAvgRating(mangaId) {
  const reviews = cachedReviews.filter(r => r.mangaId === mangaId);
  if (!reviews.length) return { avg: 0, count: 0 };
  const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  return { avg: Math.round(avg * 2) / 2, count: reviews.length };
}

// ── FILTER ──────────────────────────────────────────────────
function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.cat;
      const filtered = activeFilter === 'all'
        ? MANGA_DB
        : MANGA_DB.filter(m => m.categories.includes(activeFilter));
      renderMangaGrid(filtered);
    });
  });
}

// ── MANGA SELECT DROPDOWN ────────────────────────────────────
function populateMangaSelect() {
  const sel = document.getElementById('reviewManga');
  MANGA_DB.forEach(m => {
    const opt = document.createElement('option');
    opt.value = m.id;
    opt.textContent = m.title;
    sel.appendChild(opt);
  });
}

// ── STAR SELECTOR ────────────────────────────────────────────
function initStarSelector() {
  const stars = document.querySelectorAll('.star-btn');
  const label = document.getElementById('starLabel');
  const labels = ['', 'Poor', 'Fair', 'Good', 'Great', 'Masterpiece'];

  stars.forEach(btn => {
    btn.addEventListener('mouseover', () => highlightStars(+btn.dataset.val));
    btn.addEventListener('mouseleave', () => highlightStars(selectedRating));
    btn.addEventListener('click', () => {
      selectedRating = +btn.dataset.val;
      highlightStars(selectedRating);
      label.textContent = `${selectedRating}/5 — ${labels[selectedRating]}`;
    });
  });

  function highlightStars(n) {
    stars.forEach(s => s.classList.toggle('lit', +s.dataset.val <= n));
  }
}

// ── REVIEW FORM ──────────────────────────────────────────────
function initReviewForm() {
  document.getElementById('submitReview').addEventListener('click', submitReview);
}

async function submitReview() {
  const name    = document.getElementById('reviewerName').value.trim();
  const mangaId = document.getElementById('reviewManga').value;
  const text    = document.getElementById('reviewText').value.trim();
  const btn     = document.getElementById('submitReview');

  if (!name)         { showFormMsg('Enter your name.', 'error');                    shake(document.getElementById('reviewerName')); return; }
  if (!mangaId)      { showFormMsg('Select a manga.', 'error');                     shake(document.getElementById('reviewManga')); return; }
  if (!selectedRating){ showFormMsg('Click to select a rating (1–5 stars).', 'error'); return; }
  if (!text)         { showFormMsg('Write something in your review.', 'error');     shake(document.getElementById('reviewText')); return; }

  btn.textContent = 'POSTING…';
  btn.disabled = true;

  try {
    await addDoc(reviewsCol, {
      name,
      mangaId,
      rating:    selectedRating,
      text,
      date:      new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      timestamp: serverTimestamp(),   // used for ordering
    });

    showFormMsg('Review posted! It\'s live everywhere instantly.', 'success');

    // Reset form
    document.getElementById('reviewerName').value = '';
    document.getElementById('reviewManga').value  = '';
    document.getElementById('reviewText').value   = '';
    selectedRating = 0;
    document.querySelectorAll('.star-btn').forEach(s => s.classList.remove('lit'));
    document.getElementById('starLabel').textContent = 'Click to rate';

  } catch (err) {
    console.error('Failed to post review:', err);
    showFormMsg('Failed to post. Check your Firebase config.', 'error');
  } finally {
    btn.textContent = 'POST REVIEW →';
    btn.disabled = false;
  }
}

function showFormMsg(text, type) {
  const msg = document.getElementById('formMsg');
  msg.textContent = text;
  msg.style.color = type === 'error' ? '#ff6060' : '#70d090';
}

function shake(el) {
  el.style.animation = 'none';
  el.offsetHeight;
  el.style.animation = 'shake 0.4s ease';
  el.addEventListener('animationend', () => { el.style.animation = ''; }, { once: true });
}

// ── RENDER REVIEWS ───────────────────────────────────────────
function renderReviews() {
  const list  = document.getElementById('reviewsList');
  const noMsg = document.getElementById('noReviewsMsg');
  list.innerHTML = '';

  if (!cachedReviews.length) {
    noMsg.style.display = 'block';
    return;
  }
  noMsg.style.display = 'none';

  cachedReviews.forEach((r, i) => {
    const manga = MANGA_DB.find(m => m.id === r.mangaId);
    const card  = document.createElement('div');
    card.className = 'review-card';
    card.dataset.rating = r.rating;
    card.style.animationDelay = `${i * 0.05}s`;

    const initials = r.name.slice(0, 2).toUpperCase();
    const stars    = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);

    card.innerHTML = `
      <div class="review-avatar">${initials}</div>
      <div class="review-body">
        <div class="review-header">
          <div>
            <div class="reviewer-name">${escHtml(r.name)}</div>
            <div class="review-manga-title">${manga ? manga.title.toUpperCase() : r.mangaId}</div>
          </div>
          <div style="text-align:right">
            <div class="review-stars">${stars}</div>
            <div class="review-date">${r.date}</div>
          </div>
        </div>
        <p class="review-text">${escHtml(r.text)}</p>
      </div>
    `;
    list.appendChild(card);
  });
}

function escHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ── BANNER (for config errors) ───────────────────────────────
function showBanner(msg, type) {
  const b = document.createElement('div');
  b.style.cssText = `position:fixed;top:70px;left:50%;transform:translateX(-50%);
    background:${type==='error'?'#8b1218':'#2a7a4f'};color:#fff;
    font-family:var(--font-mono);font-size:.72rem;letter-spacing:.12em;
    padding:.75rem 2rem;z-index:9000;border-radius:2px;white-space:nowrap;`;
  b.textContent = msg;
  document.body.appendChild(b);
  setTimeout(() => b.remove(), 6000);
}


// ── MODAL ────────────────────────────────────────────────────
function initModal() {
  const overlay = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
}

function openModal(mangaId) {
  const manga   = MANGA_DB.find(m => m.id === mangaId);
  if (!manga) return;

  const overlay = document.getElementById('modalOverlay');
  const content = document.getElementById('modalContent');
  const avgRating = getAvgRating(manga.id);
  const edStars  = '★'.repeat(manga.editorRating) + '☆'.repeat(5 - manga.editorRating);

  const tagsHtml = manga.categories.map(c =>
    `<span class="tag tag-${c}">${c.toUpperCase()}</span>`
  ).join('');

  const communityStars = avgRating.count > 0
    ? `<div class="modal-stars-wrap">
        <div class="modal-stars">${renderStarDisplay(avgRating.avg)}</div>
        <div>
          <div class="modal-rating-num">${avgRating.avg.toFixed(1)}</div>
          <div class="modal-rating-label">COMMUNITY · ${avgRating.count} REVIEW${avgRating.count !== 1 ? 'S' : ''}</div>
        </div>
       </div>`
    : `<p style="font-family:var(--font-mono);font-size:.65rem;color:var(--muted);letter-spacing:.1em;margin-bottom:1.2rem">No community reviews yet — <a href="#reviews" style="color:var(--red)" onclick="closeModal()">write one</a>.</p>`;

  content.innerHTML = `
    <div class="modal-cover">
      <img src="${manga.cover}" alt="${manga.title}"
        onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"/>
      <div class="modal-cover-fallback" style="display:none">${manga.title}</div>
    </div>
    <div class="modal-info">
      <div class="modal-tags">${tagsHtml}</div>
      <h2 class="modal-title">${manga.title}</h2>
      <p class="modal-author">by ${manga.author}</p>
      <div class="modal-meta">
        <div class="modal-meta-item">
          <span class="modal-meta-label">YEAR</span>
          <span class="modal-meta-value">${manga.year}</span>
        </div>
        <div class="modal-meta-item">
          <span class="modal-meta-label">VOLUMES</span>
          <span class="modal-meta-value">${manga.volumes}</span>
        </div>
        <div class="modal-meta-item">
          <span class="modal-meta-label">STATUS</span>
          <span class="modal-meta-value" style="font-size:.85rem;padding-top:4px">${manga.status}</span>
        </div>
      </div>
      <hr class="modal-divider"/>
      <p class="modal-review-text" style="margin-bottom:1.5rem">${manga.synopsis}</p>
      <hr class="modal-divider"/>
      <p class="modal-review-head">EDITOR'S TAKE</p>
      <p class="modal-review-text">${manga.editorial}</p>
      <div style="margin-top:.8rem;margin-bottom:1.5rem">
        <span style="color:var(--gold);font-size:1.1rem">${edStars}</span>
        <span style="font-family:var(--font-mono);font-size:.6rem;color:var(--muted);margin-left:.5rem;letter-spacing:.1em">EDITOR RATING</span>
      </div>
      <hr class="modal-divider"/>
      <p class="modal-review-head">COMMUNITY RATING</p>
      ${communityStars}
    </div>
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ── HEADER SCROLL ───────────────────────────────────────────
function initHeader() {
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

// ── MOBILE NAV ───────────────────────────────────────────────
function initMobileNav() {
  const toggle = document.getElementById('menuToggle');
  const nav    = document.getElementById('mobileNav');
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.textContent = nav.classList.contains('open') ? '✕' : '☰';
  });
  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.textContent = '☰';
    });
  });
}

// ── SCROLL OBSERVERS ─────────────────────────────────────────
function initScrollObservers() {
  // Timeline entries
  const tlObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); tlObserver.unobserve(e.target); }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.tl-entry').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.05}s`;
    tlObserver.observe(el);
  });
}

// ── NAV ACTIVE HIGHLIGHT ON SCROLL ──────────────────────────
function initNavHighlight() {
  const sections = ['home', 'catalog', 'history', 'reviews'];
  const links    = document.querySelectorAll('.nav-link[data-section]');

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.toggle('active', l.dataset.section === e.target.id));
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) obs.observe(el);
  });
}