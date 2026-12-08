"use client";

import { useEffect, useMemo, useState } from "react";

export type RobotDevice = "monsieur_cuisine" | "thermomix" | "cookeo";
export type RobotInstructionStep = {
  title?: string;
  action: string;
  duration?: string;
  temperature?: string;
  speed?: string;
  direction?: "normal" | "inverse" | "not_applicable";
  note?: string;
};
export type RobotInstructionBlock = {
  compatible: boolean;
  steps: RobotInstructionStep[];
  compatibilityNote?: string;
};
export type RobotInstructions = Partial<Record<RobotDevice, RobotInstructionBlock>>;

const PREFS_KEY = "cuisine-chic-ouf-preferences";
const DEVICE_LABELS: Record<RobotDevice, string> = {
  monsieur_cuisine: "Monsieur Cuisine",
  thermomix: "Thermomix",
  cookeo: "Cookeo",
};

function readDevice(): RobotDevice | "" {
  try {
    const saved = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
    const value = saved.robot;
    return value === "monsieur_cuisine" || value === "thermomix" || value === "cookeo" ? value : "";
  } catch {
    return "";
  }
}

export function RobotInstructionsPanel({ instructions }: { instructions?: RobotInstructions }) {
  const [profileDevice, setProfileDevice] = useState<RobotDevice | "">("");
  const [manualDevice, setManualDevice] = useState<RobotDevice | "">("");
  const [showPicker, setShowPicker] = useState(false);

  useEffect(() => {
    const refresh = () => { setProfileDevice(readDevice()); setManualDevice(""); };
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("cuisine-chic-ouf-preferences-change", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("cuisine-chic-ouf-preferences-change", refresh);
    };
  }, []);

  const available = useMemo(
    () => (["monsieur_cuisine", "thermomix", "cookeo"] as const).filter((device) => Boolean(instructions?.[device])),
    [instructions],
  );
  const activeDevice = profileDevice || manualDevice;
  const block = activeDevice ? instructions?.[activeDevice] : undefined;

  if (!activeDevice && available.length === 0) return null;

  return (
    <section className="space-y-3 rounded-2xl border border-[#8FA89B]/35 bg-[#F7FAF7] p-4" aria-label="Instructions selon votre robot">
      {activeDevice ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading text-xl">🤖 {DEVICE_LABELS[activeDevice]}</h2>
            {!profileDevice && available.length > 1 ? (
              <button type="button" onClick={() => setShowPicker((value) => !value)} className="text-xs font-semibold text-[#557C65] underline underline-offset-4">
                Changer d’appareil
              </button>
            ) : null}
          </div>
          {block?.compatible && block.steps.length > 0 ? (
            <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed">
              {block.steps.map((step, index) => (
                <li key={index}>
                  {step.title ? <strong className="block">{step.title}</strong> : null}
                  <span>{step.action}</span>
                  {(step.duration || step.temperature || step.speed || step.direction === "inverse") ? (
                    <span className="mt-1 flex flex-wrap gap-1.5">
                      {step.duration ? <span className="rounded-lg bg-white px-2 py-1 text-xs font-bold">⏱ {step.duration}</span> : null}
                      {step.temperature ? <span className="rounded-lg bg-white px-2 py-1 text-xs font-bold">🌡 {step.temperature}</span> : null}
                      {step.speed ? <span className="rounded-lg bg-white px-2 py-1 text-xs font-bold">Vitesse {step.speed}</span> : null}
                      {step.direction === "inverse" ? <span className="rounded-lg bg-white px-2 py-1 text-xs font-bold">Sens inverse</span> : null}
                    </span>
                  ) : null}
                  {step.note ? <p className="mt-1 text-xs text-[#557067]">{step.note}</p> : null}
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-sm leading-relaxed text-[#557067]">
              {block?.compatibilityNote || `Les réglages ${DEVICE_LABELS[activeDevice]} de cette recette ne sont pas encore vérifiés. La préparation classique reste disponible ci-dessus.`}
            </p>
          )}
          {!profileDevice && showPicker ? (
            <div className="flex flex-wrap gap-2">
              {available.filter((device) => device !== activeDevice).map((device) => (
                <button key={device} type="button" onClick={() => { setManualDevice(device); setShowPicker(false); }} className="rounded-xl border border-[#D5E1D8] bg-white px-3 py-2 text-xs font-bold text-[#315E59]">
                  {DEVICE_LABELS[device]}
                </button>
              ))}
            </div>
          ) : null}
        </>
      ) : (
        <>
          <p className="text-sm text-[#557067]">Recette classique affichée. Les réglages robot restent masqués.</p>
          <button type="button" onClick={() => setShowPicker((value) => !value)} className="text-xs font-semibold text-[#557C65] underline underline-offset-4">
            Afficher les réglages d’un robot
          </button>
          {showPicker ? (
            <div className="flex flex-wrap gap-2">
              {available.map((device) => (
                <button key={device} type="button" onClick={() => { setManualDevice(device); setShowPicker(false); }} className="rounded-xl border border-[#D5E1D8] bg-white px-3 py-2 text-xs font-bold text-[#315E59]">
                  {DEVICE_LABELS[device]}
                </button>
              ))}
            </div>
          ) : null}
        </>
      )}
    </section>
  );
}
