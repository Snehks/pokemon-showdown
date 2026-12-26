import { Field } from '../../../sim/field';

// [PBO] Custom mod for PBO battle engine.
// PBO has levels > 100, so we always include the level in the details string.
// Vanilla Showdown omits level when level === 100.

// [PBO] Cosmetic event form definitions.
// These are purely visual skins (Halloween, Christmas, Summer, Valentine, Easter)
// that share stats/abilities/moves with their base species.
// Format: [eventId, baseShowdownId, displayName, forme]
// Auto-generated from pokemondata.json — 375 event forms.
export const PBO_EVENT_FORMS: [string, string, string, string][] = [
	["abomasnowc", "abomasnow", "Abomasnow-C", "C"],
	["absolh", "absol", "Absol-H", "H"],
	["absolh2", "absol", "Absol-H2", "H2"],
	["absolh3fullmoon", "absol", "Absol-H3-FullMoon", "H3-FullMoon"],
	["absolh3shadowmoon", "absol", "Absol-H3-ShadowMoon", "H3-ShadowMoon"],
	["absolh4", "absol", "Absol-H4", "H4"],
	["aerodactylh", "aerodactyl", "Aerodactyl-H", "H"],
	["aggronh4", "aggron", "Aggron-H4", "H4"],
	["aggronmegah4", "aggronmega", "Aggron-Mega-H4", "H4"],
	["alakazamh", "alakazam", "Alakazam-H", "H"],
	["alakazamh2", "alakazam", "Alakazam-H2", "H2"],
	["altariac", "altaria", "Altaria-C", "C"],
	["annihilapes", "annihilape", "Annihilape-S", "S"],
	["appletune", "appletun", "Appletun-E", "E"],
	["appline", "applin", "Applin-E", "E"],
	["arbokh4", "arbok", "Arbok-H4", "H4"],
	["arcaninec", "arcanine", "Arcanine-C", "C"],
	["archeopsh4", "archeops", "Archeops-H4", "H4"],
	["armaldoh4", "armaldo", "Armaldo-H4", "H4"],
	["armarougeh4", "armarouge", "Armarouge-H4", "H4"],
	["armoredmewtwo", "mewtwo", "Armored-Mewtwo", "Armored"],
	["azumarille", "azumarill", "Azumarill-E", "E"],
	["azumarillh", "azumarill", "Azumarill-H", "H"],
	["bagonh", "bagon", "Bagon-H", "H"],
	["banetteh", "banette", "Banette-H", "H"],
	["banetteh2", "banette", "Banette-H2", "H2"],
	["banetteh3day", "banette", "Banette-H3-Day", "H3-Day"],
	["banetteh3night", "banette", "Banette-H3-Night", "H3-Night"],
	["banetteh4", "banette", "Banette-H4", "H4"],
	["barraskewdas", "barraskewda", "Barraskewda-S", "S"],
	["beartich", "beartic", "Beartic-H", "H"],
	["bisharph", "bisharp", "Bisharp-H", "H"],
	["blacephalonh", "blacephalon", "Blacephalon-H", "H"],
	["blastoiseh", "blastoise", "Blastoise-H", "H"],
	["blastoiseh2", "blastoise", "Blastoise-H2", "H2"],
	["blastoises", "blastoise", "Blastoise-S", "S"],
	["blisseyh", "blissey", "Blissey-H", "H"],
	["braixenh", "braixen", "Braixen-H", "H"],
	["braixenh2", "braixen", "Braixen-H2", "H2"],
	["breloomh4", "breloom", "Breloom-H4", "H4"],
	["brelooms", "breloom", "Breloom-S", "S"],
	["bulbasaurh", "bulbasaur", "Bulbasaur-H", "H"],
	["bunearye", "buneary", "Buneary-E", "E"],
	["cacturnec", "cacturne", "Cacturne-C", "C"],
	["camerupts", "camerupt", "Camerupt-S", "S"],
	["celebic4", "celebi", "Celebi-C4", "C4"],
	["ceruledgeh4", "ceruledge", "Ceruledge-H4", "H4"],
	["chandelureh4", "chandelure", "Chandelure-H4", "H4"],
	["chandelures", "chandelure", "Chandelure-S", "S"],
	["chanseyh", "chansey", "Chansey-H", "H"],
	["charizardh", "charizard", "Charizard-H", "H"],
	["charizardh2", "charizard", "Charizard-H2", "H2"],
	["charizards", "charizard", "Charizard-S", "S"],
	["charmanderh", "charmander", "Charmander-H", "H"],
	["charmeleonh", "charmeleon", "Charmeleon-H", "H"],
	["chesnaughts", "chesnaught", "Chesnaught-S", "S"],
	["cinderaceh", "cinderace", "Cinderace-H", "H"],
	["cinderaceh4", "cinderace", "Cinderace-H4", "H4"],
	["clefablec", "clefable", "Clefable-C", "C"],
	["clefablec4", "clefable", "Clefable-C4", "C4"],
	["clefairyc", "clefairy", "Clefairy-C", "C"],
	["cloysterc4", "cloyster", "Cloyster-C4", "C4"],
	["cloysterh", "cloyster", "Cloyster-H", "H"],
	["cobalionh4", "cobalion", "Cobalion-H4", "H4"],
	["comfeyh4", "comfey", "Comfey-H4", "H4"],
	["conkeldurrh", "conkeldurr", "Conkeldurr-H", "H"],
	["conkeldurrh2", "conkeldurr", "Conkeldurr-H2", "H2"],
	["corviknighth4", "corviknight", "Corviknight-H4", "H4"],
	["crawdaunth", "crawdaunt", "Crawdaunt-H", "H"],
	["cresseliac", "cresselia", "Cresselia-C", "C"],
	["cresseliah4", "cresselia", "Cresselia-H4", "H4"],
	["crocalors", "crocalor", "Crocalor-S", "S"],
	["cuboneh", "cubone", "Cubone-H", "H"],
	["darmanitanh", "darmanitan", "Darmanitan-H", "H"],
	["dartrixs", "dartrix", "Dartrix-S", "S"],
	["decidueyehisuis", "decidueyehisui", "Decidueye-Hisui-S", "S"],
	["delibirdc4", "delibird", "Delibird-C4", "C4"],
	["delphoxh", "delphox", "Delphox-H", "H"],
	["delphoxh2", "delphox", "Delphox-H2", "H2"],
	["delphoxh4", "delphox", "Delphox-H4", "H4"],
	["diggersbye", "diggersby", "Diggersby-E", "E"],
	["dippline", "dipplin", "Dipplin-E", "E"],
	["dragapulth", "dragapult", "Dragapult-H", "H"],
	["dragapulth2", "dragapult", "Dragapult-H2", "H2"],
	["dragonitec", "dragonite", "Dragonite-C", "C"],
	["dragonites", "dragonite", "Dragonite-S", "S"],
	["eeveeh", "eevee", "Eevee-H", "H"],
	["eeveeh2", "eevee", "Eevee-H2", "H2"],
	["eevees", "eevee", "Eevee-S", "S"],
	["electabuzzh", "electabuzz", "Electabuzz-H", "H"],
	["electivirec", "electivire", "Electivire-C", "C"],
	["electivireh", "electivire", "Electivire-H", "H"],
	["empoleonh4", "empoleon", "Empoleon-H4", "H4"],
	["empoleons", "empoleon", "Empoleon-S", "S"],
	["enteih", "entei", "Entei-H", "H"],
	["enteih2", "entei", "Entei-H2", "H2"],
	["enteih3", "entei", "Entei-H3", "H3"],
	["espathrav", "espathra", "Espathra-V", "V"],
	["espeonh", "espeon", "Espeon-H", "H"],
	["espeons", "espeon", "Espeon-S", "S"],
	["excadrills", "excadrill", "Excadrill-S", "S"],
	["exeggcutee", "exeggcute", "Exeggcute-E", "E"],
	["exeggutoralolae", "exeggutoralola", "Exeggutor-Alola-E", "E"],
	["exeggutore", "exeggutor", "Exeggutor-E", "E"],
	["feebash", "feebas", "Feebas-H", "H"],
	["fennekinh", "fennekin", "Fennekin-H", "H"],
	["fennekinh2", "fennekin", "Fennekin-H2", "H2"],
	["ferrothorns", "ferrothorn", "Ferrothorn-S", "S"],
	["flapplee", "flapple", "Flapple-E", "E"],
	["flareonh", "flareon", "Flareon-H", "H"],
	["flareonh2", "flareon", "Flareon-H2", "H2"],
	["flittlev", "flittle", "Flittle-V", "V"],
	["flygonc4", "flygon", "Flygon-C4", "C4"],
	["frillishh4", "frillish", "Frillish-H4", "H4"],
	["froakies", "froakie", "Froakie-S", "S"],
	["frogadiers", "frogadier", "Frogadier-S", "S"],
	["fuecocos", "fuecoco", "Fuecoco-S", "S"],
	["galladeh", "gallade", "Gallade-H", "H"],
	["galladev", "gallade", "Gallade-V", "V"],
	["garchompc", "garchomp", "Garchomp-C", "C"],
	["garchomph", "garchomp", "Garchomp-H", "H"],
	["garchompmegas", "garchompmega", "Garchomp-Mega-S", "S"],
	["garchomps", "garchomp", "Garchomp-S", "S"],
	["gardevoirh", "gardevoir", "Gardevoir-H", "H"],
	["gardevoirh2", "gardevoir", "Gardevoir-H2", "H2"],
	["gardevoirh4", "gardevoir", "Gardevoir-H4", "H4"],
	["gardevoirmegah2", "gardevoirmega", "Gardevoir-Mega-H2", "H2"],
	["gardevoirv", "gardevoir", "Gardevoir-V", "V"],
	["gastrodons", "gastrodon", "Gastrodon-S", "S"],
	["genesecte", "genesect", "Genesect-E", "E"],
	["gengarh", "gengar", "Gengar-H", "H"],
	["gengarh2", "gengar", "Gengar-H2", "H2"],
	["gengarh3", "gengar", "Gengar-H3", "H3"],
	["gholdengoc4", "gholdengo", "Gholdengo-C4", "C4"],
	["gigalithc", "gigalith", "Gigalith-C", "C"],
	["gimmighoulc4", "gimmighoul", "Gimmighoul-C4", "C4"],
	["glaceonh", "glaceon", "Glaceon-H", "H"],
	["glaceons", "glaceon", "Glaceon-S", "S"],
	["gligarh", "gligar", "Gligar-H", "H"],
	["gliscorh", "gliscor", "Gliscor-H", "H"],
	["granbullh4", "granbull", "Granbull-H4", "H4"],
	["greninjas", "greninja", "Greninja-S", "S"],
	["greninjas2", "greninja", "Greninja-S2", "S2"],
	["grimmsnarlc", "grimmsnarl", "Grimmsnarl-C", "C"],
	["grimmsnarlh", "grimmsnarl", "Grimmsnarl-H", "H"],
	["guzzlordh4", "guzzlord", "Guzzlord-H4", "H4"],
	["gyaradosh", "gyarados", "Gyarados-H", "H"],
	["gyaradosh2", "gyarados", "Gyarados-H2", "H2"],
	["gyaradosh3", "gyarados", "Gyarados-H3", "H3"],
	["hatennah", "hatenna", "Hatenna-H", "H"],
	["hatterenec4", "hatterene", "Hatterene-C4", "C4"],
	["hattereneh", "hatterene", "Hatterene-H", "H"],
	["hattremh", "hattrem", "Hattrem-H", "H"],
	["heatranh", "heatran", "Heatran-H", "H"],
	["helioliskc4", "heliolisk", "Heliolisk-C4", "C4"],
	["heracrossh", "heracross", "Heracross-H", "H"],
	["hippowdons", "hippowdon", "Hippowdon-S", "S"],
	["hoopah4", "hoopa", "Hoopa-H4", "H4"],
	["hoopaunboundh4", "hoopaunbound", "Hoopa-Unbound-H4", "H4"],
	["houndoomh", "houndoom", "Houndoom-H", "H"],
	["hydrapplee", "hydrapple", "Hydrapple-E", "E"],
	["hydreigonc", "hydreigon", "Hydreigon-C", "C"],
	["hydreigonh", "hydreigon", "Hydreigon-H", "H"],
	["indeedeec", "indeedee", "Indeedee-C", "C"],
	["indeedeev", "indeedee", "Indeedee-V", "V"],
	["infernapeh4", "infernape", "Infernape-H4", "H4"],
	["infernapes", "infernape", "Infernape-S", "S"],
	["inteleonh", "inteleon", "Inteleon-H", "H"],
	["ivysaurh", "ivysaur", "Ivysaur-H", "H"],
	["jellicenth4", "jellicent", "Jellicent-H4", "H4"],
	["jirachih", "jirachi", "Jirachi-H", "H"],
	["jolteonh", "jolteon", "Jolteon-H", "H"],
	["kabutopsh", "kabutops", "Kabutops-H", "H"],
	["kabutopsh4", "kabutops", "Kabutops-H4", "H4"],
	["kangaskhanh", "kangaskhan", "Kangaskhan-H", "H"],
	["keldeoh", "keldeo", "Keldeo-H", "H"],
	["keldeoh2", "keldeo", "Keldeo-H2", "H2"],
	["keldeoh3", "keldeo", "Keldeo-H3", "H3"],
	["keldeoh4", "keldeo", "Keldeo-H4", "H4"],
	["keldeoresoluteh", "keldeoresolute", "Keldeo-Resolute-H", "H"],
	["keldeoresoluteh2", "keldeoresolute", "Keldeo-Resolute-H2", "H2"],
	["keldeoresoluteh3", "keldeoresolute", "Keldeo-Resolute-H3", "H3"],
	["keldeoresoluteh4", "keldeoresolute", "Keldeo-Resolute-H4", "H4"],
	["kingdrah", "kingdra", "Kingdra-H", "H"],
	["kingdrah2", "kingdra", "Kingdra-H2", "H2"],
	["kingdras", "kingdra", "Kingdra-S", "S"],
	["kirliah", "kirlia", "Kirlia-H", "H"],
	["klefkih4", "klefki", "Klefki-H4", "H4"],
	["kommooe", "kommoo", "Kommo-o-E", "E"],
	["laprass", "lapras", "Lapras-S", "S"],
	["laprass2", "lapras", "Lapras-S2", "S2"],
	["latiash4", "latias", "Latias-H4", "H4"],
	["latiass", "latias", "Latias-S", "S"],
	["latiass2", "latias", "Latias-S2", "S2"],
	["latiass3", "latias", "Latias-S3", "S3"],
	["latioss", "latios", "Latios-S", "S"],
	["latioss2", "latios", "Latios-S2", "S2"],
	["latioss3", "latios", "Latios-S3", "S3"],
	["leafeonh", "leafeon", "Leafeon-H", "H"],
	["leafeons", "leafeon", "Leafeon-S", "S"],
	["lilliganthisuis", "lilliganthisui", "Lilligant-Hisui-S", "S"],
	["lopunnye", "lopunny", "Lopunny-E", "E"],
	["lopunnyh4", "lopunny", "Lopunny-H4", "H4"],
	["lucarioc", "lucario", "Lucario-C", "C"],
	["lucarioh", "lucario", "Lucario-H", "H"],
	["lucarioh2", "lucario", "Lucario-H2", "H2"],
	["lucarioh4", "lucario", "Lucario-H4", "H4"],
	["lucariomegah4", "lucariomega", "Lucario-Mega-H4", "H4"],
	["ludicolos", "ludicolo", "Ludicolo-S", "S"],
	["luxrayh4", "luxray", "Luxray-H4", "H4"],
	["machampc4", "machamp", "Machamp-C4", "C4"],
	["magikarph", "magikarp", "Magikarp-H", "H"],
	["magikarph2", "magikarp", "Magikarp-H2", "H2"],
	["magikarph3", "magikarp", "Magikarp-H3", "H3"],
	["magnezonec4", "magnezone", "Magnezone-C4", "C4"],
	["mamoswinec", "mamoswine", "Mamoswine-C", "C"],
	["mamoswineh", "mamoswine", "Mamoswine-H", "H"],
	["mandibuzzh", "mandibuzz", "Mandibuzz-H", "H"],
	["manectricc4", "manectric", "Manectric-C4", "C4"],
	["mantinec4", "mantine", "Mantine-C4", "C4"],
	["marowakalolah", "marowakalola", "Marowak-Alola-H", "H"],
	["marowakh", "marowak", "Marowak-H", "H"],
	["mausholdv", "maushold", "Maushold-V", "V"],
	["mawileh", "mawile", "Mawile-H", "H"],
	["medichamc", "medicham", "Medicham-C", "C"],
	["medichammegac", "medichammega", "Medicham-Mega-C", "C"],
	["meowscaradac", "meowscarada", "Meowscarada-C", "C"],
	["metagrossh4", "metagross", "Metagross-H4", "H4"],
	["mewh", "mew", "Mew-H", "H"],
	["mewh2", "mew", "Mew-H2", "H2"],
	["mewh4", "mew", "Mew-H4", "H4"],
	["miloticc4", "milotic", "Milotic-C4", "C4"],
	["milotich", "milotic", "Milotic-H", "H"],
	["milotics", "milotic", "Milotic-S", "S"],
	["miniorc4", "minior", "Minior-C4", "C4"],
	["munchlaxc", "munchlax", "Munchlax-C", "C"],
	["nidokingc4", "nidoking", "Nidoking-C4", "C4"],
	["nidokingv", "nidoking", "Nidoking-V", "V"],
	["nidoqueenc", "nidoqueen", "Nidoqueen-C", "C"],
	["nidoqueenv", "nidoqueen", "Nidoqueen-V", "V"],
	["ninetalesalolac", "ninetalesalola", "Ninetales-Alola-C", "C"],
	["ninetalesalolac4", "ninetalesalola", "Ninetales-Alola-C4", "C4"],
	["ninetalesh4", "ninetales", "Ninetales-H4", "H4"],
	["ninetaless", "ninetales", "Ninetales-S", "S"],
	["noctowlc4", "noctowl", "Noctowl-C4", "C4"],
	["omastarh", "omastar", "Omastar-H", "H"],
	["pelippers", "pelipper", "Pelipper-S", "S"],
	["phantomblaziken", "blaziken", "Phantom Blaziken", "Phantom"],
	["phantomsceptile", "sceptile", "Phantom Sceptile", "Phantom"],
	["pikachus", "pikachu", "Pikachu-S", "S"],
	["pipluph4", "piplup", "Piplup-H4", "H4"],
	["politoeds", "politoed", "Politoed-S", "S"],
	["poliwrathc4", "poliwrath", "Poliwrath-C4", "C4"],
	["primarinah4", "primarina", "Primarina-H4", "H4"],
	["primarinas", "primarina", "Primarina-S", "S"],
	["prinpluph4", "prinplup", "Prinplup-H4", "H4"],
	["raichualolas", "raichualola", "Raichu-Alola-S", "S"],
	["raichus", "raichu", "Raichu-S", "S"],
	["raikouh", "raikou", "Raikou-H", "H"],
	["raikouh2", "raikou", "Raikou-H2", "H2"],
	["raikouh3", "raikou", "Raikou-H3", "H3"],
	["raltsh", "ralts", "Ralts-H", "H"],
	["regicec", "regice", "Regice-C", "C"],
	["reunicluss", "reuniclus", "Reuniclus-S", "S"],
	["revavroomh4", "revavroom", "Revavroom-H4", "H4"],
	["rhyperiorh4", "rhyperior", "Rhyperior-H4", "H4"],
	["ribombees", "ribombee", "Ribombee-S", "S"],
	["rillaboomh", "rillaboom", "Rillaboom-H", "H"],
	["rioluc", "riolu", "Riolu-C", "C"],
	["rioluh", "riolu", "Riolu-H", "H"],
	["rioluh4", "riolu", "Riolu-H4", "H4"],
	["roseradev", "roserade", "Roserade-V", "V"],
	["sableyeh", "sableye", "Sableye-H", "H"],
	["salamenceh", "salamence", "Salamence-H", "H"],
	["salamenceh2", "salamence", "Salamence-H2", "H2"],
	["salazzleh4", "salazzle", "Salazzle-H4", "H4"],
	["sandslashalolac4", "sandslashalola", "Sandslash-Alola-C4", "C4"],
	["sawsbuckc4", "sawsbuck", "Sawsbuck-C4", "C4"],
	["sceptileh4", "sceptile", "Sceptile-H4", "H4"],
	["scizorh", "scizor", "Scizor-H", "H"],
	["scizorh2", "scizor", "Scizor-H2", "H2"],
	["scizorh3", "scizor", "Scizor-H3", "H3"],
	["scizors", "scizor", "Scizor-S", "S"],
	["scraftyc4", "scrafty", "Scrafty-C4", "C4"],
	["scytherh", "scyther", "Scyther-H", "H"],
	["scytherh2", "scyther", "Scyther-H2", "H2"],
	["scytherh3", "scyther", "Scyther-H3", "H3"],
	["scythers", "scyther", "Scyther-S", "S"],
	["sharpedoh", "sharpedo", "Sharpedo-H", "H"],
	["sharpedos", "sharpedo", "Sharpedo-S", "S"],
	["shayminlandginkgo", "shaymin", "Shaymin-Land-Ginkgo", "Land-Ginkgo"],
	["shayminlandhydrangea", "shaymin", "Shaymin-Land-Hydrangea", "Land-Hydrangea"],
	["shayminlandsakura", "shaymin", "Shaymin-Land-Sakura", "Land-Sakura"],
	["shayminskyginkgo", "shayminsky", "Shaymin-Sky-Ginkgo", "Sky-Ginkgo"],
	["shayminskyhydrangea", "shayminsky", "Shaymin-Sky-Hydrangea", "Sky-Hydrangea"],
	["shayminskysakura", "shayminsky", "Shaymin-Sky-Sakura", "Sky-Sakura"],
	["shelgonh", "shelgon", "Shelgon-H", "H"],
	["shellderh", "shellder", "Shellder-H", "H"],
	["shuppeth", "shuppet", "Shuppet-H", "H"],
	["shuppeth2", "shuppet", "Shuppet-H2", "H2"],
	["shuppeth3day", "shuppet", "Shuppet-H3-Day", "H3-Day"],
	["shuppeth3night", "shuppet", "Shuppet-H3-Night", "H3-Night"],
	["shuppeth4", "shuppet", "Shuppet-H4", "H4"],
	["skarmoryh", "skarmory", "Skarmory-H", "H"],
	["skarmoryh2", "skarmory", "Skarmory-H2", "H2"],
	["skarmoryh4", "skarmory", "Skarmory-H4", "H4"],
	["skeledirges", "skeledirge", "Skeledirge-S", "S"],
	["skeledirges2", "skeledirge", "Skeledirge-S2", "S2"],
	["slakingh4", "slaking", "Slaking-H4", "H4"],
	["slowbroh", "slowbro", "Slowbro-H", "H"],
	["slowbroh2", "slowbro", "Slowbro-H2", "H2"],
	["slowkingh", "slowking", "Slowking-H", "H"],
	["slowkingh2", "slowking", "Slowking-H2", "H2"],
	["slowpokeh", "slowpoke", "Slowpoke-H", "H"],
	["slowpokeh2", "slowpoke", "Slowpoke-H2", "H2"],
	["snorlaxc", "snorlax", "Snorlax-C", "C"],
	["snorlaxs", "snorlax", "Snorlax-S", "S"],
	["snubbullh4", "snubbull", "Snubbull-H4", "H4"],
	["squirtleh", "squirtle", "Squirtle-H", "H"],
	["stantlerc", "stantler", "Stantler-C", "C"],
	["staraptore", "staraptor", "Staraptor-E", "E"],
	["starmiec", "starmie", "Starmie-C", "C"],
	["starmiev", "starmie", "Starmie-V", "V"],
	["staryuc", "staryu", "Staryu-C", "C"],
	["steelixs", "steelix", "Steelix-S", "S"],
	["suicuneh", "suicune", "Suicune-H", "H"],
	["suicuneh2", "suicune", "Suicune-H2", "H2"],
	["suicuneh3", "suicune", "Suicune-H3", "H3"],
	["swamperth4", "swampert", "Swampert-H4", "H4"],
	["sylveonh", "sylveon", "Sylveon-H", "H"],
	["sylveons", "sylveon", "Sylveon-S", "S"],
	["talonflamec", "talonflame", "Talonflame-C", "C"],
	["tangrowthh", "tangrowth", "Tangrowth-H", "H"],
	["teddiursah4", "teddiursa", "Teddiursa-H4", "H4"],
	["tinkatinkh4", "tinkatink", "Tinkatink-H4", "H4"],
	["tinkatonh4", "tinkaton", "Tinkaton-H4", "H4"],
	["tinkatuffh4", "tinkatuff", "Tinkatuff-H4", "H4"],
	["togekisse", "togekiss", "Togekiss-E", "E"],
	["togekissh", "togekiss", "Togekiss-H", "H"],
	["togekissv", "togekiss", "Togekiss-V", "V"],
	["togepie", "togepi", "Togepi-E", "E"],
	["togetice", "togetic", "Togetic-E", "E"],
	["torkoalc", "torkoal", "Torkoal-C", "C"],
	["torkoals", "torkoal", "Torkoal-S", "S"],
	["torterrah4", "torterra", "Torterra-H4", "H4"],
	["torterras", "torterra", "Torterra-S", "S"],
	["toucannonh", "toucannon", "Toucannon-H", "H"],
	["toxicroaks", "toxicroak", "Toxicroak-S", "S"],
	["tropiuss", "tropius", "Tropius-S", "S"],
	["tyranitarc4", "tyranitar", "Tyranitar-C4", "C4"],
	["tyranitarh", "tyranitar", "Tyranitar-H", "H"],
	["tyranitarh2", "tyranitar", "Tyranitar-H2", "H2"],
	["tyranitarmegac4", "tyranitarmega", "Tyranitar-Mega-C4", "C4"],
	["tyrantrumh", "tyrantrum", "Tyrantrum-H", "H"],
	["tyrantrumh4", "tyrantrum", "Tyrantrum-H4", "H4"],
	["umbreonh", "umbreon", "Umbreon-H", "H"],
	["umbreonh4", "umbreon", "Umbreon-H4", "H4"],
	["ursalunah4", "ursaluna", "Ursaluna-H4", "H4"],
	["ursaringh4", "ursaring", "Ursaring-H4", "H4"],
	["vanilluxec", "vanilluxe", "Vanilluxe-C", "C"],
	["vaporeonh", "vaporeon", "Vaporeon-H", "H"],
	["vaporeons", "vaporeon", "Vaporeon-S", "S"],
	["venusaurc4", "venusaur", "Venusaur-C4", "C4"],
	["venusaurh", "venusaur", "Venusaur-H", "H"],
	["venusaurh2", "venusaur", "Venusaur-H2", "H2"],
	["venusaurs", "venusaur", "Venusaur-S", "S"],
	["volcanions", "volcanion", "Volcanion-S", "S"],
	["volcanions2", "volcanion", "Volcanion-S2", "S2"],
	["volcanions3", "volcanion", "Volcanion-S3", "S3"],
	["volcaronah", "volcarona", "Volcarona-H", "H"],
	["volcaronas", "volcarona", "Volcarona-S", "S"],
	["vulpixalolac", "vulpixalola", "Vulpix-Alola-C", "C"],
	["wartortleh", "wartortle", "Wartortle-H", "H"],
	["weavilec", "weavile", "Weavile-C", "C"],
	["whimsicottc", "whimsicott", "Whimsicott-C", "C"],
	["xurkitreec", "xurkitree", "Xurkitree-C", "C"],
	["xurkitreec4", "xurkitree", "Xurkitree-C4", "C4"],
	["yveltalh4", "yveltal", "Yveltal-H4", "H4"],
	// Easter E5 Forms (2026)
	["altariae5", "altaria", "Altaria-E5", "E5"],
	["arcaninee5", "arcanine", "Arcanine-E5", "E5"],
	["breloome5", "breloom", "Breloom-E5", "E5"],
	["cinderacee5", "cinderace", "Cinderace-E5", "E5"],
	["dianciee5", "diancie", "Diancie-E5", "E5"],
	["dianciemegae5", "dianciemega", "Diancie-Mega-E5", "E5"],
	["diggersbye5", "diggersby", "Diggersby-E5", "E5"],
	["dragonitee5", "dragonite", "Dragonite-E5", "E5"],
	["genesecte5", "genesect", "Genesect-E5", "E5"],
	["meloettae5", "meloetta", "Meloetta-E5", "E5"],
	["serperiore5", "serperior", "Serperior-E5", "E5"],
	["sneaslere5", "sneasler", "Sneasler-E5", "E5"],
	["virizione5", "virizion", "Virizion-E5", "E5"],

	// Summer 2026 (S3) event forms
	["froakies3", "froakie", "Froakie-S3", "S3"],
	["frogadiers3", "frogadier", "Frogadier-S3", "S3"],
	["greninjas3", "greninja", "Greninja-S3", "S3"],
	["whimsicotts3", "whimsicott", "Whimsicott-S3", "S3"],
	["sceptiles3", "sceptile", "Sceptile-S3", "S3"],
	["samurotthisuis3", "samurotthisui", "Samurott-Hisui-S3", "S3"],
	["gliscors3", "gliscor", "Gliscor-S3", "S3"],
	["flareons3", "flareon", "Flareon-S3", "S3"],
	["venusaurs3", "venusaur", "Venusaur-S3", "S3"],
	["grimmsnarls3", "grimmsnarl", "Grimmsnarl-S3", "S3"],
	["salamences3", "salamence", "Salamence-S3", "S3"],
	["terrakions3", "terrakion", "Terrakion-S3", "S3"],
	["pecharunts3", "pecharunt", "Pecharunt-S3", "S3"],
	["barbaracles3", "barbaracle", "Barbaracle-S3", "S3"],
	["zangooses3", "zangoose", "Zangoose-S3", "S3"],
	["scythers3", "scyther", "Scyther-S3", "S3"],
	["lucarios3", "lucario", "Lucario-S3", "S3"],
	["infernapes3", "infernape", "Infernape-S3", "S3"],
	["blazikens3", "blaziken", "Blaziken-S3", "S3"],
	["gyaradoss3", "gyarados", "Gyarados-S3", "S3"],
	["blastoises3", "blastoise", "Blastoise-S3", "S3"],
	["jolteons3", "jolteon", "Jolteon-S3", "S3"],
	["vaporeons3", "vaporeon", "Vaporeon-S3", "S3"],
	["glaceons3", "glaceon", "Glaceon-S3", "S3"],
	["crawdaunts3", "crawdaunt", "Crawdaunt-S3", "S3"],
	["gyaradosmegas3", "gyaradosmega", "Gyarados-Mega-S3", "S3"],
	["venusaurmegas3", "venusaurmega", "Venusaur-Mega-S3", "S3"],
	["salamencemegas3", "salamencemega", "Salamence-Mega-S3", "S3"],
	["sceptilemegas3", "sceptilemega", "Sceptile-Mega-S3", "S3"],

	// Halloween 2026 (H5) event forms
	["alakazamh5", "alakazam", "Alakazam-H5", "H5"],
	["banetteh5", "banette", "Banette-H5", "H5"],
	["cacturneh5", "cacturne", "Cacturne-H5", "H5"],
	["spectrierh5", "spectrier", "Spectrier-H5", "H5"],
	["celebih5", "celebi", "Celebi-H5", "H5"],
	["chanseyh5", "chansey", "Chansey-H5", "H5"],
	["emboarh5", "emboar", "Emboar-H5", "H5"],
	["lucarioh5", "lucario", "Lucario-H5", "H5"],
	["scizorh5", "scizor", "Scizor-H5", "H5"],
	["seviperh5", "seviper", "Seviper-H5", "H5"],
	["toxapexh5", "toxapex", "Toxapex-H5", "H5"],
	["toxicroakh5", "toxicroak", "Toxicroak-H5", "H5"],
	["mimikyuh5", "mimikyu", "Mimikyu-H5", "H5"],
	["mimikyubustedh5", "mimikyubusted", "Mimikyu-Busted-H5", "H5"],
	["zangooseh5", "zangoose", "Zangoose-H5", "H5"],
	["aerodactylh5", "aerodactyl", "Aerodactyl-H5", "H5"],
	["aurorush5", "aurorus", "Aurorus-H5", "H5"],
	["blisseyh5", "blissey", "Blissey-H5", "H5"],
	["cofagrigush5", "cofagrigus", "Cofagrigus-H5", "H5"],
	["dragoniteh5", "dragonite", "Dragonite-H5", "H5"],
	["galvantulah5", "galvantula", "Galvantula-H5", "H5"],
	["golisopodh5", "golisopod", "Golisopod-H5", "H5"],
	["jirachih5", "jirachi", "Jirachi-H5", "H5"],
	["laprash5", "lapras", "Lapras-H5", "H5"],
	["lunalah5", "lunala", "Lunala-H5", "H5"],
	["meowscaradah5", "meowscarada", "Meowscarada-H5", "H5"],
	["primarinah5", "primarina", "Primarina-H5", "H5"],
	["rampardosh5", "rampardos", "Rampardos-H5", "H5"],
	["reuniclush5", "reuniclus", "Reuniclus-H5", "H5"],
	["solgaleoh5", "solgaleo", "Solgaleo-H5", "H5"],
	["corviknighth5", "corviknight", "Corviknight-H5", "H5"],
	["ursaringh5", "ursaring", "Ursaring-H5", "H5"],
	["ursalunah5", "ursaluna", "Ursaluna-H5", "H5"],
	["blacephalonh5", "blacephalon", "Blacephalon-H5", "H5"],
	["bisharph5", "bisharp", "Bisharp-H5", "H5"],
	["kingambith5", "kingambit", "Kingambit-H5", "H5"],
	["ceruledgeh5", "ceruledge", "Ceruledge-H5", "H5"],
	["espeonh5", "espeon", "Espeon-H5", "H5"],
	["gardevoirh5", "gardevoir", "Gardevoir-H5", "H5"],
	["glimmorah5", "glimmora", "Glimmora-H5", "H5"],
	["grimmsnarlh5", "grimmsnarl", "Grimmsnarl-H5", "H5"],
	["mawileh5", "mawile", "Mawile-H5", "H5"],
	["mrmimeh5", "mrmime", "Mr. Mime-H5", "H5"],
	["obstagoonh5", "obstagoon", "Obstagoon-H5", "H5"],
	["rotomwashh5", "rotomwash", "Rotom-Wash-H5", "H5"],
	["slowbroh5", "slowbro", "Slowbro-H5", "H5"],
	// Halloween 2026, added later (Mewtwo-H5 and its megas Mega-evolve through megaStone[baseSpecies])
	["typhlosionh5", "typhlosion", "Typhlosion-H5", "H5"],
	["mandibuzzh5", "mandibuzz", "Mandibuzz-H5", "H5"],
	["calyrexshadowh5", "calyrexshadow", "Calyrex-Shadow-H5", "H5"],
	["mewtwoh5", "mewtwo", "Mewtwo-H5", "H5"],
	["mewtwomegaxh5", "mewtwomegax", "Mewtwo-MegaX-H5", "H5"],
	["mewtwomegayh5", "mewtwomegay", "Mewtwo-MegaY-H5", "H5"],
	// Christmas 2026 (C5) event forms
	["keldeoresolutec5", "keldeoresolute", "Keldeo-Resolute-C5", "C5"],
	["kyuremc5", "kyurem", "Kyurem-C5", "C5"],
	["baxcaliburc5", "baxcalibur", "Baxcalibur-C5", "C5"],
	["avaluggc5", "avalugg", "Avalugg-C5", "C5"],
	["braviaryhisuic5", "braviaryhisui", "Braviary-Hisui-C5", "C5"],
	["garganaclc5", "garganacl", "Garganacl-C5", "C5"],
	["keldeoc5", "keldeo", "Keldeo-C5", "C5"],
	["enteic5", "entei", "Entei-C5", "C5"],
	["sneaslerc5", "sneasler", "Sneasler-C5", "C5"],
	["conkeldurrc5", "conkeldurr", "Conkeldurr-C5", "C5"],
	["chienpaoc5", "chienpao", "Chien-Pao-C5", "C5"],
	["alcremiec5", "alcremie", "Alcremie-C5", "C5"],
	["xatuc5", "xatu", "Xatu-C5", "C5"],
	["eiscuec5", "eiscue", "Eiscue-C5", "C5"],
	["hoopaunboundc5", "hoopaunbound", "Hoopa-Unbound-C5", "C5"],
	["hoopac5", "hoopa", "Hoopa-C5", "C5"],
	["mausholdc5", "maushold", "Maushold-C5", "C5"],
	["slurpuffc5", "slurpuff", "Slurpuff-C5", "C5"],
	["eiscuenoicec5", "eiscuenoice", "Eiscue-Noice-C5", "C5"],
	["excadrillc5", "excadrill", "Excadrill-C5", "C5"],
	["bronzongc5", "bronzong", "Bronzong-C5", "C5"],
	["basculegionc5", "basculegion", "Basculegion-C5", "C5"],
	["tinkatonc5", "tinkaton", "Tinkaton-C5", "C5"],
];

/** Weathers whose own start handlers expect the ability that set them (Desolate Land, Primordial Sea, Delta Stream). */
const PBO_PRIMAL_WEATHERS = ['desolateland', 'primordialsea', 'deltastream'];

export const Scripts: ModdedBattleScriptsData = {
	gen: 9,
	// [PBO] Register all cosmetic event forms as clones of their base species.
	// Runs after parent data is loaded, so all base species entries are available.
	init() {
		// Gigantamax forms (and Eternamax) have no weight in the data: vanilla never weighs them. PBO battles them as
		// Pokemon of their own, so they weigh what their base species does. Before the event forms, which copy a base.
		for (const id in this.data.Pokedex) {
			const species = this.data.Pokedex[id];
			if (species.weightkg !== 0 || !species.baseSpecies) continue;
			const weightkg = this.data.Pokedex[this.toID(species.baseSpecies)]?.weightkg;
			if (weightkg) this.data.Pokedex[id] = { ...species, weightkg };
		}
		for (const [eventId, baseId, displayName, forme] of PBO_EVENT_FORMS) {
			const baseData = this.data.Pokedex[baseId];
			if (!baseData) continue;

			// Clone base species data with event form identity overrides.
			// All battle-relevant properties (stats, types, abilities, canMegaEvo,
			// canGigantamax, battleOnly, etc.) are inherited from the base as-is.
			this.data.Pokedex[eventId] = {
				...baseData,
				name: displayName,
				baseSpecies: baseData.baseSpecies || baseData.name,
				forme: forme,
				// Clear inherited form lists — event forms don't have sub-forms.
				otherFormes: null,
				cosmeticFormes: null,
				formeOrder: null,
				// Keep the base's `evos` so `nfe` (Eviolite) matches the base: Bisharp-H5
				// can still evolve. No species lists an event form as an evo, so no prevo.
				prevo: '',
			};
			// A battle-only base (Mimikyu-Busted) reverts to its out-of-battle form; the
			// event clone reverts to that form's event clone (Mimikyu-Busted-H5 -> Mimikyu-H5).
			if (typeof baseData.battleOnly === 'string') {
				const eventBattleOnlyId = this.toID(baseData.battleOnly) + this.toID(forme);
				const eventBattleOnly = PBO_EVENT_FORMS.find(row => row[0] === eventBattleOnlyId);
				if (eventBattleOnly) this.data.Pokedex[eventId].battleOnly = eventBattleOnly[2];
			}
			// `nfe` only counts a "Past" evo for a "Past" species (Buneary -> Lopunny),
			// so the form takes the base's isNonstandard too.
			const baseNonstandard = this.data.FormatsData[baseId]?.isNonstandard;
			if (baseNonstandard) {
				this.data.FormatsData[eventId] = { ...this.data.FormatsData[eventId], isNonstandard: baseNonstandard };
			}
		}
	},
	// [PBO] Bag item scripts for useitem command
	bagItems: {
		potion: {
			use(battle: any, pokemon: any, itemId: string, data: string[]) {
				const amount = pokemon.heal(parseInt(data[0]));
				if (amount) {
					battle.add('-heal', pokemon, pokemon.getHealth, '[from] bagitem: ' + itemId);
				}
			},
		},
		revive: {
			use(battle: any, pokemon: any, itemId: string, data: string[]) {
				const healthRatio = parseFloat(data[0]);
				if (pokemon.fainted) {
					// When the target still occupies an active slot (it fainted with no
					// replacements available, so it was never switched out), un-fainting
					// it in place leaves `isActive = false` (cleared by faintMessages) —
					// the engine would then accept choices for the slot but silently skip
					// its moves in runAction. Mirror Revival Blessing: queue an
					// instaswitch so the revived Pokemon formally re-enters its slot.
					if (pokemon.position < pokemon.side.active.length) {
						battle.queue.addChoice({
							choice: 'instaswitch',
							pokemon,
							target: pokemon,
						});
					}
					pokemon.fainted = false;
					pokemon.side.pokemonLeft++;
					pokemon.faintQueued = false;
					pokemon.subFainted = false;
					pokemon.hp = 1;
					pokemon.cureStatus(true);
					pokemon.sethp(Math.floor(healthRatio * pokemon.maxhp));
					battle.add('-heal', pokemon, pokemon.getHealth, '[from] bagitem: ' + itemId);
				}
			},
		},
		full_restore: {
			use(battle: any, pokemon: any, itemId: string, data: string[]) {
				const amount = pokemon.heal(pokemon.maxhp);
				if (amount) {
					battle.add('-heal', pokemon, pokemon.getHealth, '[from] bagitem: ' + itemId);
				}
				if (pokemon.status) {
					pokemon.cureStatus(true);
				}
				if (pokemon.volatiles['confusion']) {
					pokemon.removeVolatile('confusion');
				}
			},
		},
		cure_status: {
			use(battle: any, pokemon: any, itemId: string, data: string[]) {
				let shouldCureNonvolatile = false;
				const curedVolatiles: string[] = [];
				for (const status of data) {
					if (pokemon.status === status) {
						shouldCureNonvolatile = true;
					} else if (pokemon.volatiles[status]) {
						curedVolatiles.push(status);
					}
				}
				if (shouldCureNonvolatile) {
					pokemon.cureStatus(true);
				}
				for (const volatile of curedVolatiles) {
					pokemon.removeVolatile(volatile);
				}
			},
		},
		ether: {
			use(battle: any, pokemon: any, itemId: string, data: string[]) {
				const moveId = data[0];
				const amount = data[1] ? parseInt(data[1]) : 999;
				for (const moveSlot of pokemon.moveSlots) {
					if (moveSlot.id === moveId) {
						moveSlot.pp = Math.min(moveSlot.pp + amount, moveSlot.maxpp);
						break;
					}
				}
			},
		},
		elixir: {
			use(battle: any, pokemon: any, itemId: string, data: string[]) {
				const amount = data[0] ? parseInt(data[0]) : 999;
				for (const moveSlot of pokemon.moveSlots) {
					moveSlot.pp = Math.min(moveSlot.pp + amount, moveSlot.maxpp);
				}
			},
		},
		x_stat: {
			use(battle: any, pokemon: any, itemId: string, data: string[]) {
				const stat = data[0];
				const boosts: any = {};
				boosts[stat] = parseInt(data[1]);
				battle.boost(boosts, pokemon, null, {effectType: 'BagItem', name: itemId});
			},
		},
		dire_hit: {
			use(battle: any, pokemon: any, itemId: string, data: string[]) {
				pokemon.addVolatile('focusenergy');
			},
		},
		guard_spec: {
			use(battle: any, pokemon: any, itemId: string, data: string[]) {
				pokemon.side.addSideCondition('mist');
			},
		},
		clear_boost: {
			use(battle: any, pokemon: any, itemId: string, data: string[]) {
				pokemon.clearBoosts();
				battle.add('-clearallboost', pokemon, '[from] bagitem: ' + itemId);
			},
		},
		potion_by_portion: {
			use(battle: any, pokemon: any, itemId: string, data: string[]) {
				const ratio = parseFloat(data[0]);
				const healAmount = Math.floor(ratio * pokemon.maxhp);
				const amount = pokemon.heal(healAmount);
				if (amount) {
					battle.add('-heal', pokemon, pokemon.getHealth, '[from] bagitem: ' + itemId);
				}
				if (data[1] === 'true') {
					pokemon.addVolatile('confusion');
				}
			},
		},
	},
	// [PBO] Override clearWeather/clearTerrain to restore permanent weather/terrain
	// when temporary weather/terrain expires. The server sets pboPermaWeather / pboPermaTerrain
	// on the Field at battle start; when a temporary effect ends, the permanent one is restored.
	field: {
		inherit: true,
		setWeather(status, source, sourceEffect) {
			if ((this as any).pboLockedWeather) return false;
			return Field.prototype.setWeather.call(this, status, source, sourceEffect);
		},
		suppressingWeather() {
			return !(this as any).pboLockedWeather && Field.prototype.suppressingWeather.call(this);
		},
		clearWeather() {
			if (!this.weather || (this as any).pboLockedWeather) return false;
			const prevWeather = this.getWeather();
			this.battle.singleEvent('FieldEnd', prevWeather, this.weatherState, this);
			this.weather = '' as ID;
			this.battle.clearEffectState(this.weatherState);

			// PBO: Restore permanent weather if one was set at battle start
			const permaId = (this as any).pboPermaWeather;
			if (permaId) {
				const status = this.battle.dex.conditions.get(permaId);
				this.weather = status.id;
				this.weatherState = this.battle.initEffectState({id: status.id});
				this.weatherState.duration = 0;
				// The primal weathers' start handlers read the ability that set them, which a map's forced weather
				// doesn't have: they are announced as the server announces them at battle start.
				if (PBO_PRIMAL_WEATHERS.includes(status.id)) {
					this.battle.add('-weather', status.name);
				} else {
					this.battle.singleEvent('FieldStart', status, this.weatherState, this, null, null);
				}
			}

			this.battle.eachEvent('WeatherChange');
			return true;
		},
		clearTerrain() {
			if (!this.terrain) return false;
			const prevTerrain = this.getTerrain();
			this.battle.singleEvent('FieldEnd', prevTerrain, this.terrainState, this);
			this.terrain = '' as ID;
			this.battle.clearEffectState(this.terrainState);

			// PBO: Restore permanent terrain if one was set at battle start
			const permaId = (this as any).pboPermaTerrain;
			if (permaId) {
				const status = this.battle.dex.conditions.get(permaId);
				this.terrain = status.id;
				this.terrainState = this.battle.initEffectState({id: status.id});
				this.terrainState.duration = 0;
				this.battle.singleEvent('FieldStart', status, this.terrainState, this, null, null);
			}

			this.battle.eachEvent('TerrainChange');
			return true;
		},
	},
	actions: {
		inherit: true,
		// [PBO] A Dynahax boss keeps Dynahax through Mega Evolution. The permanent forme change
		// replaces the ability with the Mega's own, which would reopen every exploit Dynahax blocks
		// (OHKO moves, Perish Song, Destiny Bond, status...) from the boss's first turn, since NPC AI
		// mega-evolves on its first move. Otherwise identical to the vanilla runMegaEvo.
		runMegaEvo(pokemon: Pokemon) {
			const speciesid = pokemon.canMegaEvo || pokemon.canUltraBurst;
			if (!speciesid) return false;
			const keepDynahax = pokemon.ability === 'dynahax';

			pokemon.formeChange(speciesid, pokemon.getItem(), true);
			if (keepDynahax) {
				pokemon.setAbility('dynahax', null, null, true);
				pokemon.baseAbility = 'dynahax' as ID;
			}

			// Limit one mega evolution
			const wasMega = pokemon.canMegaEvo;
			for (const ally of pokemon.side.pokemon) {
				if (wasMega) {
					ally.canMegaEvo = false;
				} else {
					ally.canUltraBurst = null;
				}
			}

			this.battle.runEvent('AfterMega', pokemon);
			return true;
		},
	},
	pokemon: {
		inherit: true,
		// [PBO] Always include level in details string.
		// Vanilla Showdown omits level when level === 100, but PBO has levels > 100.
		getUpdatedDetails(level?: number) {
			let name = this.species.name;
			if (['Greninja-Bond', 'Rockruff-Dusk'].includes(name)) name = this.species.baseSpecies;
			if (!level) level = this.level;
			return name + `, L${level}` +
				(this.gender === '' ? '' : `, ${this.gender}`) +
				(this.set.shiny ? ', shiny' : '');
		},
		// [PBO] Recompute non-boost stats from current set (IVs/EVs/nature).
		// Used by the `pboexoftrickery` ruleset to re-apply randomized EVs on each
		// player switch-in. In modern gens boost stages live in `this.boosts` and
		// are applied dynamically via `getStat()`, so they survive recalculation
		// automatically — no manual re-application needed.
		// HP/maxhp are intentionally NOT touched (mirrors legacy
		// AllPlayerPokemonEVRandomizingSuffixCondition, which preserves HP EVs).
		recalculateStats() {
			const stats = this.battle.spreadModify(this.species.baseStats, this.set);
			this.baseStoredStats = stats;
			let statName: StatIDExceptHP;
			for (statName in this.storedStats) {
				this.storedStats[statName] = stats[statName];
				if (this.modifiedStats) this.modifiedStats[statName] = stats[statName];
			}
			this.speed = this.storedStats.spe;
		},
	},
};
