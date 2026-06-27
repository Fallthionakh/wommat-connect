import {
  CalendarCheck,
  Phone,
  CreditCard,
  MessageSquareLock,
  BellRing,
  Users,
  Pill,
  Package,
  FileSearch,
  MapPin,
  MessageCircle,
  LayoutDashboard,
  CalendarX,
  TriangleAlert,
  Stethoscope,
  Car,
  Clock3,
  HelpCircle,
  CalendarOff,
  RefreshCw,
  StoreIcon,
  Radio,
} from "lucide-react";

export const NAV_LINKS = [
  { href: "#pourquoi", label: "Pourquoi WOMMAT" },
  { href: "#solution", label: "Solution" },
  { href: "#fonctionnalites", label: "Fonctionnalités" },
  { href: "#utilisateurs", label: "Utilisateurs" },
  { href: "#demonstration", label: "Démonstration" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
] as const;

export const PAIN_POINTS = [
  { icon: Car, title: "Déplacements inutiles", desc: "Trajets répétés pour un simple rendez-vous ou résultat." },
  {
    icon: Clock3,
    title: "Longues files d'attente",
    desc: "Des heures perdues en salle d'attente sans visibilité. Trop de temps devant le guichet et moins face au médecin — pourtant les patients ne se rendent pas dans les structures de santé pour payer.",
  },
  { icon: HelpCircle, title: "Manque d'informations", desc: "Difficile de savoir où aller, quand, et comment." },
  { icon: CalendarOff, title: "Reports de rendez-vous", desc: "Annulations de dernière minute non communiquées." },
  { icon: RefreshCw, title: "Examens à refaire", desc: "Résultats égarés, examens dupliqués inutilement." },
  { icon: StoreIcon, title: "Pharmacie introuvable", desc: "Pharmacie de garde et médicaments difficiles à localiser." },
  { icon: Radio, title: "Communication absente", desc: "Aucun canal direct avec les structures de santé." },
] as const;

export const SOLUTION_FLOW = [
  "Patient",
  "Prise de rendez-vous",
  "Notification",
  "Consultation",
  "Prescription",
  "Examens",
  "Résultats",
  "Paiement",
  "Pharmacie",
  "Suivi médical",
] as const;

export const FEATURES = [
  { icon: CalendarCheck, title: "Télé-rendez-vous", desc: "Réservation 24/7 avec confirmation immédiate." },
  { icon: Phone, title: "Télé-information santé", desc: "Accès aux infos santé vérifiées en un clic." },
  { icon: CreditCard, title: "Télépaiement", desc: "Payez vos actes médicaux en toute sécurité." },
  { icon: MessageSquareLock, title: "Chat sécurisé", desc: "Échanges chiffrés avec votre structure de santé." },
  { icon: BellRing, title: "Notifications intelligentes", desc: "Rappels personnalisés et alertes en temps réel." },
  { icon: Users, title: "Files d'attente", desc: "Suivez votre place et votre temps d'attente." },
  { icon: Pill, title: "Pharmacies de garde", desc: "Trouvez la pharmacie ouverte la plus proche." },
  { icon: Package, title: "Disponibilité médicaments", desc: "Vérifiez la disponibilité avant de vous déplacer." },
  { icon: FileSearch, title: "Résultats d'examens", desc: "Recevez vos résultats directement sur l'app." },
  { icon: MapPin, title: "Géolocalisation", desc: "Structures de santé autour de vous en un instant." },
  { icon: MessageCircle, title: "Communication patients", desc: "Canal direct structure ↔ patient." },
  { icon: LayoutDashboard, title: "Tableau de bord", desc: "Pilotage complet pour les structures." },
  { icon: CalendarX, title: "Gestion annulations", desc: "Reprogrammation fluide en cas d'imprévu." },
  { icon: TriangleAlert, title: "Alertes grèves", desc: "Soyez informé des perturbations en avance." },
  { icon: Stethoscope, title: "Orientation spécialistes", desc: "Trouvez le bon professionnel rapidement." },
] as const;

export const PATIENT_JOURNEY = [
  "Télécharge l'application",
  "Crée son compte",
  "Recherche une structure",
  "Prend rendez-vous",
  "Reçoit des notifications",
  "Effectue ses examens",
  "Consulte les résultats",
  "Trouve sa pharmacie",
  "Paye en ligne",
  "Suit son dossier médical",
] as const;

export const USER_SEGMENTS = [
  {
    title: "Patients",
    color: "brand",
    items: ["Gain de temps", "Réduction des déplacements", "Suivi médical", "Notifications", "Paiement en ligne"],
  },
  {
    title: "Structures de santé",
    color: "health",
    items: ["Gestion des rendez-vous", "Gestion des files d'attente", "Communication directe", "Organisation", "Statistiques avancées"],
  },
  {
    title: "Pharmacies",
    color: "brand",
    items: ["Disponibilité des médicaments", "Pharmacies de garde", "Commandes patients", "Orientation", "Visibilité accrue"],
  },
  {
    title: "Professionnels de santé",
    color: "health",
    items: ["Gestion des consultations", "Agenda intelligent", "Communication patients", "Suivi des dossiers", "Mobilité"],
  },
] as const;

export const KEY_NUMBERS = [
  { value: 25000, suffix: "+", label: "Patients accompagnés" },
  { value: 180, suffix: "+", label: "Structures partenaires" },
  { value: 65, suffix: "%", label: "Temps économisé" },
  { value: 120000, suffix: "+", label: "Déplacements évités" },
  { value: 850000, suffix: "+", label: "Notifications envoyées" },
  { value: 99, suffix: "%", label: "Disponibilité plateforme" },
] as const;

export const COMPARISON = [
  { topic: "Déplacements", without: "Multiples allers-retours", with: "Réduits au strict nécessaire" },
  { topic: "Temps", without: "Heures perdues", with: "Suivi temps réel" },
  { topic: "Attente", without: "Files imprévisibles", with: "Position et ETA en direct" },
  { topic: "Communication", without: "Téléphone, file, aléatoire", with: "Chat sécurisé permanent" },
  { topic: "Paiement", without: "Espèces, files, erreurs", with: "Paiement mobile sécurisé" },
  { topic: "Résultats", without: "Retraits papier", with: "Reçus dans l'app" },
  { topic: "Examens", without: "Souvent refaits", with: "Historique centralisé" },
  { topic: "Orientation", without: "Bouche-à-oreille", with: "Recommandations guidées" },
] as const;

export const FAQ = [
  { q: "Comment télécharger WOMMAT ?", a: "L'application est disponible sur Google Play et l'App Store. Recherchez « WOMMAT » et installez-la gratuitement." },
  { q: "Comment prendre rendez-vous ?", a: "Créez votre compte, recherchez une structure de santé, choisissez un créneau et confirmez. Vous recevez une notification de confirmation." },
  { q: "Comment recevoir ses résultats ?", a: "Vos résultats d'examens vous sont envoyés directement et de manière sécurisée dans votre espace personnel WOMMAT." },
  { q: "Comment trouver une pharmacie ?", a: "Utilisez la géolocalisation et filtrez par pharmacies de garde, ouvertes maintenant ou disposant d'un médicament précis." },
  { q: "Comment payer ?", a: "Le télépaiement intégré permet de régler vos actes médicaux via mobile money ou carte, en toute sécurité." },
  { q: "Comment une structure peut rejoindre WOMMAT ?", a: "Demandez une démonstration depuis le site. Notre équipe vous accompagne dans le déploiement et la formation." },
] as const;

export const PARTNERS = [
  "Hôpital El Hadji Ibrahima Niass — Kaolack",
  "Hôpital Mamadou Bathily (ex 10e RIAOM)",
  "Clinique Cheikh Bethio",
  "Clinique d'Imagerie IMEHRA",
  "Laboratoire BIOAHWA — RAIL",
  "Hôpital Barthymée",
  "Institut IUP de Thiès",
  "Clinique Kayor",
  "Pharmacie Rond-Point Nguinth — Thiès",
] as const;

