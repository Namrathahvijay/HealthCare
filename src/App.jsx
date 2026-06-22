import { useState } from "react";
import "./App.css";
import {
  FaWhatsapp, FaPhoneAlt, FaSpa, FaLeaf, FaHeartbeat,
  FaPalette, FaHandsHelping, FaBroadcastTower, FaSeedling,
  FaYinYang, FaWind, FaHandPaper, FaStar, FaMapMarkerAlt,
  FaClock, FaAward, FaGlobe, FaCheckCircle, FaChevronDown,
} from "react-icons/fa";

/* ── SERVICE DATA ── */
const servicesData = {
  en: [
    {
      name: "Colour Therapy",
      desc: "Colour Therapy (Chromotherapy) uses specific wavelengths of coloured light to stimulate healing energy in the body. Each colour corresponds to a different organ, chakra, and emotional state.",
      benefits: ["Reduces stress & anxiety", "Balances energy chakras", "Improves mood & mental clarity", "Supports immune function", "Aids sleep disorders"],
    },
    {
      name: "Acupressure Therapy",
      desc: "Acupressure applies firm pressure to specific energy points on the body to release blockages and restore the natural flow of life energy (Qi), promoting self-healing.",
      benefits: ["Relieves chronic pain", "Reduces headaches & migraines", "Improves blood circulation", "Eases digestive problems", "Reduces fatigue & tension"],
    },
    {
      name: "Auricular Therapy",
      desc: "Auricular Therapy treats the entire body through reflex points on the ear. The ear is a microsystem that maps to every organ and system in the body.",
      benefits: ["Helps addiction recovery", "Controls appetite & weight", "Relieves back & joint pain", "Reduces anxiety & depression", "Improves focus & memory"],
    },
    {
      name: "Seed Therapy",
      desc: "Seed Therapy uses the natural energy stored in seeds, placed on specific pressure points on the hands, feet, or ears to stimulate healing without any invasive procedures.",
      benefits: ["Completely non-invasive", "Treats hormonal imbalances", "Relieves respiratory issues", "Helps with thyroid disorders", "Safe for children & elderly"],
    },
    {
      name: "Yoga",
      desc: "Yoga is an ancient practice uniting body, breath, and mind through postures (asanas), breathwork, and meditation — promoting flexibility, strength, and inner peace.",
      benefits: ["Increases flexibility & strength", "Reduces stress hormones", "Improves posture & balance", "Boosts heart health", "Enhances mindfulness"],
    },
    {
      name: "Pranayama",
      desc: "Pranayama is the science of controlled breathing. Specific breathing techniques regulate prana (life force), calming the nervous system and energising every cell.",
      benefits: ["Increases lung capacity", "Calms mind & reduces anxiety", "Detoxifies the body", "Lowers blood pressure", "Improves concentration"],
    },
    {
      name: "Mudra",
      desc: "Mudras are therapeutic hand gestures that channel energy flow through the body's five elements. Regular practice balances the body, mind, and spirit naturally.",
      benefits: ["Balances the five elements", "Relieves chronic ailments", "Boosts memory & concentration", "Promotes emotional healing", "Can be done anywhere, anytime"],
    },
    {
      name: "Colour Numerology",
      desc: "Colour Numerology combines the vibrational power of numbers with specific healing colours to provide personalised guidance for health, relationships, and life path.",
      benefits: ["Personalised healing plan", "Identifies life-path energies", "Helps in decision making", "Improves relationships & harmony", "Boosts confidence & positivity"],
    },
  ],
  kn: [
    {
      name: "ವರ್ಣ ಚಿಕಿತ್ಸೆ",
      desc: "ವರ್ಣ ಚಿಕಿತ್ಸೆ (ಕ್ರೋಮೋಥೆರಪಿ) ದೇಹದಲ್ಲಿ ಗುಣಪಡಿಸುವ ಶಕ್ತಿಯನ್ನು ಉತ್ತೇಜಿಸಲು ಬಣ್ಣದ ಬೆಳಕಿನ ನಿರ್ದಿಷ್ಟ ತರಂಗಾಂತರಗಳನ್ನು ಬಳಸುತ್ತದೆ. ಪ್ರತಿ ಬಣ್ಣವು ವಿಭಿನ್ನ ಅಂಗ, ಚಕ್ರ ಮತ್ತು ಭಾವನಾತ್ಮಕ ಸ್ಥಿತಿಗೆ ಅನುರೂಪವಾಗಿದೆ.",
      benefits: ["ಒತ್ತಡ ಮತ್ತು ಆತಂಕ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ", "ಶಕ್ತಿ ಚಕ್ರಗಳನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ", "ಮನಸ್ಸಿನ ಸ್ಪಷ್ಟತೆ ಸುಧಾರಿಸುತ್ತದೆ", "ರೋಗನಿರೋಧಕ ಶಕ್ತಿ ಬೆಂಬಲಿಸುತ್ತದೆ", "ನಿದ್ರಾಹೀನತೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ"],
    },
    {
      name: "ಅಕ್ಯುಪ್ರೆಷರ್ ಚಿಕಿತ್ಸೆ",
      desc: "ಅಕ್ಯುಪ್ರೆಷರ್ ದೇಹದ ನಿರ್ದಿಷ್ಟ ಶಕ್ತಿ ಬಿಂದುಗಳಿಗೆ ಒತ್ತಡ ಹಚ್ಚಿ ತಡೆಗಳನ್ನು ನಿವಾರಿಸಿ ಜೀವನ ಶಕ್ತಿಯ (ಕ್ಯೂ) ನೈಸರ್ಗಿಕ ಹರಿವನ್ನು ಪುನಃಸ್ಥಾಪಿಸಿ ಸ್ವ-ಗುಣಪಡಿಸುವಿಕೆಯನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ.",
      benefits: ["ದೀರ್ಘಕಾಲದ ನೋವು ನಿವಾರಿಸುತ್ತದೆ", "ತಲೆನೋವು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ", "ರಕ್ತ ಪರಿಚಲನೆ ಸುಧಾರಿಸುತ್ತದೆ", "ಜೀರ್ಣ ಸಮಸ್ಯೆ ನಿವಾರಿಸುತ್ತದೆ", "ಆಯಾಸ ಮತ್ತು ಒತ್ತಡ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ"],
    },
    {
      name: "ಆರಿಕ್ಯುಲರ್ ಚಿಕಿತ್ಸೆ",
      desc: "ಆರಿಕ್ಯುಲರ್ ಚಿಕಿತ್ಸೆ ಕಿವಿಯ ಮೇಲಿನ ಪ್ರತಿಫಲನ ಬಿಂದುಗಳ ಮೂಲಕ ಇಡೀ ದೇಹವನ್ನು ಚಿಕಿತ್ಸೆ ಮಾಡುತ್ತದೆ. ಕಿವಿಯು ದೇಹದ ಪ್ರತಿ ಅಂಗ ಮತ್ತು ವ್ಯವಸ್ಥೆಗೆ ಮ್ಯಾಪ್ ಆಗುವ ಸೂಕ್ಷ್ಮ ವ್ಯವಸ್ಥೆಯಾಗಿದೆ.",
      benefits: ["ವ್ಯಸನ ಚೇತರಿಕೆಗೆ ಸಹಾಯ", "ತೂಕ ನಿಯಂತ್ರಣ ಮಾಡುತ್ತದೆ", "ಬೆನ್ನು ನೋವು ನಿವಾರಿಸುತ್ತದೆ", "ಆತಂಕ ಮತ್ತು ಖಿನ್ನತೆ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ", "ಏಕಾಗ್ರತೆ ಸುಧಾರಿಸುತ್ತದೆ"],
    },
    {
      name: "ಬೀಜ ಚಿಕಿತ್ಸೆ",
      desc: "ಬೀಜ ಚಿಕಿತ್ಸೆ ಬೀಜಗಳಲ್ಲಿ ಸಂಗ್ರಹಿತ ನೈಸರ್ಗಿಕ ಶಕ್ತಿಯನ್ನು ಕೈ, ಕಾಲು ಅಥವಾ ಕಿವಿಯ ನಿರ್ದಿಷ್ಟ ಒತ್ತಡ ಬಿಂದುಗಳ ಮೇಲೆ ಇಟ್ಟು ಯಾವುದೇ ಆಕ್ರಮಣಶೀಲ ಕಾರ್ಯವಿಧಾನವಿಲ್ಲದೆ ಗುಣಪಡಿಸಲು ಬಳಸುತ್ತದೆ.",
      benefits: ["ಸಂಪೂರ್ಣ ನಿರಾಕ್ರಮಣಶೀಲ", "ಹಾರ್ಮೋನ್ ಅಸಮತೋಲನ ಸರಿಪಡಿಸುತ್ತದೆ", "ಉಸಿರಾಟ ಸಮಸ್ಯೆ ನಿವಾರಿಸುತ್ತದೆ", "ಥೈರಾಯ್ಡ್ ಸಮಸ್ಯೆಗೆ ಸಹಾಯ", "ಮಕ್ಕಳು ಮತ್ತು ವೃದ್ಧರಿಗೆ ಸುರಕ್ಷಿತ"],
    },
    {
      name: "ಯೋಗ",
      desc: "ಯೋಗವು ಆಸನಗಳು, ಉಸಿರಾಟ ಮತ್ತು ಧ್ಯಾನದ ಮೂಲಕ ದೇಹ, ಶ್ವಾಸ ಮತ್ತು ಮನಸ್ಸನ್ನು ಒಗ್ಗೂಡಿಸುವ ಪ್ರಾಚೀನ ಅಭ್ಯಾಸವಾಗಿದ್ದು ನಮ್ಯತೆ, ಶಕ್ತಿ ಮತ್ತು ಆಂತರಿಕ ಶಾಂತಿಯನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ.",
      benefits: ["ನಮ್ಯತೆ ಮತ್ತು ಶಕ್ತಿ ಹೆಚ್ಚಿಸುತ್ತದೆ", "ಒತ್ತಡ ಹಾರ್ಮೋನ್ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ", "ಭಂಗಿ ಮತ್ತು ಸಮತೋಲನ ಸುಧಾರಿಸುತ್ತದೆ", "ಹೃದಯ ಆರೋಗ್ಯ ಹೆಚ್ಚಿಸುತ್ತದೆ", "ಮನಸ್ಸಿನ ಜಾಗೃತಿ ಹೆಚ್ಚಿಸುತ್ತದೆ"],
    },
    {
      name: "ಪ್ರಾಣಾಯಾಮ",
      desc: "ಪ್ರಾಣಾಯಾಮವು ನಿಯಂತ್ರಿತ ಉಸಿರಾಟದ ವಿಜ್ಞಾನ. ನಿರ್ದಿಷ್ಟ ಉಸಿರಾಟ ತಂತ್ರಗಳು ಪ್ರಾಣ (ಜೀವ ಶಕ್ತಿ) ಅನ್ನು ನಿಯಂತ್ರಿಸಿ ನರಮಂಡಲವನ್ನು ಶಾಂತಗೊಳಿಸಿ ಪ್ರತಿ ಕೋಶವನ್ನು ಚೈತನ್ಯಗೊಳಿಸುತ್ತದೆ.",
      benefits: ["ಶ್ವಾಸಕೋಶದ ಸಾಮರ್ಥ್ಯ ಹೆಚ್ಚಿಸುತ್ತದೆ", "ಮನಸ್ಸನ್ನು ಶಾಂತಗೊಳಿಸುತ್ತದೆ", "ದೇಹ ವಿಷಮುಕ್ತಗೊಳಿಸುತ್ತದೆ", "ರಕ್ತದೊತ್ತಡ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ", "ಏಕಾಗ್ರತೆ ಸುಧಾರಿಸುತ್ತದೆ"],
    },
    {
      name: "ಮುದ್ರೆ",
      desc: "ಮುದ್ರೆಗಳು ದೇಹದ ಐದು ಅಂಶಗಳ ಮೂಲಕ ಶಕ್ತಿ ಹರಿವನ್ನು ನಿರ್ದೇಶಿಸುವ ಚಿಕಿತ್ಸಕ ಹಸ್ತ ಭಂಗಿಗಳು. ನಿಯಮಿತ ಅಭ್ಯಾಸವು ದೇಹ, ಮನಸ್ಸು ಮತ್ತು ಆತ್ಮವನ್ನು ನೈಸರ್ಗಿಕವಾಗಿ ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ.",
      benefits: ["ಐದು ಅಂಶಗಳನ್ನು ಸಮತೋಲನಗೊಳಿಸುತ್ತದೆ", "ದೀರ್ಘಕಾಲದ ರೋಗ ನಿವಾರಿಸುತ್ತದೆ", "ಸ್ಮರಣ ಶಕ್ತಿ ಹೆಚ್ಚಿಸುತ್ತದೆ", "ಭಾವನಾತ್ಮಕ ಗುಣಪಡಿಸುವಿಕೆ ಉತ್ತೇಜಿಸುತ್ತದೆ", "ಎಲ್ಲಿಯಾದರೂ ಮಾಡಬಹುದು"],
    },
    {
      name: "ವರ್ಣ ಅಂಕಶಾಸ್ತ್ರ",
      desc: "ವರ್ಣ ಅಂಕಶಾಸ್ತ್ರ ಸಂಖ್ಯೆಗಳ ಕಂಪನ ಶಕ್ತಿ ಮತ್ತು ನಿರ್ದಿಷ್ಟ ಗುಣಪಡಿಸುವ ಬಣ್ಣಗಳನ್ನು ಸಂಯೋಜಿಸಿ ಆರೋಗ್ಯ, ಸಂಬಂಧ ಮತ್ತು ಜೀವನ ಮಾರ್ಗಕ್ಕಾಗಿ ವೈಯಕ್ತಿಕ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತದೆ.",
      benefits: ["ವೈಯಕ್ತಿಕ ಚಿಕಿತ್ಸಾ ಯೋಜನೆ", "ಜೀವನ ಮಾರ್ಗ ಶಕ್ತಿ ಗುರುತಿಸುತ್ತದೆ", "ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಲು ಸಹಾಯ", "ಸಂಬಂಧ ಮತ್ತು ಸಾಮರಸ್ಯ ಸುಧಾರಿಸುತ್ತದೆ", "ಆತ್ಮವಿಶ್ವಾಸ ಮತ್ತು ಸಕಾರಾತ್ಮಕತೆ ಹೆಚ್ಚಿಸುತ್ತದೆ"],
    },
  ],
};

/* ── STATIC TRANSLATIONS ── */
const t = {
  en: {
    navTitle: "Colour Therapy", navSub: "& Healing Center",
    navServices: "Services", navAbout: "About", navContact: "Contact", navCta: "Book Now",
    heroBadge: "Natural & Holistic Healing",
    heroH1a: "Heal With The", heroH1b: "Power of Colour",
    heroP: "Restore balance, energy, and wellness through ancient healing techniques — Colour Therapy, Acupressure, Seed Therapy, Yoga and much more.",
    callBtn: "Call Now", whatsappBtn: "WhatsApp",
    statClients: "Happy Clients", statTherapies: "Therapies", statNatural: "Natural",
    feat1Title: "Natural Healing", feat1Desc: "Pure plant-based and colour energy therapies with zero chemicals.",
    feat2Title: "Holistic Wellness", feat2Desc: "Mind, body and soul treated as one integrated system.",
    feat3Title: "No Side Effects", feat3Desc: "Completely safe therapies suitable for all ages.",
    servicesTag: "What We Offer", servicesH2: "Our Healing Services",
    servicesP: "Each therapy is carefully tailored to your individual wellness needs.",
    benefitsLabel: "Key Benefits",
    aboutTag: "Meet Your Healer", aboutName: "INDIRA S V",
    aboutAffil: "Affiliated by Basava ACU Academy",
    aboutDesc: "Dedicated to helping people achieve lasting wellness through natural healing techniques. With years of experience and deep expertise across multiple therapies, Indira guides each client on a personalised healing journey.",
    aboutTimingLabel: "Timing", aboutTiming: "9:30 AM – 5:30 PM",
    aboutLocationLabel: "Location", aboutLocation: "Laggere, Bengaluru – 560058",
    mapLink: "https://maps.app.goo.gl/ccfzyfDJyVLv8ypW8",
    getDirections: "Get Directions", certifiedHealer: "Certified Healer",
    contactTag: "Get In Touch", contactH2: "Contact Us",
    contactP: "We'd love to hear from you. Reach out any time.",
    primary: "Primary", secondary: "Secondary", address: "Address",
    addressFull: "203, 3rd Cross, 3rd Main, Vidana Soudha Layout Circle, Opp Canara Bank ATM, Laggere, Bengaluru – 560058",
    chatWhatsapp: "Chat on WhatsApp",
    footerBrand: "Colour Therapy & Healing Center",
    footerCopy: "© 2025 Indira S V. All rights reserved.",
  },
  kn: {
    navTitle: "ವರ್ಣ ಚಿಕಿತ್ಸೆ", navSub: "& ಆರೋಗ್ಯ ಕೇಂದ್ರ",
    navServices: "ಸೇವೆಗಳು", navAbout: "ಬಗ್ಗೆ", navContact: "ಸಂಪರ್ಕ", navCta: "ಬುಕ್ ಮಾಡಿ",
    heroBadge: "ನೈಸರ್ಗಿಕ & ಸಮಗ್ರ ಚಿಕಿತ್ಸೆ",
    heroH1a: "ವರ್ಣಗಳ ಶಕ್ತಿಯಿಂದ", heroH1b: "ಗುಣಮುಖರಾಗಿ",
    heroP: "ಪ್ರಾಚೀನ ಚಿಕಿತ್ಸಾ ವಿಧಾನಗಳ ಮೂಲಕ ಸಮತೋಲನ, ಶಕ್ತಿ ಮತ್ತು ಆರೋಗ್ಯವನ್ನು ಮರಳಿ ಪಡೆಯಿರಿ — ವರ್ಣ ಚಿಕಿತ್ಸೆ, ಅಕ್ಯುಪ್ರೆಷರ್, ಬೀಜ ಚಿಕಿತ್ಸೆ, ಯೋಗ ಮತ್ತು ಇನ್ನೂ ಹೆಚ್ಚಿನವು.",
    callBtn: "ಕರೆ ಮಾಡಿ", whatsappBtn: "ವಾಟ್ಸ್‌ಆಪ್",
    statClients: "ಸಂತೃಪ್ತ ಗ್ರಾಹಕರು", statTherapies: "ಚಿಕಿತ್ಸೆಗಳು", statNatural: "ನೈಸರ್ಗಿಕ",
    feat1Title: "ನೈಸರ್ಗಿಕ ಚಿಕಿತ್ಸೆ", feat1Desc: "ಯಾವುದೇ ರಾಸಾಯನಿಕವಿಲ್ಲದ ಸಸ್ಯಾಧಾರಿತ ಮತ್ತು ವರ್ಣ ಶಕ್ತಿ ಚಿಕಿತ್ಸೆ.",
    feat2Title: "ಸಮಗ್ರ ಆರೋಗ್ಯ", feat2Desc: "ಮನಸ್ಸು, ದೇಹ ಮತ್ತು ಆತ್ಮವನ್ನು ಒಂದು ಏಕೀಕೃತ ವ್ಯವಸ್ಥೆಯಾಗಿ ನೋಡಲಾಗುತ್ತದೆ.",
    feat3Title: "ಅಡ್ಡಪರಿಣಾಮವಿಲ್ಲ", feat3Desc: "ಎಲ್ಲಾ ವಯಸ್ಸಿನವರಿಗೂ ಸಂಪೂರ್ಣ ಸುರಕ್ಷಿತ ಚಿಕಿತ್ಸೆ.",
    servicesTag: "ನಾವು ನೀಡುವ ಸೇವೆಗಳು", servicesH2: "ನಮ್ಮ ಚಿಕಿತ್ಸಾ ಸೇವೆಗಳು",
    servicesP: "ಪ್ರತಿ ಚಿಕಿತ್ಸೆಯನ್ನು ನಿಮ್ಮ ವ್ಯಕ್ತಿಗತ ಆರೋಗ್ಯ ಅಗತ್ಯಗಳಿಗೆ ತಕ್ಕಂತೆ ರೂಪಿಸಲಾಗುತ್ತದೆ.",
    benefitsLabel: "ಪ್ರಮುಖ ಪ್ರಯೋಜನಗಳು",
    aboutTag: "ಚಿಕಿತ್ಸಕರ ಪರಿಚಯ", aboutName: "ಇಂದಿರಾ ಎಸ್ ವಿ",
    aboutAffil: "ಬಸವ ಎಸಿಯು ಅಕಾಡೆಮಿ ಸಂಯೋಜಿತ",
    aboutDesc: "ನೈಸರ್ಗಿಕ ಚಿಕಿತ್ಸಾ ವಿಧಾನಗಳ ಮೂಲಕ ಜನರು ಶಾಶ್ವತ ಆರೋಗ್ಯ ಪಡೆಯಲು ಸಹಾಯ ಮಾಡಲು ಸಮರ್ಪಿತರಾಗಿರುವ ಇಂದಿರಾ, ಹಲವು ಚಿಕಿತ್ಸಾ ವಿಧಾನಗಳಲ್ಲಿ ಅಗಾಧ ಅನುಭವ ಮತ್ತು ಪರಿಣತಿಯೊಂದಿಗೆ ಪ್ರತಿ ಗ್ರಾಹಕರನ್ನು ವೈಯಕ್ತಿಕ ಗುಣಮುಖ ಪ್ರಯಾಣದಲ್ಲಿ ಮಾರ್ಗದರ್ಶನ ಮಾಡುತ್ತಾರೆ.",
    aboutTimingLabel: "ಸಮಯ", aboutTiming: "ಬೆಳಿಗ್ಗೆ 9:30 – ಸಂಜೆ 5:30",
    aboutLocationLabel: "ಸ್ಥಳ", aboutLocation: "ಲಗ್ಗೆರೆ, ಬೆಂಗಳೂರು – 560058",
    mapLink: "https://maps.app.goo.gl/ccfzyfDJyVLv8ypW8",
    getDirections: "ದಿಕ್ಕುಗಳನ್ನು ಪಡೆಯಿರಿ", certifiedHealer: "ಪ್ರಮಾಣಿತ ಚಿಕಿತ್ಸಕ",
    contactTag: "ಸಂಪರ್ಕಿಸಿ", contactH2: "ಸಂಪರ್ಕ ಮಾಡಿ",
    contactP: "ನಾವು ನಿಮ್ಮಿಂದ ಕೇಳಲು ಇಚ್ಛಿಸುತ್ತೇವೆ. ಯಾವಾಗಲಾದರೂ ಸಂಪರ್ಕಿಸಿ.",
    primary: "ಮುಖ್ಯ", secondary: "ದ್ವಿತೀಯ", address: "ವಿಳಾಸ",
    addressFull: "203, 3ನೇ ಕ್ರಾಸ್, 3ನೇ ಮೇನ್, ವಿಧಾನಸೌಧ ಲೇಔಟ್ ಸರ್ಕಲ್, ಕೆನರಾ ಬ್ಯಾಂಕ್ ATM ಎದುರು, ಲಗ್ಗೆರೆ, ಬೆಂಗಳೂರು – 560058",
    chatWhatsapp: "ವಾಟ್ಸ್‌ಆಪ್‌ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ",
    footerBrand: "ವರ್ಣ ಚಿಕಿತ್ಸೆ & ಆರೋಗ್ಯ ಕೇಂದ್ರ",
    footerCopy: "© 2025 ಇಂದಿರಾ ಎಸ್ ವಿ. ಎಲ್ಲ ಹಕ್ಕುಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
  },
};

/* ── SERVICE ICONS ── */
const serviceIcons = [
  <FaPalette />, <FaHandsHelping />, <FaBroadcastTower />, <FaSeedling />,
  <FaYinYang />, <FaWind />, <FaHandPaper />, <FaStar />,
];

/* ── SERVICE CARD COMPONENT ── */
function ServiceCard({ icon, service, benefitsLabel }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`serviceCard ${open ? "expanded" : ""}`}>
      <div className="serviceCardTop" onClick={() => setOpen(!open)}>
        <div className="serviceIcon">{icon}</div>
        <h3>{service.name}</h3>
        <button className={`serviceToggle ${open ? "rotated" : ""}`} aria-label="Toggle details">
          <FaChevronDown />
        </button>
      </div>
      <div className={`serviceCardBody ${open ? "open" : ""}`}>
        <p className="serviceDesc">{service.desc}</p>
        <div className="serviceBenefits">
          <strong>{benefitsLabel}</strong>
          <ul>
            {service.benefits.map((b, i) => (
              <li key={i}><FaCheckCircle /><span>{b}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="serviceGlow" />
    </div>
  );
}

function App() {
  const [lang, setLang] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const c = t[lang];
  const isKn = lang === "kn";
  const services = servicesData[lang];
  const whatsapp = "https://wa.me/918867249512?text=Hello%20I%20would%20like%20to%20know%20more%20about%20Color%20Therapy";
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={isKn ? "kannada" : ""}>

      {/* ── NAVBAR ── */}
      <nav className="navbar">
        <div className="navBrand">
          <div className="navLogo"><FaPalette /></div>
          <div>
            <span className="navTitle">{c.navTitle}</span>
            <span className="navSub">{c.navSub}</span>
          </div>
        </div>
        <div className="navLinks">
          <a href="#services">{c.navServices}</a>
          <a href="#about">{c.navAbout}</a>
          <a href="#contact">{c.navContact}</a>
          <button className="langToggle" onClick={() => setLang(lang === "en" ? "kn" : "en")} aria-label="Toggle language">
            <FaGlobe /><span>{lang === "en" ? "ಕನ್ನಡ" : "English"}</span>
          </button>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="navCta">{c.navCta}</a>
        </div>
        <button className={`hamburger ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
        <div className={`mobileMenu ${menuOpen ? "open" : ""}`}>
          <a href="#services" onClick={closeMenu}>{c.navServices}</a>
          <a href="#about" onClick={closeMenu}>{c.navAbout}</a>
          <a href="#contact" onClick={closeMenu}>{c.navContact}</a>
          <button className="langToggle" onClick={() => { setLang(lang === "en" ? "kn" : "en"); closeMenu(); }} aria-label="Toggle language">
            <FaGlobe /><span>{lang === "en" ? "ಕನ್ನಡ" : "English"}</span>
          </button>
          <a href={whatsapp} target="_blank" rel="noreferrer" className="navCta" onClick={closeMenu}>{c.navCta}</a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="heroBg">
          <div className="heroBgOrb orb1" /><div className="heroBgOrb orb2" /><div className="heroBgOrb orb3" />
        </div>
        <div className="heroLeft">
          <div className="heroBadge"><FaLeaf /> {c.heroBadge}</div>
          <h1>{c.heroH1a}<span className="heroAccent"> {c.heroH1b}</span></h1>
          <p>{c.heroP}</p>
          <div className="heroBtns">
            <a href="tel:8867249512" className="callBtn"><FaPhoneAlt /> {c.callBtn}</a>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="whatsappBtn"><FaWhatsapp /> {c.whatsappBtn}</a>
          </div>
          <div className="heroStats">
            <div className="stat"><strong>500+</strong><span>{c.statClients}</span></div>
            <div className="statDivider" />
            <div className="stat"><strong>8+</strong><span>{c.statTherapies}</span></div>
            <div className="statDivider" />
            <div className="stat"><strong>100%</strong><span>{c.statNatural}</span></div>
          </div>
        </div>
        <div className="heroRight">
          <div className="colorWheelWrap">
            <div className="colorWheelRing" /><div className="colorWheel" />
            <div className="colorWheelCore"><FaPalette /></div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="features">
        <div className="feature"><div className="featureIcon"><FaLeaf /></div><h3>{c.feat1Title}</h3><p>{c.feat1Desc}</p></div>
        <div className="feature"><div className="featureIcon"><FaHeartbeat /></div><h3>{c.feat2Title}</h3><p>{c.feat2Desc}</p></div>
        <div className="feature"><div className="featureIcon"><FaSpa /></div><h3>{c.feat3Title}</h3><p>{c.feat3Desc}</p></div>
      </section>

      {/* ── SERVICES ── */}
      <section className="services" id="services">
        <div className="sectionHeader">
          <span className="sectionTag">{c.servicesTag}</span>
          <h2>{c.servicesH2}</h2>
          <p>{c.servicesP}</p>
        </div>
        <div className="serviceGrid">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={serviceIcons[index]}
              service={service}
              benefitsLabel={c.benefitsLabel}
            />
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="about" id="about">
        <div className="aboutInner">
          <div className="aboutImage">
            <div className="aboutInitials">IS</div>
            <div className="aboutBadge"><FaAward /> {c.certifiedHealer}</div>
          </div>
          <div className="aboutContent">
            <span className="sectionTag">{c.aboutTag}</span>
            <h2>{c.aboutName}</h2>
            <p className="aboutAffil">{c.aboutAffil}</p>
            <p>{c.aboutDesc}</p>
            <div className="aboutDetails">
              <div className="aboutDetail">
                <FaClock />
                <div><strong>{c.aboutTimingLabel}</strong><span>{c.aboutTiming}</span></div>
              </div>
              <div className="aboutDetail">
                <FaMapMarkerAlt />
                <div>
                  <strong>{c.aboutLocationLabel}</strong>
                  <a href={c.mapLink} target="_blank" rel="noreferrer" className="locationLink">{c.aboutLocation}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section className="contact" id="contact">
        <div className="contactBg" />
        <div className="sectionHeader light">
          <span className="sectionTag light">{c.contactTag}</span>
          <h2>{c.contactH2}</h2>
          <p>{c.contactP}</p>
        </div>
        <div className="contactCards">
          <div className="contactCard">
            <FaPhoneAlt />
            <div><strong>{c.primary}</strong><a href="tel:8867249512">8867249512</a></div>
          </div>
          <div className="contactCard">
            <FaPhoneAlt />
            <div><strong>{c.secondary}</strong><a href="tel:9844268730">9844268730</a></div>
          </div>
          <div className="contactCard wide">
            <FaMapMarkerAlt />
            <div>
              <strong>{c.address}</strong>
              <a href={c.mapLink} target="_blank" rel="noreferrer" className="contactAddressLink">{c.addressFull}</a>
            </div>
          </div>
        </div>
        <div className="mapEmbed">
          <iframe
            title="Colour Therapy Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.2!2d77.5100!3d13.0200!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3d8b4e5f7e3d%3A0x0!2sVidana+Soudha+Layout%2C+Laggere%2C+Bengaluru!5e0!3m2!1sen!2sin!4v1"
            width="100%" height="280" style={{ border: 0 }}
            allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          />
          <a href={c.mapLink} target="_blank" rel="noreferrer" className="directionsBtn">
            <FaMapMarkerAlt /> {c.getDirections}
          </a>
        </div>
        <a href={whatsapp} target="_blank" rel="noreferrer" className="contactCta">
          <FaWhatsapp /> {c.chatWhatsapp}
        </a>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footerBrand"><FaPalette /><span>{c.footerBrand}</span></div>
        <p>{c.footerCopy}</p>
      </footer>

      {/* ── FLOATING WHATSAPP ── */}
      <a href={whatsapp} target="_blank" rel="noreferrer" className="floatingWhatsapp" aria-label="Chat on WhatsApp">
        <FaWhatsapp /><span className="floatingPulse" />
      </a>
    </div>
  );
}

export default App;
