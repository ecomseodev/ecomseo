import type { Locale } from "../config";
import type { RevenueTierId } from "@/lib/booking";

export type BookingT = {
  question: string;
  hint: string;
  tiers: Record<RevenueTierId, string>;
  changeAnswer: string;
  close: string;
};

export const bookingT: Record<Locale, BookingT> = {
  en: {
    question: "Roughly what does your store do per month?",
    hint: "One quick question so Fabian can prep the right numbers for your call.",
    tiers: {
      "under-300k": "Under €300K/mo",
      "300k-1m": "€300K-€1M/mo",
      "1m-10m": "€1M-€10M/mo",
      "10m-50m": "€10M-€50M/mo",
      "50m-plus": "€50M+/mo",
    },
    changeAnswer: "Change my answer",
    close: "Close",
  },
  de: {
    question: "Wie viel Umsatz macht dein Shop ungefähr pro Monat?",
    hint: "Eine kurze Frage, damit Fabian die richtigen Zahlen für euren Call vorbereiten kann.",
    tiers: {
      "under-300k": "Unter €300K/Monat",
      "300k-1m": "€300K-€1M/Monat",
      "1m-10m": "€1M-€10M/Monat",
      "10m-50m": "€10M-€50M/Monat",
      "50m-plus": "€50M+/Monat",
    },
    changeAnswer: "Antwort ändern",
    close: "Schließen",
  },
  fr: {
    question: "Quel chiffre d'affaires mensuel fait ta boutique, à peu près ?",
    hint: "Une petite question pour que Fabian prépare les bons chiffres pour ton appel.",
    tiers: {
      "under-300k": "Moins de 300K€/mois",
      "300k-1m": "300K€-1M€/mois",
      "1m-10m": "1M€-10M€/mois",
      "10m-50m": "10M€-50M€/mois",
      "50m-plus": "50M€+/mois",
    },
    changeAnswer: "Modifier ma réponse",
    close: "Fermer",
  },
  es: {
    question: "¿Cuánto factura tu tienda al mes, más o menos?",
    hint: "Una pregunta rápida para que Fabian prepare los números correctos para tu llamada.",
    tiers: {
      "under-300k": "Menos de 300K€/mes",
      "300k-1m": "300K€-1M€/mes",
      "1m-10m": "1M€-10M€/mes",
      "10m-50m": "10M€-50M€/mes",
      "50m-plus": "50M€+/mes",
    },
    changeAnswer: "Cambiar mi respuesta",
    close: "Cerrar",
  },
  it: {
    question: "Quanto fattura il tuo store al mese, più o meno?",
    hint: "Una domanda veloce, così Fabian prepara i numeri giusti per la tua call.",
    tiers: {
      "under-300k": "Meno di 300K€/mese",
      "300k-1m": "300K€-1M€/mese",
      "1m-10m": "1M€-10M€/mese",
      "10m-50m": "10M€-50M€/mese",
      "50m-plus": "50M€+/mese",
    },
    changeAnswer: "Cambia risposta",
    close: "Chiudi",
  },
  nl: {
    question: "Wat draait je webshop ongeveer per maand?",
    hint: "Eén korte vraag, zodat Fabian de juiste cijfers klaar heeft voor jullie call.",
    tiers: {
      "under-300k": "Onder €300K/maand",
      "300k-1m": "€300K-€1M/maand",
      "1m-10m": "€1M-€10M/maand",
      "10m-50m": "€10M-€50M/maand",
      "50m-plus": "€50M+/maand",
    },
    changeAnswer: "Antwoord wijzigen",
    close: "Sluiten",
  },
};
