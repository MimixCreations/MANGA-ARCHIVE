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
    cover: 'data:image/jpeg;base64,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',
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
    cover: 'https://upload.wikimedia.org/wikipedia/en/9/94/NarutoCoverTankobon1.jpg',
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
    cover: 'https://m.media-amazon.com/images/I/81Lc+Yln3gL._AC_UF1000,1000_QL80_.jpg',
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
    cover: 'https://upload.wikimedia.org/wikipedia/en/d/d6/Shingeki_no_Kyojin_manga_volume_1.jpg',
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
    cover: 'https://m.media-amazon.com/images/I/81LQBd62YSL._AC_UF1000,1000_QL80_.jpg',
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
    cover: 'https://m.media-amazon.com/images/I/81ZNkhqRvVL._AC_UF1000,1000_QL80_.jpg',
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
    cover: 'https://m.media-amazon.com/images/I/81AjnD8nvHL._AC_UF1000,1000_QL80_.jpg',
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
    cover: 'https://m.media-amazon.com/images/I/717jjqR2M-L._UF1000,1000_QL80_.jpg',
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
    cover: 'https://m.media-amazon.com/images/I/815uHbvvu1L._AC_UF1000,1000_QL80_.jpg',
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
    cover: 'https://m.media-amazon.com/images/I/81vbN16NtXL._AC_UF1000,1000_QL80_.jpg',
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
    cover: 'https://upload.wikimedia.org/wikipedia/en/thumb/e/e5/Tokyo_Ghoul_volume_1_cover.jpg/250px-Tokyo_Ghoul_volume_1_cover.jpg',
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
    cover: 'https://upload.wikimedia.org/wikipedia/en/6/69/Black_Clover%2C_volume_1.jpg',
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
    cover: 'https://upload.wikimedia.org/wikipedia/en/thumb/5/51/Spy_Family_vol_1.jpg/250px-Spy_Family_vol_1.jpg',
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
    cover: 'https://m.media-amazon.com/images/I/81-1jqVHePL._AC_UF350,350_QL50_.jpg',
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
    cover: 'https://prodimage.images-bn.com/pimages/9781421503318_p0_v2_s600x595.jpg',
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
    cover: 'https://m.media-amazon.com/images/I/81IgJ1cGaWS._AC_UF1000,1000_QL80_.jpg',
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
    cover: 'https://upload.wikimedia.org/wikipedia/en/c/c3/OnePunchMan_manga_cover.png',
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
    cover: 'https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781421519845/slam-dunk-vol-2-9781421519845_hr.jpg',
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
    cover: 'https://m.media-amazon.com/images/I/81EIdomF4FL._AC_UF1000,1000_QL80_.jpg',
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
    cover: 'https://m.media-amazon.com/images/I/91fvgvLqJML._UF1000,1000_QL80_.jpg',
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
    cover: 'https://m.media-amazon.com/images/I/816hywlmu-L._AC_UF1000,1000_QL80_.jpg',
    synopsis: 'In a world where hunters fight monsters emerging from dimensional gates, Sung Jin-Woo is the weakest of all hunters. After surviving a double dungeon massacre, he awakens a mysterious system that allows only him to level up. Solo Leveling is pure power fantasy executed with exceptional pacing and some of the most dynamic battle artwork in the manhua/manhwa format.',
    editorial: 'The definitive power fantasy of its era. Dubu\'s action sequences are kinetic masterworks. It doesn\'t reinvent storytelling — it perfects a specific feeling. Impossible to put down.',
    editorRating: 4,
  },
];

// ── STORAGE KEY ─────────────────────────────────────────────
const REVIEWS_KEY = 'mangaarchives_reviews_v1';

// ── STATE ───────────────────────────────────────────────────
let selectedRating = 0;
let activeFilter   = 'all';

// ── INIT ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  buildTicker();
  renderMangaGrid(MANGA_DB);
  populateMangaSelect();
  renderReviews();
  initFilters();
  initStarSelector();
  initReviewForm();
  initModal();
  initHeader();
  initMobileNav();
  initScrollObservers();
  initNavHighlight();
});

// ── TICKER ──────────────────────────────────────────────────
function buildTicker() {
  const track = document.getElementById('tickerTrack');
  const titles = MANGA_DB.map(m => m.title);
  const doubled = [...titles, ...titles];
  track.innerHTML = doubled.map((t, i) =>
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
    card.style.animationDelay = `${i * 0.07}s`;

    const tagsHtml = manga.categories.map(c =>
      `<span class="tag tag-${c}">${c.toUpperCase()}</span>`
    ).join('');

    const starsHtml = renderStarDisplay(avgRating.avg);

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
          <div class="stars-display">${starsHtml}</div>
          <span class="stars-count">${avgRating.count > 0 ? `(${avgRating.count} review${avgRating.count !== 1 ? 's' : ''})` : 'No reviews yet'}</span>
        </div>
      </div>
    `;

    card.addEventListener('click', () => openModal(manga.id));
    grid.appendChild(card);

    // Intersection observer for reveal
    setTimeout(() => cardRevealObserver.observe(card), 0);
  });
}

// Shared observer for card reveals
const cardRevealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); cardRevealObserver.unobserve(e.target); }
  });
}, { threshold: 0.1 });

// ── STAR DISPLAY ─────────────────────────────────────────────
function renderStarDisplay(avg) {
  return [1,2,3,4,5].map(i => {
    if (avg >= i) return '★';
    if (avg >= i - 0.5) return '½';
    return '☆';
  }).join('');
}

// ── RATINGS FROM STORAGE ─────────────────────────────────────
function getReviews() {
  try { return JSON.parse(localStorage.getItem(REVIEWS_KEY)) || []; }
  catch { return []; }
}

function saveReviews(arr) {
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(arr));
}

function getAvgRating(mangaId) {
  const reviews = getReviews().filter(r => r.mangaId === mangaId);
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
  const btn = document.getElementById('submitReview');
  btn.addEventListener('click', submitReview);
}

function submitReview() {
  const name   = document.getElementById('reviewerName').value.trim();
  const mangaId = document.getElementById('reviewManga').value;
  const text   = document.getElementById('reviewText').value.trim();
  const msg    = document.getElementById('formMsg');

  if (!name)    { showFormMsg('Enter your name.', 'error');  shake(document.getElementById('reviewerName')); return; }
  if (!mangaId) { showFormMsg('Select a manga.', 'error');   shake(document.getElementById('reviewManga')); return; }
  if (!selectedRating) { showFormMsg('Click to select a rating (1–5 stars).', 'error'); return; }
  if (!text)    { showFormMsg('Write something in your review.', 'error'); shake(document.getElementById('reviewText')); return; }

  const review = {
    id: Date.now(),
    name,
    mangaId,
    rating: selectedRating,
    text,
    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
  };

  const reviews = getReviews();
  reviews.unshift(review);
  saveReviews(reviews);

  showFormMsg('Review posted! Thank you.', 'success');

  // Reset form
  document.getElementById('reviewerName').value = '';
  document.getElementById('reviewManga').value = '';
  document.getElementById('reviewText').value = '';
  selectedRating = 0;
  document.querySelectorAll('.star-btn').forEach(s => s.classList.remove('lit'));
  document.getElementById('starLabel').textContent = 'Click to rate';

  renderReviews();

  // Refresh grid ratings
  const filtered = activeFilter === 'all' ? MANGA_DB : MANGA_DB.filter(m => m.categories.includes(activeFilter));
  renderMangaGrid(filtered);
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
  const list    = document.getElementById('reviewsList');
  const noMsg   = document.getElementById('noReviewsMsg');
  const reviews = getReviews();

  list.innerHTML = '';

  if (!reviews.length) {
    noMsg.style.display = 'block';
    return;
  }
  noMsg.style.display = 'none';

  reviews.forEach((r, i) => {
    const manga = MANGA_DB.find(m => m.id === r.mangaId);
    const card  = document.createElement('div');
    card.className = 'review-card';
    card.dataset.rating = r.rating;
    card.style.animationDelay = `${i * 0.06}s`;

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