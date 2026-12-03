// wordBank.js — the game's dictionary and its ladder levels.
// Every word a player may step on must appear in WORDS. LEVELS lists each climb:
// the start word, the target word, and par (the fewest moves a perfect climb needs).
// The dictionary is deliberately small and hand-checked: it holds every word on
// every level's solution path plus common neighbours a player is likely to try.

const THREE = [
  "act","add","age","ago","aid","aim","air","ale","all","and","ant","any","ape","apt","arc","are","arm","art","ash","ask","ate","awe",
  "bad","bag","ban","bar","bat","bay","bed","bee","beg","bet","bib","bid","big","bin","bit","bow","box","boy","bud","bug","bun","bus","but","buy",
  "cab","can","cap","car","cat","cog","con","cop","cot","cow","coy","cry","cub","cue","cup","cut",
  "dab","dad","dam","day","den","dew","did","die","dig","dim","dip","doc","doe","dog","dot","dry","dub","due","dug",
  "ear","eat","eel","egg","ego","elf","elk","elm","end","era","eve","ewe","eye",
  "fan","far","fat","fed","fee","few","fig","fin","fir","fit","fix","flu","fly","fog","for","fox","fry","fun","fur",
  "gag","gal","gap","gas","gay","gem","get","gig","gin","got","gum","gun","gut","guy","gym",
  "had","hag","ham","has","hat","hay","hen","her","hew","hey","hid","hip","his","hit","hog","hop","hot","how","hub","hue","hug","hum","hut",
  "ice","ill","ink","inn","ion","ire","its","ivy",
  "jab","jag","jam","jar","jaw","jay","jet","jig","job","jog","jot","joy","jug","jut",
  "keg","ken","key","kid","kin","kit",
  "lab","lad","lag","lam","lap","law","lay","led","leg","let","lid","lie","lip","lit","log","lot","low",
  "mad","man","map","mar","mat","may","men","met","mew","mid","mix","mob","mop","mug","mum",
  "nab","nag","nap","nay","net","new","nil","nip","nit","nod","nor","not","now","nub","nun","nut",
  "oak","oat","odd","ode","off","oft","oil","old","one","opt","orb","ore","our","out","owl","own",
  "pad","pal","pan","pap","par","pat","paw","pay","pea","peg","pen","pep","per","pet","pew","pie","pig","pin","pip","pit","ply","pod","pop","pot","pow","pry","pub","pug","pun","pup","put",
  "rag","ram","ran","rap","rat","raw","ray","red","ref","rib","rid","rig","rim","rip","rob","rod","roe","rot","row","rub","rue","rug","rum","run","rut","rye",
  "sad","sag","sap","sat","saw","say","sea","see","set","sew","she","shy","sib","sic","sin","sip","sir","sis","sit","six","ski","sky","sly","sob","sod","son","sop","sot","sow","soy","spa","spy","sty","sub","sue","sum","sun","sup",
  "tab","tad","tag","tam","tan","tap","tar","tat","tax","tea","ted","tee","ten","the","thy","tic","tie","til","tin","tip","toe","tog","ton","too","top","tot","tow","toy","try","tub","tug","tum","tun","tut","two",
  "urn","use",
  "van","vat","vet","via","vie","vim","vow",
  "wad","wag","wan","war","was","wax","way","web","wed","wee","wet","who","why","wig","win","wit","wok","won","woo",
  "yak","yam","yap","yaw","yea","yep","yes","yet","yew","yin","yip","you",
  "zap","zen","zig","zip","zoo",
];

// Four-letter words: every solution-path word, plus neighbours worth trying.
const FOUR = [
  "cold","cord","card","ward","warm","gold","goad","load","lead","love","hove","have","hate",
  "head","heal","teal","tell","tall","tail","word","work","wore","core","care","case","came","game",
  "bold","hold","mold","told","fold","sold","cola","colt","cope","cops","copy","cork","corn","cost",
  "crab","crew","crib","crop","crow","cube","cure","curl","cute","cuts","dace","dame","damp","dare",
  "dark","dart","dash","data","date","dawn","daze","dead","deaf","deal","dean","dear","debt","deck",
  "deed","deem","deep","deer","deft","defy","deli","dell","demi","demo","dent","deny","dewy","dice",
  "died","diet","digs","dime","dine","ding","dirt","disc","dish","disk","dive","dock","does","dogs",
  "dojo","doll","dome","done","doom","door","dose","dote","dots","down","doze","drag","dram","drat",
  "draw","dray","dreg","drip","drop","drum","drug","dual","duck","duct","duds","duel","dues","duet",
  "duff","dugs","duke","dull","duly","dumb","dump","dune","dung","dunk","duns","dupe","dusk","dust",
  "duty","gate","gave","gaze","gear","gems","gene","gent","germ","gets","gift","gild","gill","gilt",
  "gins","gird","girl","girt","gist","give","glad","glam","goat","gobs","gods","goer","goes","goff",
  "golf","gone","gong","good","goof","goon","gore","gory","gosh","goth","gout","gown","grab","gram",
  "gran","grat","gray","grew","grey","grid","grim","grin","grip","grit","grog","grot","grow","grub",
  "grue","grum",
  // Swap-friendly words: pairs a neighbour swap turns into each other.
  "spot","stop","form","from","pots","tops","post","lost","slot","lots","evil","live","veil","vile",
];

export const WORDS = new Set([...THREE, ...FOUR]);

export const LEVELS = [
  { name: "First Rungs", start: "CAT", target: "DOG", par: 3,
    path: ["CAT", "COT", "DOT", "DOG"] },
  { name: "Weather Change", start: "COLD", target: "WARM", par: 4,
    path: ["COLD", "CORD", "CARD", "WARD", "WARM"] },
  { name: "Alchemy", start: "GOLD", target: "LEAD", par: 3,
    path: ["GOLD", "GOAD", "LOAD", "LEAD"] },
  { name: "Farm Swap", start: "PIG", target: "COW", par: 4,
    path: ["PIG", "FIG", "FOG", "COG", "COW"] },
  { name: "Feelings", start: "LOVE", target: "HATE", par: 3,
    path: ["LOVE", "HOVE", "HAVE", "HATE"] },
  { name: "Head to Toe", start: "HEAD", target: "TAIL", par: 5,
    path: ["HEAD", "HEAL", "TEAL", "TELL", "TALL", "TAIL"] },
  { name: "The Long Climb", start: "WORD", target: "GAME", par: 7,
    path: ["WORD", "WORK", "WORE", "CORE", "CARE", "CASE", "CAME", "GAME"] },
];

export function isWord(word) {
  return WORDS.has(word.toLowerCase());
}
