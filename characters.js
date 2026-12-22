/* ============================================================
   CHARACTERS.JS — Whimsical Pond Tails: Duck Family Manual
   ============================================================
   TO ADD A NEW CHARACTER:
   1. Drop their image into the /images folder (e.g. images/newduck.jpg)
   2. Copy one object below, paste it into the right section array,
      and edit the fields.
   3. Save. Refresh the page (or push to GitHub). That's it —
      no HTML/CSS editing needed.

   FIELDS:
   - img:      path to the image inside the /images folder
   - name:     character's front name (shown on the front of the card)
   - backName: character's back name (shown on the back when flipped; defaults to name if omitted)
   - role:     short title/tagline (shown under the name, front of card)
   - bio:      funny 1-2 sentence bio (shown on the back when flipped)

   SECTIONS:
   Add a character to one of the three arrays below: ELDERS,
   FAMILY, or DUCKLINGS. Want a whole new section (e.g. "Pets" or
   "Villains")? Scroll to the bottom of this file — there's a
   3-line example showing how to register a new section too.
============================================================= */

const ELDERS = [
  {
    img: "images/mama.jpg",
    name: "Mama Duck",
    backName: "Levi",
    role: "Head of the Nest",
    bio: "Runs the pond like a five-star general with a stick for a scepter. Still gets misty-eyed over shiny bald heads — ask Papa how that turned out."
  },
  {
    img: "images/papi.jpg",
    name: "Papa Duck",
    backName: "Papi",
    role: "The Runaway Dad",
    bio: "Used to be perfectly bald and perfectly loved. One rogue hair sprouted, one war started, and now he lives on the opposite shore looking permanently betrayed by his own follicle."
  },
   {
      img: "images/don.png",
  name: "Don Pengucci",
  backName: "DORY",
  role: "Underwater Boss Who Keeps Threatening to Retire",
  bio: "A handsome gangster penguin who flawlessly rules the underwater world, bossily scolding everyone while dramatically threatening fake retirements. but wait? what's he doing here?"
   },
      {
    img: "images/iska.jpg",
    name: "Brainy Grandpa",
    backName: "Iska",
    role: "Chief Storyteller",
    bio: "Tells stories and poems, showers his wisdom with literary anecdotes. Ducklings love his stories. He helps keep the family together :)"
  },
  {
    img: "images/serratia.jpg",
    name: "Fierce Grandma",
    backName: "Serratia",
    role: "Nest Enforcer",
    bio: "Zero patience, unlimited energy. Will chase off a leaf, a cloud, or your bad attitude before breakfast is even served."
  },
  {
    img: "images/eddie.png",
    name: "Grandma Sriracha's #1.2",
    backName: "Grandpa Eddie",
    role: "Young-at-Heart Diplomat",
    bio: "Officially the alliance grandpa despite being young, diplomatic, and mysteriously sporting antlers, a fluffy white beard, and a massive Shrek's Donkey grin. Keeps the peace with open hooves, a tiny ribbon-wrapped shield, and a heart pin dedicated to his favorite lady."
  },
  {
    img: "images/nemo.png",
    name: "The Overpowered Clownfish",
    backName: "Nemo",
    role: "The One Who Actually Has the Stats",
    bio: "The real Nemo of the clan… except this version is ridiculously overpowered and still runs around with his favourite little backpack, stuffing every shiny crystal he sees into it like a hyperactive collector."
  }
];

const FAMILY = [
  {
    img: "images/akuku.jpg",
    name: "cool yet evil uncle",
    backName: "Akuku",
    role: "Self-Appointed Detective",
    bio: "100% convinced several ducklings are secretly aliens from Mars and Jupiter. Has a notebook full of 'evidence' that is mostly just doodles of eyeballs."
  },
  {
    img: "images/gracie.jpg",
    name: "Ruthless Falcon Aunt",
    backName: "Gracie",
    role: "The Menace with a Whistle",
    bio: "Sporty, loud, and the initiator of the 'mermaid tail' hunt beacuse she loves having them for breakfast."
  },
  {
    img: "images/jazzie.jpg",
    name: "Golden-Winged cool Aunt",
    backName: "Jazzie",
    role: "The Flying Gift Shop",
    bio: "Shows up out of nowhere when ducklings need her, drops presents into everyone's wings, brings snacks when ducklings cry, also on a mermaid tail hunt, she is a hoarder but always low on rss"
  },
  {
    img: "images/moha.jpg",
    name: "Migratory Uncle",
    backName: "Moha",
    role: "Professional Napper",
    bio: "Flies impossibly far, comes back with souvenirs as compensation, takes the longest nap known to pond-kind, then disappears again without warning."
  },
  {
    img: "images/ladyv.jpg",
    name: "Elegant Swan Aunt",
    backName: "Lady Vivanna",
    role: "The Only Calm One",
    bio: "Glides through total chaos in a tiara, dispensing serene advice nobody follows. The eye of every storm this family creates."
  },
  {
    img: "images/ladyk.jpg",
    name: "Dove Godmother",
    backName: "Lady Kweenie",
    role: "Guardian of the Twins",
    bio: "Soft-spoken, sparkly, and quietly the most powerful bird at the pond. Shows up right when the twins need saving — no cape required."
  },
  {
    img: "images/Joe.png",
    name: "White-Beard Drake",
    backName: "Joe",
    role: "Papa's Landlord of Love",
    bio: "Kind, successful, impeccably bearded. Gave Papa a comfy new life on the far shore. Genuinely zero villain energy — just excellent real estate."
  },
  {
    img: "images/luma.jpg",
    name: "Fling Drake",
    backName: "Luma",
    role: "The Convertible Guy",
    bio: "Cruised into Papa's life in a red convertible armed with a water gun. Sweet, fun, and about as permanent as a pond ripple."
  },
    {
    img: "images/kakosi.png",
    name: "Tipsy Duck-vader",
    backName: "Kakosi",
    role: "not so professional kidnapper",
    bio: "Shades-wearing Uncle Kakosi has eyesight so terrible he mistakes ducklings for chirping breadcrumbs. He has buff wings but when drunk, showers everyone with riches until broke."
  },
      {
    img: "images/anamika.png",
    name: "Her Grace Koyal",
    backName: "Anamika",
    role: "The Royal Advisor of the Pond",
    bio: "Official Royal Advisor and Voice of Reason of the paternal nest. She is the one everyone turns to when chaos gets too loud, and somehow her calm words makes the wc family listen."
  },
  {
    img: "images/ehab.jpg",
    name: "Savior Uncle",
    backName: "EhabEseed",
    role: "The Legend with a Rope",
    bio: "Bearded, badge-wearing, first-aid-kit-carrying hero. Once swooped in and rescued the twins from literally being served on a pan. Absolute legend status: unlocked."
  },
  {
    img: "images/neander.png",
    name: "Billionaire Brainiac",
    backName: "Uncle Neander",
    role: "Rich, Powerful & Smart",
    bio: "Lowers his shades for a smug wink while casually solving three alliance crises on a glowing gold tablet, decked out in custom orange-and-gold lion armor and antler fairy lights. Somehow rich, ripped, and the smartest buck in the snow."
  },
  {
    img: "images/tas.png",
    name: "Sir Say-Please",
    backName: "Uncle Tasnim",
    role: "Tuxedo Manners Enforcer",
    bio: "Standing tall in a crisp tailored grey tuxedo, red bow tie, and a tiny holly-topped Santa hat, politely pausing the entire conversation until you say the magic word. Smooth, distinguished, and mildly judging your manners."
  },
  {
    img: "images/torni.png",
    name: "The Armored Tank",
    backName: "Uncle Tornikotie",
    role: "Rich & Unstoppable Lad",
    bio: "Built like a medieval fortress in custom silver-and-gold plate armor, flexing massive shoulders under a fur-trimmed royal cape and jewel-encrusted golden antlers. Even the snowflakes bounce off his net worth."
  },
  {
    img: "images/suki.png",
    name: "The Candy-Cane Rooster",
    backName: "Suki",
    role: "Chaos Chicken Wildcard",
    bio: "Skipped straight past \"reindeer outfit\" and went full fluffy yellow chicken onesie with antlers poking out the hood, skipping through the snow while waving a glowing candy cane. Nobody understands the strategy, yet the vibes are undefeated."
  },
  {
    img: "images/sebbe.png",
    name: "Dog Dad Supreme",
    backName: "Uncle Sebbe",
    role: "Camo-Clad Cuddle Tank",
    bio: "Came to the woods with a fishing pole, a tackle box, and serious camo gear—immediately abandoned all fishing plans to kneel in the grass and get tackled by a grinning fluffy dog. Tough outdoorsman on the outside, complete mush on the inside."
  },
  {
    img: "images/victoria.png",
    name: "Badminton Bunny",
    backName: "Aunt Victoriaaaa",
    role: "Shuttlecock Sweetheart (1/2 of Penguin Duo)",
    bio: "Lunging full-speed in her bunny-eared pink beanie and \"belongs to 337\" navy puffer jacket, clutching a badminton racket in one wing while a shuttlecock casually stays stuck to her beak. Ready to smash both birdies and hearts."
  },
  {
    img: "images/337.png",
    name: "Victoriaa's Loudmouth",
    backName: "Uncle 337",
    role: "The Certified Truth Bomb (2/2 of Penguin Duo)",
    bio: "Proudly wears his gold \"belongs to victoriaa\" badge right next to a ticking bomb crest while yelling hot takes with rainbow stars popping out of his crown. Also somehow caused a tiny penguin behind him to slip flat on its face in the snow—zero apologies."
  },
  {
    img: "images/chris.png",
    name: "Gold-Rush Sheriff",
    backName: "ChrisWgm",
    role: "Tinsel Cowboy & Loot Hoarder",
    bio: "Skipped the winter coat entirely to pull a wooden wagon overflowing with glowing gold bars in a full fringed cowboy outfit and tinsel-wrapped antlers. High-kicking through the snow with zero concern for frostbite or subtle flexing."
  },
  {
    img: "images/ness.png",
    name: "Autumn Log Lounger",
    backName: "Ness",
    role: "Cozy Forest Vacationer",
    bio: "Somehow turned the middle of a golden autumn forest into a five-star spa retreat, lounging on a mossy log with sunglasses pushed up into her antlers and a big pink bow. Stress levels are currently unreachable—please leave a message after the crunchy leaf."
  },
  {
    img: "images/cookie.png",
    name: "Crumbs Everywhere",
    backName: "Cookie Monster",
    role: "Tangled Holiday Disaster",
    bio: "Tried to decorate the tree, ended up completely wrapped in glowing Christmas lights like a festive blue burrito, and immediately gave up to demolish a giant chocolate chip cookie. Will be shedding crumbs out of his ugly sweater until next July."
  },
  {
    img: "images/galhad.png",
    name: "Sir Candy-Cane",
    backName: "GalahadsSquire",
    role: "Earnest Peppermint Champion",
    bio: "Strikes a heroic knight lunge in his red-and-blue tunic while triumphantly raising a giant peppermint sword toward a tiny floating star. Pure heart, maximum drama, and ready to defend the kingdom from mild inconveniences."
  },
  {
    img: "images/max.png",
    name: "Santa's Favorite Child",
    backName: "Auntie Max",
    role: "Christmas Baby & Gift Hoarder",
    bio: "Strutting through the snow in her red plaid coat with tiny jack-o'-lanterns dangling from her antlers, somehow balancing a gravity-defying skyscraper of presents. Legally incapable of buying just one gift for the family."
  },
  {
    img: "images/shell.png",
    name: "Pastel Beach Diva",
    backName: "Shell_",
    role: "Seashell Peace-Sign",
    bio: "Strolling across a cotton-candy seashell beach in a pink puffer coat, flashing a bubbly peace sign with ice crystals and tiny shells dangling from her curly antlers. Somehow makes winter look like a tropical Barbie dreamhouse."
  },
  {
    img: "images/pablo.png",
    name: "Picasso of Petty",
    backName: "Uncle Pablo",
    role: "Paint-Splattered Roast Master",
    bio: "Literally has a dripping paintbrush wedged in his antlers and paint all over his crayon-house sweater, standing arms-crossed in front of a chaotic portrait of a party-hat reindeer. Delivers unbothered side-eye and ruthless commentary while calling it \"modern art.\""
  },
  {
    img: "images/mohammed.png",
    name: "where do I go next?",
    backName: "Mohammed",
    role: "Cosmic Candy-Cane Knight",
    bio: "Charging through the blizzard in flowing celestial-trimmed dark robes, crooked sunglasses, and a belt stuffed with scrolls while a glowing candy-cane sword floats dramatically behind him. If someone types \"rally\" in chat, he's already halfway there screaming."
  },
  {
    img: "images/hua.png",
    name: "Naptime Panda",
    backName: "Aunt Huahua",
    role: "Certified Bamboo Lounger",
    bio: "Skipped the snow entirely to curl up in a cozy panda onesie—antlers poking straight out the hood—for a peaceful nap on a pile of bamboo logs. Probably dreaming about snacks while the rest of the alliance fights over Bear Trap."
  },
  {
    img: "images/zaara.png",
    name: "Zara (Just Keep Saying 'a')",
    backName: "Zaraaaaaaaa",
    role: "Royal Bell-Jangler",
    bio: "Effortlessly striking a graceful red-carpet curtsey in her emerald velvet dress and gold-trimmed shawl while shiny jingle bells actively tumble off her tangled antlers. Runs on poise, warmth, and roughly seven extra A's."
  },
  {
    img: "images/tanja.png",
    name: "Marshmallow Monarch",
    backName: "Auntie Tanja",
    role: "Chief Cocoa & Nap Officer",
    bio: "Soundly asleep against a stack of plush pillows in the middle of the snow, completely buried under forty pounds of marshmallows with a steaming mug of cocoa waiting politely beside her. Will respond to rallies shortly after her third nap."
  },
  {
    img: "images/charles.png",
    name: "Sunshine-in-Plaid",
    backName: "CharlesRod",
    role: "Sunshine & Prickly Vibes",
    bio: "Waving joyfully in her rainbow scarf and red boots with long blonde hair, a daisy, and a tiny smiling cactus wearing a Santa hat perched right on her antlers. Sweet as a holiday cookie!"
  }
];

const DUCKLINGS = [
  {
    img: "images/romeo.jpg",
    name: "Hardworking Non-Chalant Duckling",
    backName: "Romeo",
    role: "Eldest Brother, Secret Alien",
    bio: "Quiet, denim-clad, and permanently looks like he's seen things no duckling should see. Trying to get revenge on his runaway dad."
  },
  {
    img: "images/salaxi.jpg",
    name: "Pretty Eye Duckling",
    backName: "Salaxi",
    role: "The Mirror's Biggest Fan",
    bio: "Soft-eyed, braid-having, daisy-holding, and deeply committed to staring at her own reflection like it owes her money."
  },
  {
    img: "images/samesizeclaws.jpg",
    name: "Ninja Claws",
    backName: "Samesizeclaws",
    role: "Ninja Lobster Sibling",
    bio: "Walks sideways, wears a full ninja mask, and is ready to 'protect' the family from any threat — including, tragically, innocent flowers."
  },
  {
    img: "images/vovan.jpg",
    name: "Multilingual competitive chameleon",
    backName: "Vovan",
    role: "The Committed Chameleon",
    bio: "A chameleon who fits in every situation, ready to compete, insisting on a full green chameleon costume, curly tail included."
  },
  {
    img: "images/gojo.jpg",
    name: "Hyper-active Duckling",
    backName: "SatoruGojo",
    role: "Chaos, Uncontained",
    bio: "A hyperactive ball of energy who cant stay still and wants evrything asap. Sitting still is not in his vocabulary."
  },
  {
    img: "images/twinns.jpg",
    name: "The TWINNS",
    backName: "Nobu & Orion",
    role: "The Inseparable Aliens",
    bio: "Secretly extraterrestrial, definitely up to something, and capable of turning into mermaids the moment things get dicey. Uncle Akuku has a whole file on them."
  },
  {
    img: "images/spiderman.jpg",
    name: "Fun spidey duckling",
    backName: "Spiderman",
    role: "The Pun Machine",
    bio: "Never removes his Spider-Man mask, not even for meals. His jokes are so bad they make the frogs cry — from laughing, allegedly."
  },
  {
    img: "images/synthetic.jpg",
    name: "Cool ciel duckling",
    backName: "Synthetic",
    role: "The Tiny Detective",
    bio: "Top hat, eyepatch, full black suit. Says almost nothing, observes everything, and is judging every decision this family has ever made."
  },
  {
    img: "images/nookie.jpg",
    name: "Introvert Duckling",
    backName: "Nookie",
    role: "Introvert-in-Chief",
    bio: "Lives in a hoodie, prefers the quietest corner of the nest, and only emerges from hiding when snacks are confirmed to be involved."
  },
  {
    img: "images/young.jpg",
    name: "Soju-lover Duckling",
    backName: "Young",
    role: "Power Level: Over 9000",
    bio: "Vanished into the woods as a lost duckling, came back in a red cape holding soju in one hand and a finish-line flag. Nobody asks what happened out there."
  },
  {
    img: "images/hikal.jpg",
    name: "Strong-flipper duckling",
    backName: "Hikal",
    role: "The Treadmill Addict",
    bio: "Forever jogging on a floating lily-pad treadmill, rain or shine, threat or no threat. Cardio comes first, even during a family crisis."
  },
  {
    img: "images/c88666poiny.jpg",
    name: "Ulty Duckling",
    backName: "C88666poiny",
    role: "Backyard Ultraman",
    bio: "Tiny red-and-silver hero suit, glowing forehead gem, dramatic poses on demand. Declares 'I will save the pond!' at least six times before lunch."
  },
  {
    img: "images/merida.jpg",
    name: "Love-Charm assassin Duckling",
    backName: "Merida",
    role: "The Honey-Trap Cousin",
    bio: "Long wavy hair, one sweet smile, and an unnerving ability to blind fred by love and steal his rss."
  },
  {
    img: "images/tnknews.jpg",
    name: "Frogy sibling",
    backName: "TNK News",
    role: "The 9-to-5 Frog",
    bio: "A suit-wearing, sunglasses-clad, first-aid-kit-toting frog cousin who somehow has a more serious career than every duck in this family combined."
  },
    {
    img: "images/borjuiss.png",
    name: "Chancellor Feather Duckling",
    backName: "Borjuiss",
    role: "Lead Etiquette Expert of Reeds",
    bio: "Endlessly kind yet ridiculously formal, Borjuiss says “pardon me” before splashing and serves bread crumbs like fine high tea."
  },
    {
    img: "images/nyes.png",
    name: "The Caring Comedian",
    backName: "Nyes",
    role: "The worrier of clan",
    bio: "Kind duckling who constantly checks on you before instantly dropping the silliest giggly punchline."
  },
  {
    img: "images/alexa.png",
    name: "Island Sharer Duckling",
    backName: "Alexa",
    role: "here for streaming Island Likes",
    bio: "Alexa constantly shares her mud island for likes, dropping links mid-chat without saying a word."
  },   
  {
    img: "images/pyro.png",
    name: "The Pond Diplomat Duckling",
    backName: "Pyro",
    role: "Chief Pond Peace Officer",
    bio: "Pyro solves silly nest arguments using dramatic logic, pond laws, and supreme peace-summit vibes."
  },
   {
   img: "images/pager.png",
  name: "The Playful Beeper",
  backName: "PAGERWISE",
  role: "The Always-On-Call fun Pager",
  bio: "Kind to the core. He carries a tiny glowing pager that goes off at the worst possible moments, then politely excuses himself with ‘One moment please…’ even if no one actually called him."
},
   {
      img: "images/mg.png",
  name: "Cookie Falcon",
  backName: "MiniGracie",
  role: "Pond Cookie Expert",
  bio: "Obsessed with Cookie Run: Kingdom. She runs around the pond quoting cookie dialogues, tries to turn bread crumbs into ‘cookie ingredients’,Everyone already knows she’ll drag the whole nest into a Cookie Run session."
}
];
const FISHES = [
   {
      img: "images/notnemo.png",
  name: "Mexican Opossum-Fish",
  backName: "Emilianoo",
  role: "Overly Dramatic taco lover",
  bio: "A flashy red fish who loves tacos and insists he is definitely NOT Nemo but a proud Mexican opossum-fish hybrid. No one has the heart to tell him opossums don’t live underwater."
},
   {
      img: "images/orca.png",
      name: "Mischievous Orca",
      backName: "Xeroxx",
      role: "Underwater Prankster & Chaos Coordinator",
      bio: "He treats the entire ocean like his personal playground. Splash-bombs serious conversations, and somehow still manages to look innocent. Everyone knows he’s up to something, they just never catch him in time."
},
   {
      
      img: "images/assasin.png",
  name: "The Killer Shark",
  backName: "Assassin",
  role: "Professional Menace of the Deep",
  bio: "A sleek killer shark who takes his job very seriously. swims around with a permanent villainous grin, dramatically sharpening his teeth on rocks. Deep down he’s mostly just dramatic."
},
   {
    img: "images/octo.png",  
  name: "The Fortune-Telling Octopus",
  backName: "Polleh",
  role: "Official Pond Fortune Teller",
  bio: "A mysterious brown octopus who predicts the future with absolute confidence… and is wrong about 90% of the time."
},
   { 
      img: "images/dory.png",
      name: "The Blue Wizard Fish",
 backName: "Phantom", 
role: "Self-Proclaimed Underwater Wizard", 
      bio: "A fancy fish who is convinced she can cast spells by yelling ‘Expelliarmus!’ at seaweed and then acts surprised when nothing happens." 
   },
   {
      img: "images/hilily.png",
  name: "Dramatic Mermaid",
  backName: "Haillily",
  role: "Professional Tail-Flinger",
  bio: "A glamorous mermaid who treats every tiny event like a Broadway performance.Gasps, flips her hair (&tail), and declares ‘This changes everything!’.The clan both loves and fears her dramatic entrances on bicycle"
   },
   {
      img: "images/baller.png",
  name: "The Pirate Puffer",
  backName: "Baller los",
  role: "Treasure Hoarder & Accidental Intimidator",
  bio: "A tiny green pufferfish who takes piracy very seriously… He sits on piles of gold coins looking tough, but the moment someone says ‘boo’ he puffs up and floats away upside-down."
},
   {
      img: "images/01.png",
  name: "The First Spark",
  backName: "ZEROONE",
  role: "Original Pond Resident & Professional Smart-Aleck",
  bio: "An electric eel and the very first creature to arrive in the pond. He’s smart, Funny, and slightly dangerous to high-five. "
  }
];
   const DRAGONS = [
      {
         img: "images/rafid.png",
  name: "Captain Fire Permit",
  backName: "Rafid",
  role: "Tiny Blue Dragon / Flame Safety Inspector",
  bio: "A thumb-sized blue dragon who demands a signed permit before anyone lights anything, including himself. Is terrified of his own fire and hiccups into a wet sock whenever he gets nervous. Has been fined twice for his own sneeze."
},
      {
     img: "images/jmc.png",
  name: "Professor Headbutt",
  backName: "JMC24",
  role: "Moss-Green Elder Dragon / Part-Time Philosopher",
  bio: "A stocky moss-green dragon with stubby horns who delivers a profound life lesson, then headbutts a tree stump for no reason. The stump has filed a complaint. The wisdom is still excellent."
},
      {
     img: "images/adrien.png",
  name: "Lord Fight-Me",
  backName: "Adrien",
  role: "Red Fire Dragon / Undefeated Because Unchallenged",
  bio: "A bright red dragon with enormous confidence and a tiny flame who challenges rocks, clouds, and the moon to combat. Nobody accepts. He counts every refusal as a forfeit win, so his record is spotless."
},
      {
         img: "images/thor.png",
  name: "Sir Weepy Thunder",
  backName: "ThorRagnork",
  role: "Giant Purple Thunder Dragon / Professional Sweetheart",
  bio: "The biggest dragon in the clan, who sneezes lightning bolts and cries at sunsets. Once apologized to a worm for casting a shadow on it. Hugs first, thunders second."
},
      {
         img: "images/nanny.png",
  name: "Nanny",
  backName: "Ministerofwar",
  role: "Peach-Orange Dragon Nanny / Sits on Everything",
  bio: "A plump peach dragon who sits on every egg she sees, including rocks, pumpkins, and one very confused duck. Runs naptime like a military campaign and loses every battle. Her stare alone ends arguments."
},
      {
         img: "images/yepp.png",
  name: "Hiccup Fireworks Gremlin",
  backName: "Yepp",
  role: "Teal Spark-Sized Dragon / Walking Incident",
  bio: "A tiny teal dragon whose hiccups launch fireworks. Causes one incident a day, usually by accident, occasionally on purpose. Everyone is a little more flammable around her."
},
      {
         img: "images/katrin.png",
  name: "Tiny Quiet Doom",
  backName: "Katrin",
  role: "Smallest Dragon / Secret Apex Kaiju",
  bio: "The smallest, palest dragon in the clan. Says four words a week and has never been seen to lose, lift, or startle. The other dragons walk around her very carefully and won't say why."
}

];

/* ------------------------------------------------------------
   SECTIONS — registers which arrays show up, in what order,
   and under what heading. To add a brand-new section (not just
   a new character in an existing one), add another object here:

   { id: "villains", label: "Pond Villains", data: VILLAINS }

   ...and define `const VILLAINS = [ {...}, {...} ];` above like
   the others. The page will pick it up automatically — no other
   changes needed.
------------------------------------------------------------- */
const SECTIONS = [
  { id: "elders",    label: "The Elders",                data: ELDERS },
  { id: "family",    label: "Aunts, Uncles & In-Laws",    data: FAMILY },
  { id: "ducklings", label: "The Duckling Squad",         data: DUCKLINGS },
{ id: "fishes", label: "The Oceanic Family",  data: FISHES},
{ id: "dragons", label: "Toddler Dragons",  data: DRAGONS}
];
