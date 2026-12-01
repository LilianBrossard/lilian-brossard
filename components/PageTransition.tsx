"use client";
import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Transition entre les pages : le contenu (<main>) apparaît en fondu en
// remontant légèrement. Rien au premier chargement (le contenu est déjà
// affiché par le serveur), ni pour les ancres de la même page (#contact…).
// Seul <main> est animé : le bouton Menu et le fond restent immobiles, et
// aucune transformation ne reste appliquée une fois l'animation terminée
// (elle décalerait les éléments en position fixe, comme la visionneuse d'images).
export default function PageTransition() {
  const pathname = usePathname();
  const premierAffichage = useRef(true);

  // Avant l'affichage de la nouvelle page, pour éviter un flash sans animation
  useLayoutEffect(() => {
    if (premierAffichage.current) {
      premierAffichage.current = false;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const main = document.querySelector("main");
    const animation = main?.animate(
      [
        { opacity: 0, transform: "translateY(16px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 450, easing: "cubic-bezier(0.2, 0.9, 0.2, 1)" },
    );
    return () => animation?.cancel();
  }, [pathname]);

  return null;
}
