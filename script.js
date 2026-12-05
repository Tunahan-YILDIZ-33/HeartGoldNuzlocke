const ITEMS = [
    "pick_",
    "adamant-orb",
    "apicot-berry",
    "babiri-berry",
    "berry-juice",
    "black-belt",
    "black-glasses",
    "black-sludge",
    "bright-powder",
    "charcoal",
    "charti-berry",
    "chesto-berry",
    "chilan-berry",
    "choice-band",
    "choice-scarf",
    "choice-specs",
    "chople-berry",
    "coba-berry",
    "colbur-berry",
    "custap-berry",
    "damp-rock",
    "deep-sea-scale",
    "deep-sea-tooth",
    "draco-plate",
    "dragon-fang",
    "dread-plate",
    "earth-plate",
    "expert-belt",
    "fist-plate",
    "flame-orb",
    "flame-plate",
    "focus-sash",
    "full-incense",
    "ganlon-berry",
    "grepa-berry",
    "grip-claw",
    "griseous-orb",
    "haban-berry",
    "hard-stone",
    "heat-rock",
    "icicle-plate",
    "icy-rock",
    "insect-plate",
    "iron-plate",
    "kasib-berry",
    "kebia-berry",
    "kelpsy-berry",
    "kings-rock",
    "lagging-tail",
    "lansat-berry",
    "lax-incense",
    "leftovers",
    "leppa-berry",
    "liechi-berry",
    "life-orb",
    "light-ball",
    "light-clay",
    "lucky-punch",
    "lum-berry",
    "lustrous-orb",
    "magnet",
    "meadow-plate",
    "metal-coat",
    "metal-powder",
    "metronome",
    "micle-berry",
    "mind-plate",
    "miracle-seed",
    "muscle-band",
    "mystic-water",
    "never-melt-ice",
    "occa-berry",
    "odd-incense",
    "passho-berry",
    "payapa-berry",
    "petaya-berry",
    "poison-barb",
    "power-herb",
    "quick-claw",
    "quick-powder",
    "razor-claw",
    "razor-fang",
    "rindo-berry",
    "rock-incense",
    "rose-incense",
    "salac-berry",
    "scope-lens",
    "sea-incense",
    "sharp-beak",
    "shed-shell",
    "shell-bell",
    "shuca-berry",
    "silk-scarf",
    "silver-powder",
    "sitrus-berry",
    "sky-plate",
    "smooth-rock",
    "soft-sand",
    "soul-dew",
    "spell-tag",
    "splash-plate",
    "spooky-plate",
    "starf-berry",
    "stick",
    "sticky-barb",
    "stone-plate",
    "tanga-berry",
    "thick-club",
    "toxic-orb",
    "toxic-plate",
    "twisted-spoon",
    "wacan-berry",
    "wave-incense",
    "white-herb",
    "wide-lens",
    "wise-glasses",
    "yache-berry",
    "zap-plate",
    "zoom-lens",
];

const POKEMONS = [
    "pick",
    "fail",
    "bulbasaur",
    "ivysaur",
    "venusaur",
    "charmander",
    "charmeleon",
    "charizard",
    "squirtle",
    "wartortle",
    "blastoise",
    "caterpie",
    "metapod",
    "butterfree",
    "weedle",
    "kakuna",
    "beedrill",
    "pidgey",
    "pidgeotto",
    "pidgeot",
    "rattata",
    "raticate",
    "spearow",
    "fearow",
    "ekans",
    "arbok",
    "pikachu",
    "raichu",
    "sandshrew",
    "sandslash",
    "nidoran-f",
    "nidorina",
    "nidoqueen",
    "nidoran-m",
    "nidorino",
    "nidoking",
    "clefairy",
    "clefable",
    "vulpix",
    "ninetales",
    "jigglypuff",
    "wigglytuff",
    "zubat",
    "golbat",
    "oddish",
    "gloom",
    "vileplume",
    "paras",
    "parasect",
    "venonat",
    "venomoth",
    "diglett",
    "dugtrio",
    "meowth",
    "persian",
    "psyduck",
    "golduck",
    "mankey",
    "primeape",
    "growlithe",
    "arcanine",
    "poliwag",
    "poliwhirl",
    "poliwrath",
    "abra",
    "kadabra",
    "alakazam",
    "machop",
    "machoke",
    "machamp",
    "bellsprout",
    "weepinbell",
    "victreebel",
    "tentacool",
    "tentacruel",
    "geodude",
    "graveler",
    "golem",
    "ponyta",
    "rapidash",
    "slowpoke",
    "slowbro",
    "magnemite",
    "magneton",
    "farfetchd",
    "doduo",
    "dodrio",
    "seel",
    "dewgong",
    "grimer",
    "muk",
    "shellder",
    "cloyster",
    "gastly",
    "haunter",
    "gengar",
    "onix",
    "drowzee",
    "hypno",
    "krabby",
    "kingler",
    "voltorb",
    "electrode",
    "exeggcute",
    "exeggutor",
    "cubone",
    "marowak",
    "hitmonlee",
    "hitmonchan",
    "lickitung",
    "koffing",
    "weezing",
    "rhyhorn",
    "rhydon",
    "chansey",
    "tangela",
    "kangaskhan",
    "horsea",
    "seadra",
    "goldeen",
    "seaking",
    "staryu",
    "starmie",
    "mr-mime",
    "scyther",
    "jynx",
    "electabuzz",
    "magmar",
    "pinsir",
    "tauros",
    "magikarp",
    "gyarados",
    "lapras",
    "ditto",
    "eevee",
    "vaporeon",
    "jolteon",
    "flareon",
    "porygon",
    "omanyte",
    "omastar",
    "kabuto",
    "kabutops",
    "aerodactyl",
    "snorlax",
    "dratini",
    "dragonair",
    "dragonite",
    "chikorita",
    "bayleef",
    "meganium",
    "cyndaquil",
    "quilava",
    "typhlosion",
    "totodile",
    "croconaw",
    "feraligatr",
    "sentret",
    "furret",
    "hoothoot",
    "noctowl",
    "ledyba",
    "ledian",
    "spinarak",
    "ariados",
    "crobat",
    "chinchou",
    "lanturn",
    "pichu",
    "cleffa",
    "igglybuff",
    "togepi",
    "togetic",
    "natu",
    "xatu",
    "mareep",
    "flaaffy",
    "ampharos",
    "bellossom",
    "marill",
    "azumarill",
    "sudowoodo",
    "politoed",
    "hoppip",
    "skiploom",
    "jumpluff",
    "aipom",
    "sunkern",
    "sunflora",
    "yanma",
    "wooper",
    "quagsire",
    "espeon",
    "umbreon",
    "murkrow",
    "slowking",
    "misdreavus",
    "unown-a",
    "unown-b",
    "unown-c",
    "unown-d",
    "unown-e",
    "unown-f",
    "unown-g",
    "unown-h",
    "unown-i",
    "unown-j",
    "unown-k",
    "unown-l",
    "unown-m",
    "unown-n",
    "unown-o",
    "unown-p",
    "unown-q",
    "unown-r",
    "unown-s",
    "unown-t",
    "unown-u",
    "unown-v",
    "unown-w",
    "unown-x",
    "unown-y",
    "unown-z",
    "unown-question",
    "unown-exclamation",
    "wobbuffet",
    "girafarig",
    "pineco",
    "forretress",
    "dunsparce",
    "gligar",
    "steelix",
    "snubbull",
    "granbull",
    "qwilfish",
    "scizor",
    "shuckle",
    "heracross",
    "sneasel",
    "teddiursa",
    "ursaring",
    "slugma",
    "magcargo",
    "swinub",
    "piloswine",
    "corsola",
    "remoraid",
    "octillery",
    "delibird",
    "mantine",
    "skarmory",
    "houndour",
    "houndoom",
    "kingdra",
    "phanpy",
    "donphan",
    "porygon2",
    "stantler",
    "smeargle",
    "tyrogue",
    "hitmontop",
    "smoochum",
    "elekid",
    "magby",
    "miltank",
    "blissey",
    "larvitar",
    "pupitar",
    "tyranitar",
    "treecko",
    "grovyle", 
    "sceptile",
    "torchic",
    "combusken",
    "blaziken",
    "mudkip",
    "marshtomp",
    "swampert",
    "poochyena",
    "mightyena",
    "zigzagoon",
    "linoone",
    "wurmple",
    "silcoon",
    "beautifly",
    "cascoon",
    "dustox",
    "lotad",
    "lombre",
    "ludicolo",
    "seedot",
    "nuzleaf",
    "shiftry",
    "taillow",
    "swellow",
    "wingull",
    "pelipper",
    "ralts",
    "kirlia",
    "gardevoir",
    "surskit",
    "masquerain",
    "shroomish",
    "breloom",
    "slakoth",
    "vigoroth",
    "slaking",
    "nincada",
    "ninjask",
    "shedinja",
    "whismur",
    "loudred",
    "exploud",
    "makuhita",
    "hariyama",
    "azurill",
    "nosepass",
    "skitty",
    "delcatty",
    "sableye",
    "mawile",
    "aron",
    "lairon",
    "aggron",
    "meditite",
    "medicham",
    "electrike",
    "manectric",
    "plusle",
    "minun",
    "volbeat",
    "illumise",
    "roselia",
    "gulpin",
    "swalot",
    "carvanha",
    "sharpedo",
    "wailmer",
    "wailord",
    "numel",
    "camerupt",
    "torkoal",
    "spoink",
    "grumpig",
    "spinda",
    "trapinch",
    "vibrava",
    "flygon",
    "cacnea",
    "cacturne",
    "swablu",
    "altaria",
    "zangoose",
    "seviper",
    "lunatone",
    "solrock",
    "barboach",
    "whiscash",
    "corphish",
    "crawdaunt",
    "baltoy",
    "claydol",
    "lileep",
    "cradily",
    "anorith",
    "armaldo",
    "feebas",
    "milotic",
    "castform",
    "kecleon",
    "shuppet",
    "banette",
    "duskull",
    "dusclops",
    "tropius",
    "chimecho",
    "absol",
    "wynaut",
    "snorunt",
    "glalie",
    "spheal",
    "sealeo",
    "walrein",
    "clamperl",
    "huntail",
    "gorebyss",
    "relicanth",
    "luvdisc",
    "bagon",
    "shelgon",
    "salamence",
    "beldum",
    "metang",
    "metagross", 
    "turtwig",
    "grotle",
    "torterra",
    "chimchar",
    "monferno",
    "infernape",
    "piplup",
    "prinplup",
    "empoleon",
    "starly",
    "staravia",
    "staraptor",
    "bidoof",
    "bibarel",
    "kricketot",
    "kricketune",
    "shinx",
    "luxio",
    "luxray",
    "budew",
    "roserade",
    "cranidos",
    "rampardos",
    "shieldon",
    "bastiodon",
    "burmy-plant",
    "burmy-sandy",
    "butmy-trash",
    "wormadam-plant",
    "wormadam-sandy",
    "wormadam-trash",
    "mothim",
    "combee",
    "vespiquen",
    "pachirisu",
    "buizel",
    "floatzel",
    "cherubi",
    "cherrim",
    "shellos-east",
    "shellos-west",
    "gastrodon-east",
    "gastrodon-west",
    "ambipom",
    "drifloon",
    "drifblim",
    "buneary",
    "lopunny",
    "mismagius",
    "honchkrow",
    "glameow",
    "purugly",
    "chingling",
    "stunky",
    "skuntank",
    "bronzor",
    "bronzong",
    "bonsly",
    "mime-jr",
    "happiny",
    "chatot",
    "spiritomb",
    "gible",
    "gabite",
    "garchomp",
    "munchlax",
    "riolu",
    "lucario",
    "hippopotas",
    "hippowdon",
    "skorupi",
    "drapion",
    "croagunk",
    "toxicroak",
    "carnivine",
    "finneon",
    "lumineon",
    "mantyke",
    "snover",
    "abomasnow",
    "weavile",
    "magnezone",
    "lickilicky",
    "rhyperior",
    "tangrowth",
    "electivire",
    "magmortar",
    "togekiss",
    "yanmega",
    "leafeon",
    "glaceon",
    "gliscor",
    "mamoswine",
    "porygon-z",
    "gallade",
    "probopass",
    "dusknoir",
    "froslass",
    "rotom",
    "rotom-fan",
    "rotom-frost",
    "rotom-heat",
    "rotom-mow",
    "rotom-wash",
];

const LOCATIONS = [
    "New Bark Town",
    "Route 29",
    "Route 46",
    "Cherrygrove City",
    "Route 30",
    "Route 31",
    "Dark Cave",
    "Violet City",
    "Sprout Tower",
    "Route 32",
    "Ruins of Alph",
    "Union Cave",
    "Route 33",
    "Azalea Town",
    "Slowpoke Well",
    "Ilex Forest",
    "Route 34",
    "Goldenrod City",
    "Route 35",
    "National Park",
    "Route 36",
    "Route 37",
    "Ecruteak City",
    "Burned Tower",
    "Bell Tower",
    "Route 38",
    "Route 39",
    "Olivine City",
    "Route 40",
    "Route 41",
    "Whirl Islands",
    "Cianwood City",
    "Cliff Edge Gate",
    "Route 47",
    "Cliff Cave",
    "Route 48",
    "Safari Zone Gate",
    "Safari Zone",
    "Route 42",
    "Mt. Mortar",
    "Rocket Hideout",
    "Lake of Rage",
    "Route 43",
    "Route 44",
    "Ice Path",
    "Blackthorn City",
    "Dragon's Den",
    "Route 45",
    "Route 27",
    "Tohjo Falls",
    "Route 26",
    "Victory Road",
];

function create_item_box(session_index) {
    const box = document.createElement("div");
    box.className = "item-box";

    const item_title = document.createElement("p");
    item_title.innerHTML = "Session " + session_index; 
    item_title.className = "item-title";

    const item_photo = document.createElement("img");
    item_photo.src = "items/pick_.png";
    item_photo.className = "item-photo";

    const item_select = document.createElement("select");
    item_select.className = "item-select";

    for (const name of ITEMS) {
        const new_option = document.createElement("option");
        new_option.value = name;
        new_option.innerHTML = get_name(name);
        item_select.append(new_option);
    }

    item_select.addEventListener("change", () => {
        item_photo.src = "items/" + item_select.value.toLowerCase() + ".png";
    })

    box.append(item_title, item_photo, item_select)

    return box;
}

function title_(text) {
    let result = "";
    let startOfWord = true;

    for (const letter of text) {
        if (startOfWord) {
            result = result + letter.toUpperCase();
        } else {
            result = result + letter.toLowerCase();
        }

        if (letter === " ") {
            startOfWord = true;
        } else {
            startOfWord = false;
        }
    }

    return result;
}

function get_name(name) {
    let final_name = name;
    if (final_name.includes("-")) {
        final_name = final_name.replace("-", " ");
    }

    final_name = title_(final_name);

    const cases = {
        "Pick": "Pick a Pokémon",
        "Pick_": "Pick an Item",
        "Never Melt Ice": "Never-Melt Ice",
        "Nidoran F": "Nidoran ♀",
        "Nidoran M": "Nidoran ♂",
        "Farfetchd": "Farfetch'd",
        "Mr Mime": "Mr. Mime",
        "Shellos East": "East Coast Shellos",
        "Shellos West": "West Coast Shellos",
        "Gastrodon East": "East Coast Gastrodon",
        "Gastrodon West": "West Coast Gastrodon",
        "Mime Jr": "Mime Jr.",
        "Porygon Z": "Porygon-Z"
    }

    if (Object.hasOwn(cases, final_name)) {
        final_name = cases[final_name]
    }

    return final_name
} 

function create_pokemon_box(location_name){
    /*Title*/

    const title_div = document.createElement("div");
    title_div.className = "title-div";

    const location_title = document.createElement("p");
    location_title.innerHTML = location_name;
    location_title.className = "location-title";

    title_div.append(location_title)

    /*Down Declare*/

    const down_div = document.createElement("div");
    down_div.className = "down-div";

    /*Selection*/

    const selection_div = document.createElement("div");
    selection_div.className = "selection-div";

    const pokemon_select = document.createElement("select");
    pokemon_select.className = "pokemon-select";

    for (const name of POKEMONS) {
        const new_option = document.createElement("option");
        new_option.value = name;
        new_option.innerHTML = get_name(name);
        pokemon_select.append(new_option);
    }

    const name_entry = document.createElement("input");
    name_entry.type = "text";
    name_entry.placeholder = "Pokemon Name";
    name_entry.className = "pokemon-name-entry";

    selection_div.append(pokemon_select, name_entry);

    /*Photo*/

    const photo_div = document.createElement("div");
    photo_div.className = "photo-div";

    const photo = document.createElement("img");
    photo.src = "pokemons/pick.png"
    photo.className = "pokemon-photo";

    pokemon_select.addEventListener("change", () => {
        photo.src = "pokemons/" + pokemon_select.value.toLowerCase() + ".png";
    })

    photo_div.append(photo)

    /*Down Fill*/

    down_div.append(selection_div, photo_div)

    const box = document.createElement("div");
    box.className = "encounter-box";

    box.append(title_div, down_div);

    return box;
}

const DIGITS = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

function to_base62(n) {
    let result = "";

    do {
        result = DIGITS[n % 62] + result;
        n = Math.floor(n / 62);
    } while (n > 0);

    return result.padStart(2, "0");
}

function from_base62(text) {
    let n = 0;

    for (const letter of text) {
        const digit = DIGITS.indexOf(letter);

        if (digit === -1) {
            throw new Error("Invalid character: " + letter);
        }

        n = n * 62 + digit;
    }

    return n;
}


function save_as_string() {
    let string = "";

    const item_selects = document.querySelectorAll(".item-select");
    for (const select of item_selects) {
        const index = ITEMS.indexOf(select.value);
        if (index === -1) {
            throw new Error("Unknown item: " + select.value);
        }
        string += to_base62(index);
    }

    const encounter_boxes = document.querySelectorAll(".encounter-box");
    for (const box of encounter_boxes) {
        const slug = box.querySelector(".pokemon-select").value;
        const nickname = box.querySelector(".pokemon-name-entry").value.trim();

        const index = POKEMONS.indexOf(slug);
        if (index === -1) {
            throw new Error("Unknown Pokemon: " + slug);
        }

        string += to_base62(index) + nickname + "|";
    }

    save_entry.value = string;
}

function load_from_string(string) {
    const item_selects = document.querySelectorAll(".item-select");
    let position = 0;

    for (const select of item_selects) {
        const code = string.slice(position, position + 2);
        const index = from_base62(code);

        select.value = ITEMS[index];
        select.dispatchEvent(new Event("change"));

        position += 2;
    }

    const encounter_boxes = document.querySelectorAll(".encounter-box");
    const pieces = string.slice(position).split("|");

    for (let i = 0; i < encounter_boxes.length; i++) {
        const box = encounter_boxes[i];
        const piece = pieces[i];

        const index = from_base62(piece.slice(0, 2));
        const nickname = piece.slice(2);

        const select = box.querySelector(".pokemon-select");
        select.value = POKEMONS[index];
        select.dispatchEvent(new Event("change"));

        box.querySelector(".pokemon-name-entry").value = nickname;
    }
}

const save_entry = document.getElementById("save-entry");
save_entry.value = "";

const save_button = document.getElementById("save-button");
save_button.addEventListener("click", save_as_string);

const load_button = document.getElementById("load-button");
load_button.addEventListener("click", () => {
    load_from_string(save_entry.value);
});

const item_grid = document.getElementById("item-slots");

for (let i = 0; i < 8; i++) {
    item_grid.append(create_item_box(i+1));
}

const pokemon_grid = document.getElementById("encounter-slots");

for (const location_name of LOCATIONS) {
    pokemon_grid.append(create_pokemon_box(location_name));
}