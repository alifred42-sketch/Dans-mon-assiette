#!/usr/bin/env python3
"""Temporary, guarded cleanup of one duplicated note on the test branch."""
import json
from pathlib import Path

data_path = Path("data/carnet.json")
script_path = Path(__file__)
data = json.loads(data_path.read_text(encoding="utf-8"))

recipe_id = "halloween-potions-035"
expected_ingredients = [
    "300 ml de ginger ale ou de limonade",
    "1 c. à café de jus de citron",
    "4 cl de sirop de grenadine",
    "4 glaçons",
]
expected_steps = [
    "1. Remplissez les deux seringues propres avec le sirop de grenadine.",
    "2. Versez le ginger ale bien frais et le jus de citron dans deux verres avec des glaçons.",
    "3. Placez une seringue de grenadine dans chaque verre. Les invités peuvent ajouter le sirop au moment de boire.",
]
note = "Accessoire de présentation facultatif : 2 seringues alimentaires propres, sans aiguille."

matches = [r for r in data.get("recipes", []) if r.get("id") == recipe_id]
if len(matches) != 1:
    raise SystemExit(f"Arrêt sécurité : {len(matches)} fiche(s) trouvée(s) pour {recipe_id}.")
recipe = matches[0]
if recipe.get("ingredients") != expected_ingredients:
    raise SystemExit("Arrêt sécurité : les ingrédients ne correspondent pas à la version vérifiée.")
if recipe.get("steps") != expected_steps:
    raise SystemExit("Arrêt sécurité : les étapes ne correspondent pas à la version vérifiée.")
old_notes = recipe.get("notes")
if not isinstance(old_notes, list) or not old_notes or any(item != note for item in old_notes):
    raise SystemExit("Arrêt sécurité : contenu des notes inattendu, aucune modification effectuée.")
old_count = len(old_notes)
recipe["notes"] = [note]
data_path.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")

# Re-read and verify persisted JSON plus untouched ingredients/steps.
check = json.loads(data_path.read_text(encoding="utf-8"))
saved = next(r for r in check["recipes"] if r.get("id") == recipe_id)
assert saved["notes"] == [note]
assert saved["ingredients"] == expected_ingredients
assert saved["steps"] == expected_steps

print(f"{recipe_id}: {old_count} occurrences -> 1 occurrence.")
print("Ingrédients : inchangés (4/4). Étapes : inchangées (3/3).")
script_path.unlink()
print("Script temporaire supprimé.")
