"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChefHat, Refrigerator, Save } from "lucide-react";
import { NotreHistoireModal } from "@/components/notre-histoire-modal";

const PREFS_KEY = "cuisine-chic-ouf-preferences";
type RobotDevice = "" | "monsieur_cuisine" | "thermomix" | "cookeo";
const ROBOTS: { value: RobotDevice; label: string; detail: string }[] = [
  { value: "", label: "Aucun robot", detail: "Afficher uniquement les recettes classiques" },
  { value: "monsieur_cuisine", label: "Monsieur Cuisine", detail: "Afficher les réglages Monsieur Cuisine lorsqu’ils sont vérifiés" },
  { value: "thermomix", label: "Thermomix", detail: "Afficher les réglages Thermomix lorsqu’ils sont vérifiés" },
  { value: "cookeo", label: "Cookeo", detail: "Afficher les réglages Cookeo lorsqu’ils sont vérifiés" },
];

export default function ProfilPage() {
  const [airfryer, setAirfryer] = useState(false);
  const [robot, setRobot] = useState<RobotDevice>("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
      setAirfryer(Boolean(saved.airfryer));
      const savedRobot = saved.robot;
      setRobot(savedRobot === "monsieur_cuisine" || savedRobot === "thermomix" || savedRobot === "cookeo" ? savedRobot : "");
    } catch {
      setAirfryer(false);
      setRobot("");
    }
    setReady(true);
  }, []);

  function updatePreferences(next: { airfryer?: boolean; robot?: RobotDevice }) {
    try {
      const saved = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
      const merged = { ...saved, ...next };
      localStorage.setItem(PREFS_KEY, JSON.stringify(merged));
      window.dispatchEvent(new Event("cuisine-chic-ouf-preferences-change"));
    } catch {}
  }

  function updateAirfryer(enabled: boolean) {
    setAirfryer(enabled);
    updatePreferences({ airfryer: enabled });
  }

  function updateRobot(device: RobotDevice) {
    setRobot(device);
    updatePreferences({ robot: device });
  }

  return (
    <main className="min-h-dvh bg-transparent px-4 pb-12 pt-6 text-[#2B2B2B] sm:px-6">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-5">
        <header className="text-center">
          <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#DCEBDD] text-[#214E4B]"><ChefHat size={34} /></span>
          <h1 className="mt-3 text-3xl font-black uppercase tracking-tight text-[#214E4B]">Mon profil</h1>
          <p className="mt-2 text-sm text-[#557067]">Personnalisez l’affichage des recettes selon votre équipement.</p>
        </header>

        <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-6">
          <div className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0D9] text-2xl">🍟</span>
            <div className="min-w-0 flex-1">
              <h2 className="font-black text-[#214E4B]">Je possède un Airfryer</h2>
              <p className="mt-1 text-sm leading-relaxed text-[#557067]">Lorsque cette option est activée, les temps et températures Airfryer compatibles sont mis en valeur sur les cartes de recettes.</p>
            </div>
            <button type="button" role="switch" aria-checked={airfryer} aria-label="Je possède un Airfryer" disabled={!ready} onClick={() => updateAirfryer(!airfryer)} className={`relative mt-1 inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 ${airfryer ? "bg-[#4A9290]" : "bg-[#B9BDB8]"}`}>
              <span className={`inline-block size-6 rounded-full bg-white shadow transition-transform ${airfryer ? "translate-x-7" : "translate-x-1"}`} />
            </button>
          </div>
          <div className="mt-5 rounded-2xl bg-[#F4F8F1] p-4 text-sm text-[#315E59]">
            <div className="flex items-center gap-2 font-bold"><Save size={16} /> {airfryer ? "Airfryer activé" : "Airfryer désactivé"}</div>
            <p className="mt-1 text-xs leading-relaxed">Votre choix est enregistré sur cet appareil et utilisé par le carnet de recettes. La version actuelle de l’application n’a pas de serveur de compte connecté : ce réglage n’est donc pas synchronisé entre plusieurs appareils.</p>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-6">
          <div className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#E7EFE9] text-2xl">🤖</span>
            <div className="min-w-0 flex-1">
              <h2 className="font-black text-[#214E4B]">Mon robot de cuisine</h2>
              <p className="mt-1 text-sm leading-relaxed text-[#557067]">Choisissez un seul appareil principal. Sur chaque fiche, seul son bloc de réglages sera affiché ; les autres resteront masqués.</p>
            </div>
          </div>
          <fieldset className="mt-4 space-y-2" disabled={!ready}>
            <legend className="sr-only">Choisir mon robot de cuisine</legend>
            {ROBOTS.map((option) => (
              <label key={option.value || "none"} className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3 transition ${robot === option.value ? "border-[#668775] bg-[#F0F6F1] ring-1 ring-[#8FA89B]" : "border-[#E3E8E3] bg-white hover:bg-[#FAFCFA]"}`}>
                <input type="radio" name="robot-principal" value={option.value} checked={robot === option.value} onChange={() => updateRobot(option.value)} className="mt-1 size-4 accent-[#557C65]" />
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-[#214E4B]">{option.label}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-[#557067]">{option.detail}</span>
                </span>
              </label>
            ))}
          </fieldset>
          <p className="mt-4 rounded-2xl bg-[#F4F8F1] p-3 text-xs leading-relaxed text-[#557067]">
            {robot ? `Profil actif : ${ROBOTS.find((option) => option.value === robot)?.label}. Les fiches sans réglages vérifiés pour cet appareil conservent leur préparation classique.` : "Aucun robot sélectionné : les fiches restent en mode classique. Un petit accès aux réglages sera proposé uniquement lorsqu’ils existent pour la recette."}
          </p>
        </section>

        <section className="rounded-2xl border border-[#DCE5DE] bg-white/70 p-4 text-sm text-[#557067]">
          <div className="flex items-center gap-2 font-bold text-[#214E4B]"><Refrigerator size={18} /> Vos autres outils</div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href="/frigo-magique" className="rounded-xl bg-[#DCEBDD] px-3 py-2 font-bold text-[#214E4B]">✨ Le Frigo Magique</Link>
            <Link href="/recettes" className="rounded-xl bg-[#F5E4D2] px-3 py-2 font-bold text-[#75431F]">📖 Le carnet de recettes</Link>
          </div>
        </section>

        <section className="flex justify-center pt-1">
          <NotreHistoireModal />
        </section>
      </div>
    </main>
  );
}
