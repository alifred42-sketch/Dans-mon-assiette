/**
 * Substitutions d'affichage pour le mode Sans Gluten.
 * Les recettes sources restent intactes : seules les chaînes affichées changent.
 * Les remplacements sont contextuels pour préserver l'usage culinaire.
 */
const GLUTEN_FREE_PATTERN =
  /(?<![\p{L}])(?:galettes?\s+)?(?:wraps?|tortillas?)(?:\s+(?:complets?|complètes?|completes?|de\s+blé|de\s+ble))?(?![\p{L}])|(?<![\p{L}])pains?\s+(?:à|a)\s+burger(?![\p{L}])|(?<![\p{L}])galettes?\s+de\s+blé(?![\p{L}])|(?<![\p{L}])pains?\s+(?:pita|panini)(?![\p{L}])|(?<![\p{L}])(?:blé\s+type\s+Ebly|Ebly|blé\s+précuit|blé\s+precuit)(?![\p{L}])|(?<![\p{L}])(?:semoule(?:\s+de\s+blé)?|couscous)(?![\p{L}])|(?<![\p{L}])(?:pâtes|pates|orzo|risoni|lasagnes?|vermicelles(?!\s+de\s+riz)|spaghettis?|tagliatelles?|penne|fusilli|macaronis?|coquillettes|nouilles\s+(?:de\s+blé|classiques?|chinoises?)(?!\s+de\s+riz))(?![\p{L}])|(?<![\p{L}])(?:biscuits?\s+(?:secs?\s+)?(?:type\s+)?(?:petits?\s+beurres?|spéculoos|speculoos|oréos?|oreos?)|spéculoos|speculoos|petits?\s+beurres?|oréos?|oreos?)(?![\p{L}])|(?<![\p{L}])pâte\s+(?:feuilletée|feuilletee|brisée|brisee|à\s+pizza|a\s+pizza|de\s+spéculoos|de\s+speculoos)(?![\p{L}])|(?<![\p{L}])farine(?:\s+(?:de\s+blé|de\s+ble|complète|complete|tout\s+usage|classique|fluide|de\s+froment))?(?!\s+(?:de\s+(?:riz|maïs|mais|sarrasin|châtaigne|chataigne|pois|lentilles?|amande|noisette|coco)|de\s+fécule|de\s+fecule))(?![\p{L}])|(?<![\p{L}])chapelure(?:\s+complète|\s+complete|\s+classique)?(?![\p{L}])|(?<![\p{L}])croûtons?(?![\p{L}])|(?<![\p{L}])seitan(?![\p{L}])|(?<![\p{L}])(?:sauce\s+soja(?:\s+(?:légère|legere|salée|salee|sucrée|sucree|salée\s+et\s+sucrée|foncée|foncee|claire|dark|light|classique|allégée|allegee|citron(?:\s+gingembre)?|ou\s+tamari|tamari))?|shoyu|sauce\s+teriyaki)(?![\p{L}])|(?<![\p{L}])(?:boulgour|burghul|freekeh|épeautre|epeautre|seigle|orge|triticale)(?![\p{L}])|(?<![\p{L}])(?:tranches?\s+de\s+pain|tranches?\s+toastées|tranches?\s+toastees|pain\s+de\s+mie|pain\s+complet|pains?|toast)(?![\p{L}])/giu;

/** Transforme un texte uniquement pour l'affichage lorsque Sans Gluten est activé. */
export function adaptGlutenFreeText(text: string, enabled = true): string {
  if (!enabled || !text) return text;
  const sauceContext = /\b(?:sauce|béchamel|bechamel|liaison|épaissir|epaissir|crème|creme)\b/i.test(text);
  const preparedText = text.replace(/farine\s+de\s+pois\s+chiches\s*\(ou\s+de\s+blé\)/gi, "farine de pois chiches (ou farine de riz)");
  return preparedText.replace(GLUTEN_FREE_PATTERN, (match) => {
    const normalized = match.toLocaleLowerCase("fr").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (/^(?:galettes?\s+)?(?:wraps?|tortillas?)(?:\s+(?:complets?|completes?|de\s+ble))?$/.test(normalized)) return "galettes souples sans gluten (maïs/riz), adaptées pour être roulées";
    if (/^pains?\s+(?:a)\s+burger$/.test(normalized)) return "pains à burger sans gluten";
    if (/^galettes? de ble$/.test(normalized)) return "galettes souples sans gluten (maïs/riz)";
    if (/^pains? (?:pita|panini)$/.test(normalized)) return "pains pita/panini sans gluten";
    if (/^(?:ble\s+type\s+ebly|ebly|ble\s+precuit)$/.test(normalized)) return "riz complet (ou sarrasin)";
    if (/^(?:semoule(?:\s+de\s+ble)?|couscous)$/.test(normalized)) return "semoule de maïs/riz sans gluten (type couscous)";
    if (/^(?:orzo|risoni)$/.test(normalized)) return "pâtes sans gluten en forme de risoni";
    if (/^(?:pates|lasagnes?|vermicelles|spaghettis?|tagliatelles?|penne|fusilli|macaronis?|coquillettes|nouilles\s+(?:de\s+ble|classiques?|chinoises?))$/.test(normalized)) return "pâtes sans gluten (maïs/riz)";
    if (/^pate\s+(?:feuilletee|brisee|a\s+pizza)$/.test(normalized)) return "pâte sans gluten adaptée à la préparation";
    if (/^farine(?:\s+(?:de\s+ble|complete|tout\s+usage|classique|fluide|de\s+froment))?$/.test(normalized)) {
      return sauceContext ? "fécule de maïs (maïzena), à délayer à froid" : "farine de riz (adaptée à la pâtisserie)";
    }
    if (/^chapelure(?:\s+(?:complete|classique))?$/.test(normalized)) return "chapelure certifiée sans gluten";
    if (/^croutons?$/.test(normalized)) return "croûtons certifiés sans gluten";
    if (/^seitan$/.test(normalized)) return "protéine de remplacement certifiée sans gluten, adaptée à la recette";
    if (/^pate de speculoos$/.test(normalized)) return "pâte à tartiner certifiée sans gluten";
    if (/^(?:biscuits?.*(?:petits? beurres?|speculoos|oreos?)|speculoos|petits? beurres?|oreos?)$/.test(normalized)) return "biscuits certifiés sans gluten";
    if (/^(?:sauce\s+soja(?:\s+.*)?|shoyu)$/.test(normalized)) return "tamari certifié sans gluten";
    if (/^sauce\s+teriyaki$/.test(normalized)) return "sauce teriyaki sans gluten à base de tamari";
    if (/^(?:boulgour|burghul|freekeh|epeautre|seigle|orge|triticale)$/.test(normalized)) return "riz ou sarrasin";
    if (/^(?:tranches?\s+de\s+pain|tranches?\s+toastées|tranches?\s+toastees|pain\s+de\s+mie|pain\s+complet|pains?|toast)$/.test(normalized)) return "pain sans gluten";
    return match;
  });
}


/**
 * Aide d'affichage pour adapter certaines recettes en mode sans lactose.
 * Le texte source est conservé : seules les chaînes affichées sont modifiées.
 */
const LACTOSE_FREE_PATTERN = /(?<![\p{L}])(?:lait\s+de\s+vache|lait(?:\s+(?:entier|demi[- ]?écrémé|écrémé))?(?!\s+(?:de\s+(?:coco|soja|riz|vache|chèvre|chevre|brebis)|d['’]?(?:amande|avoine|noisette)|sans\s+lactose|végétal|vegetal))|crème\s+fraîche(?:\s+épaisse)?|crème\s+liquide(?:\s+entière)?|crème(?!\s+(?:de\s+soja|végétale|vegetale|sans\s+lactose))|beurre(?:\s+(?:doux|fondu|salé|sale|demi[- ]?sel))?(?!\s+de\s+(?:cacahuète|cacahuete|noix|karité|karite))|yaourt(?:\s+nature)?(?!\s+(?:sans\s+lactose|au\s+soja|végétal|vegetal))|fromage\s+blanc(?!\s+sans\s+lactose)|emmental\s+râpé|fromage\s+râpé|gruyère(?:\s+râpé)?)(?![\p{L}])/giu;

export function adaptLactoseFreeText(text: string, enabled = true): string {
  if (!enabled || !text) return text;
  return text.replace(LACTOSE_FREE_PATTERN, (match) => {
    const normalized = match.toLocaleLowerCase("fr").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (/^lait(?: de vache| entier| demi[- ]?ecreme| ecreme)?$/.test(normalized)) return "Lait sans lactose (ou lait végétal)";
    if (/^creme(?: fraiche(?: epaisse)?| liquide(?: entiere)?| epaisse)?$/.test(normalized)) return "Crème sans lactose (ou crème de soja)";
    if (/^beurre(?: doux| fondu| sale| demi[- ]?sel)?$/.test(normalized)) return "Margarine végétale (ou beurre sans lactose)";
    if (/^(?:yaourt(?: nature)?|fromage blanc)$/.test(normalized)) return "Yaourt sans lactose (ou au soja)";
    if (/^(?:fromage rape|emmental rape|gruyere(?: rape)?)$/.test(normalized)) return "Fromage râpé sans lactose";
    return match;
  });
}


/**
 * Aide d'affichage pour éviter certains fruits à coque.
 * Les données sources restent intactes ; les substitutions affichées ne garantissent
 * ni l'absence de traces ni la sécurité pour une personne allergique.
 */
const NUT_FREE_PATTERN = /(?<![\p{L}])(?:beurre\s+de\s+cacahu[eè]te|pur[eé]e\s+d['’](?:amande|amandes?|noisette|noisettes?)|poudre\s+d['’](?:amande|amandes?|noisette|noisettes?)|amandes?(?:\s+(?:enti[eè]res?|effil[eé]es?|en\s+poudre))?|noisettes?(?:\s+(?:enti[eè]res?|concass[eé]es?|en\s+poudre))?|noix\s+de\s+(?:cajou|p[eé]can|macadamia)|noix\s+du\s+br[eé]sil|pistaches?|noix(?!\s+de\s+coco)|pesto)(?![\p{L}])/giu;

/** Remplace les mentions ciblées dans les textes affichés lorsque l'option est active. */
export function adaptNutFreeText(text: string, enabled = true): string {
  if (!enabled || !text) return text;
  return text.replace(NUT_FREE_PATTERN, (match) => {
    const normalized = match.toLocaleLowerCase("fr").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "'");
    if (/^(?:beurre de cacahuete|puree d'(?:amande|amandes|noisette|noisettes))$/.test(normalized)) return "Purée de sésame (Tahini)";
    if (/^pesto$/.test(normalized)) return "Pesto sans fruits à coque (aux graines de tournesol)";
    if (/^(?:amande|amandes|amande entiere|amandes entieres|amande effilee|amandes effilees|amande en poudre|amandes en poudre|poudre d'amande|poudre d'amandes|noisette|noisettes|noisette entiere|noisettes entieres|noisette concassee|noisettes concassees|noisette en poudre|noisettes en poudre|poudre de noisette|poudre de noisettes)$/.test(normalized)) return "Graines de tournesol (ou de courge)";
    if (/^(?:noix|noix de cajou|noix de pecan|noix de macadamia|noix du bresil|pistache|pistaches)$/.test(normalized)) return "Graines de sésame (ou pignons de pin)";
    return match;
  });
}
