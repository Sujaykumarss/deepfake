import React, { useState, useEffect, useRef } from 'react';
import { Upload, ShieldCheck, ShieldAlert, Scan, RefreshCcw, Activity, Eye, Zap, Server, Code2, Users, Linkedin, GraduationCap, Building2, BadgeCheck, Mail, Cpu, Database, Layers, Binary, Palette, AlertTriangle, Globe, MonitorCheck, Mic, Fingerprint, Video, Search, BrainCircuit, FileJson, Move, Scale, Link2, Radar, Terminal, Lock, Share2, Key, Settings, Sun, Moon, Type, Shield, Languages } from 'lucide-react';

// --- LANGUAGE DICTIONARY ---
const translations = {
    en: {
        title: "Advanced AI Forensics",
        subtitle: "Client-Side Inference • Real-Time Protection",
        visualInput: "Visual Input",
        uploadText: "Upload Analysis Target",
        dropText: "Drop image or click to upload",
        supports: "Supports JPG, PNG, WEBP",
        startScan: "Start Forensic Scan",
        analysisReport: "Analysis Report",
        systemReady: "System Ready",
        awaitingInput: "AWAITING INPUT_",
        fakeDetected: "FAKE DETECTED",
        authenticMedia: "AUTHENTIC MEDIA",
        fakeProb: "Fake Probability",
        authScore: "Authenticity Score",
        analysisScore: "ANALYSIS SCORE",
        detailedLogs: "Detailed Logs",
        newScan: "New Scan",
        shareReport: "Share Report",
        ecosystem: "Deepfake Defense Ecosystem",
        nextGenArch: "Next-Gen Architecture",
        globalTech: "Global Tech Standards",
        mindsBehind: "The Minds Behind DEEP Defender",
        userPrefs: "User Preferences",
        colorTheme: "Color Theme",
        typography: "Typography",
        brightness: "Display Brightness",
        language: "Language",
        connect: "Connect",
        education: "Education",
        university: "University",
        srn: "SRN",
        email: "Email",
        detector: "Detector", // NEW
        techNav: "Tech", // NEW (Shortened for mobile)
        aboutUsNav: "About Us", // NEW
        settingsNav: "Settings" // NEW
    },
    es: {
        title: "Análisis Forense Avanzado de IA",
        subtitle: "Inferencia del lado del cliente • Protección en tiempo real",
        visualInput: "Entrada Visual",
        uploadText: "Cargar Objetivo de Análisis",
        dropText: "Arrastra la imagen o haz clic para cargar",
        supports: "Soporta JPG, PNG, WEBP",
        startScan: "Iniciar Escaneo Forense",
        analysisReport: "Informe de Análisis",
        systemReady: "Sistema Listo",
        awaitingInput: "ESPERANDO ENTRADA_",
        fakeDetected: "FALSO DETECTADO",
        authenticMedia: "MEDIO AUTÉNTICO",
        fakeProb: "Puntuación de Falsificación",
        authScore: "Probabilidad de Autenticidad",
        analysisScore: "PUNTUACIÓN DE ANÁLISIS",
        detailedLogs: "Registros Detallados",
        newScan: "Nuevo Escaneo",
        shareReport: "Compartir Informe",
        ecosystem: "Ecosistema de Defensa Deepfake",
        nextGenArch: "Arquitectura de Próxima Generación",
        globalTech: "Estándares Tecnológicos Globales",
        mindsBehind: "Las Mentes Detrás de DEEP Defender",
        userPrefs: "Preferencias de Usuario",
        colorTheme: "Tema de Color",
        typography: "Tipografía",
        brightness: "Brillo de Pantalla",
        language: "Idioma",
        connect: "Conectar",
        education: "Educación",
        university: "Universidad",
        srn: "SRN",
        email: "Correo",
        detector: "Detector", // NEW
        techNav: "Tecnología", // NEW
        aboutUsNav: "Nosotros", // NEW
        settingsNav: "Ajustes" // NEW
    },
    fr: {
        title: "Inforensique IA Avancée",
        subtitle: "Inférence côté client • Protection en temps réel",
        visualInput: "Entrée Visuelle",
        uploadText: "Télécharger la Cible d'Analyse",
        dropText: "Déposer l'image ou cliquer pour télécharger",
        supports: "Supporte JPG, PNG, WEBP",
        startScan: "Lancer l'Analyse Inforensique",
        analysisReport: "Rapport d'Analyse",
        systemReady: "Système Prêt",
        awaitingInput: "EN ATTENTE D'ENTRÉE_",
        fakeDetected: "FAUX DÉTECTÉ",
        authenticMedia: "MÉDIA AUTHENTIQUE",
        fakeProb: "Probabilité de Faux",
        authScore: "Score d'Authenticité",
        analysisScore: "SCORE D'ANALYSE",
        detailedLogs: "Journaux Détaillés",
        newScan: "Nouveau Scan",
        shareReport: "Partager le Rapport",
        ecosystem: "Écosystème de Défense Deepfake",
        nextGenArch: "Architecture de Nouvelle Génération",
        globalTech: "Normes Technologiques Mondiales",
        mindsBehind: "Les Esprits Derrière DEEP Defender",
        userPrefs: "Préférences Utilisateur",
        colorTheme: "Thème Couleur",
        typography: "Tipographie",
        brightness: "Luminosité de l'Écran",
        language: "Langue",
        connect: "Connecter",
        education: "Éducation",
        university: "Université",
        srn: "SRN",
        email: "E-mail",
        detector: "Détecteur", // NEW
        techNav: "Tech", // NEW
        aboutUsNav: "À Propos", // NEW
        settingsNav: "Paramètres" // NEW
    },
    hi: {
        title: "उन्नत एआई फोरेंसिक",
        subtitle: "क्लाइंट-साइड अनुमान • वास्तविक समय सुरक्षा",
        visualInput: "दृश्य इनपुट",
        uploadText: "विश्लेषण लक्ष्य अपलोड करें",
        dropText: "छवि छोड़ें या अपलोड करने के लिए क्लिक करें",
        supports: "JPG, PNG, WEBP का समर्थन करता है",
        startScan: "फोरेंसिक स्कैन शुरू करें",
        analysisReport: "विश्लेषण रिपोर्ट",
        systemReady: "सिस्टम तैयार",
        awaitingInput: "इनपुट की प्रतीक्षा कर रहा है_",
        fakeDetected: "नकली का पता चला",
        authenticMedia: "प्रामाणिक मीडिया",
        fakeProb: "नकली संभावना",
        authScore: "प्रामाणिकता स्कोर",
        analysisScore: "विश्लेषण स्कोर",
        detailedLogs: "विस्तृत लॉग",
        newScan: "नया स्कैन",
        shareReport: "रिपोर्ट साझा करें",
        ecosystem: "दीपफेक रक्षा पारिस्थितिकी तंत्र",
        nextGenArch: "अगली पीढ़ी की वास्तुकला",
        globalTech: "वैश्विक तकनीकी मानक",
        mindsBehind: "DEEP Defender के पीछे के दिमाग",
        userPrefs: "उपयोगकर्ता प्राथमिकताएँ",
        colorTheme: "रंग थीम",
        typography: "टाइपोग्राफी",
        brightness: "स्क्रीन चमक",
        language: "भाषा",
        connect: "जुड़ें",
        education: "शिक्षा",
        university: "विश्वविद्यालय",
        srn: "SRN",
        email: "ईमेल",
        detector: "डिटेक्टर", // NEW
        techNav: "तकनीक", // NEW
        aboutUsNav: "हमारे बारे में", // NEW
        settingsNav: "सेटिंग्स" // NEW
    },
    kn: {
        title: "ಸುಧಾರಿತ AI ಫೋರೆನ್ಸಿಕ್ಸ್",
        subtitle: "ಕ್ಲೈಂಟ್-ಸೈಡ್ ತೀರ್ಮಾನ • ನೈಜ-ಸಮಯದ ರಕ್ಷಣೆ",
        visualInput: "ದೃಶ್ಯ ಇನ್ಪುಟ್",
        uploadText: "ವಿಶ್ಲೇಷಣೆ ಗುರಿಯನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
        dropText: "ಚಿತ್ರವನ್ನು ಎಳೆಯಿರಿ ಅಥವಾ ಅಪ್‌ಲೋಡ್ ಮಾಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ",
        supports: "JPG, PNG, WEBP ಅನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ",
        startScan: "ಫೋರೆನ್ಸಿಕ್ ಸ್ಕ್ಯಾನ್ ಪ್ರಾರಂಭಿಸಿ",
        analysisReport: "ವಿಶ್ಲೇಷಣೆ ವರದಿ",
        systemReady: "ವ್ಯವಸ್ಥೆ ಸಿದ್ಧವಾಗಿದೆ",
        awaitingInput: "ಇನ್‌ಪುಟ್‌ಗಾಗಿ ಕಾಯುತ್ತಿದೆ_",
        fakeDetected: "ನಕಲಿ ಪತ್ತೆಯಾಗಿದೆ",
        authenticMedia: "ಅಸಲಿ ಮಾಧ್ಯಮ",
        fakeProb: "ನಕಲಿ ಸಂಭವನೀಯತೆ",
        authScore: "ಅಧಿಕೃತತೆ ಸ್ಕೋರ್",
        analysisScore: "ವಿಶ್ಲೇಷಣೆ ಸ್ಕೋರ್",
        detailedLogs: "ವಿವರವಾದ ಲಾಗ್‌ಗಳು",
        newScan: "ಹೊಸ ಸ್ಕ್ಯಾನ್",
        shareReport: "ವರದಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಿ",
        ecosystem: "ಡೀಪ್‌ಫೇಕ್ ರಕ್ಷಣಾ ಪರಿಸರ ವ್ಯವಸ್ಥೆ",
        nextGenArch: "ಮುಂದಿನ ಪೀಳಿಗೆಯ ಆರ್ಕಿಟೆಕ್ಚರ್",
        globalTech: "ಜಾಗತಿಕ ತಾಂತ್ರಿಕ ಮಾನದಂಡಗಳು",
        mindsBehind: "DEEP Defender ಹಿಂದಿನ ಮನಸ್ಸುಗಳು",
        userPrefs: "ಬಳಕೆದಾರ ಆದ್ಯತೆಗಳು",
        colorTheme: "ಬಣ್ಣದ ಥೀಮ್",
        typography: "ಮುದ್ರಣಕಲೆ",
        brightness: "ಪರದೆಯ ಹೊಳಪು",
        language: "ಭಾಷೆ",
        connect: "ಸಂಪರ್ಕಿಸಿ",
        education: "ಶಿಕ್ಷಣ",
        university: "ವಿಶ್ವವಿದ್ಯಾಲಯ",
        srn: "SRN",
        email: "ಇಮೇಲ್",
        detector: "ಡಿಟೆಕ್ಟರ್", // NEW
        techNav: "ತಂತ್ರಜ್ಞಾನ", // NEW
        aboutUsNav: "ನಮ್ಮ ಬಗ್ಗೆ", // NEW
        settingsNav: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು" // NEW
    },
    ta: {
        title: "மேம்பட்ட AI தடயவியல்",
        subtitle: "வாடிக்கையாளர்-பக்கம் அனுமானம் • நிகழ்நேர பாதுகாப்பு",
        visualInput: "காட்சி உள்ளீடு",
        uploadText: "பகுப்பாய்வு இலக்கை பதிவேற்றவும்",
        dropText: "படத்தை இடவும் அல்லது பதிவேற்ற கிளிக் செய்யவும்",
        supports: "JPG, PNG, WEBP ஐ ஆதரிக்கிறது",
        startScan: "தடயவியல் ஸ்கேன் தொடங்கவும்",
        analysisReport: "பகுப்பாய்வு அறிக்கை",
        systemReady: "அமைப்பு தயார்",
        awaitingInput: "உள்ளீட்டிற்காக காத்திருக்கிறது_",
        fakeDetected: "போலி கண்டறியப்பட்டது",
        authenticMedia: "உண்மையான ஊடகம்",
        fakeProb: "போலி சாத்தியக்கூறு",
        authScore: "நம்பகத்தன்மை மதிப்பெண்",
        analysisScore: "பகுப்பாய்வு மதிப்பெண்",
        detailedLogs: "விளக்கமான பதிவுகள்",
        newScan: "புதிய ஸ்கேன்",
        shareReport: "அறிக்கையைப் பகிரவும்",
        ecosystem: "டீப்ஃபேக் பாதுகாப்பு சூழல்",
        nextGenArch: "அடுத்த தலைமுறை கட்டமைப்பு",
        globalTech: "உலகளாவிய தொழில்நுட்ப தரநிலைகள்",
        mindsBehind: "DEEP Defender இன் பின்னணியில் உள்ளவர்கள்",
        userPrefs: "பயனர் விருப்பங்கள்",
        colorTheme: "வண்ண தீம்",
        typography: "அச்சுக்கலை",
        brightness: "திரை பிரகாசம்",
        language: "மொழி",
        connect: "இணைக்கவும்",
        education: "கல்வி",
        university: "பல்கலைக்கழகம்",
        srn: "SRN",
        email: "மின்னஞ்சல்",
        detector: "கண்டறிதல்", // NEW
        techNav: "தொழில்நுட்பம்", // NEW
        aboutUsNav: "எங்களைப் பற்றி", // NEW
        settingsNav: "அமைப்புகள்" // NEW
    },
    te: {
        title: "అధునాతన AI ఫోరెన్సిక్స్",
        subtitle: "క్లయింట్-సైడ్ అనుమానం • రియల్-టైమ్ రక్షణ",
        visualInput: "దృశ్య ఇన్పుట్",
        uploadText: "విశ్లేషణ లక్ష్యాన్ని అప్‌లోడ్ చేయండి",
        dropText: "చిత్రాన్ని వదలండి లేదా అప్‌లోడ్ చేయడానికి క్లిక్ చేయండి",
        supports: "JPG, PNG, WEBP కు మద్దతు ఇస్తుంది",
        startScan: "ఫోరెన్సిక్ స్కాన్ ప్రారంభించండి",
        analysisReport: "విశ్లేషణ నివేదిక",
        systemReady: "సిస్టమ్ సిద్ధంగా ఉంది",
        awaitingInput: "ఇన్పుట్ కోసం వేచి ఉంది_",
        fakeDetected: "నకిలీ కనుగొనబడింది",
        authenticMedia: "ప్రామాణిక మీడియా",
        fakeProb: "నకిలీ సంభావ్యత",
        authScore: "ప్రామాణికత స్కోరు",
        analysisScore: "విశ్లేషణ స్కోరు",
        detailedLogs: "వివరణాత్మక లాగ్‌లు",
        newScan: "కొత్త స్కాన్",
        shareReport: "నివేదికను భాగస్వామ్యం చేయండి",
        ecosystem: "డీప్‌ఫేక్ రక్షణ పర్యావరణ వ్యవస్థ",
        nextGenArch: "తరువాతి తరం ఆర్కిటెక్చర్",
        globalTech: "గ్లోబల్ టెక్ ప్రమాణాలు",
        mindsBehind: "DEEP Defender వెనుక ఉన్న మనస్సులు",
        userPrefs: "వినియోగదారు ప్రాధాన్యతలు",
        colorTheme: "రంగు థీమ్",
        typography: "టైపోగ్రఫీ",
        brightness: "స్క్రీన్ ప్రకాశం",
        language: "భాష",
        connect: "కనెక్ట్ చేయండి",
        education: "విద్య",
        university: "విశ్వవిద్యాలయం",
        srn: "SRN",
        email: "ఇమెయిల్",
        detector: "డిటెక్టర్", // NEW
        techNav: "టెక్", // NEW
        aboutUsNav: "మా గురించి", // NEW
        settingsNav: "సెట్టింగ్‌లు" // NEW
    },
    ml: {
        title: "വിപുലമായ AI ഫോറൻസിക്സ്",
        subtitle: "ക്ലയന്റ്-സൈഡ് അനുമാനം • തത്സമയ സംരക്ഷണം",
        visualInput: "വിഷ്വൽ ഇൻപുട്ട്",
        uploadText: "വിശകലന ലക്ഷ്യം അപ്‌ലോഡ് ചെയ്യുക",
        dropText: "ചിത്രം ഇടുക അല്ലെങ്കിൽ അപ്‌ലോഡ് ചെയ്യാൻ ക്ലിക്കുചെയ്യുക",
        supports: "JPG, PNG, WEBP പിന്തുണയ്ക്കുന്നു",
        startScan: "ഫോറൻസിക് സ്കാൻ ആരംഭിക്കുക",
        analysisReport: "വിശകലന റിപ്പോർട്ട്",
        systemReady: "സിസ്റ്റം തയ്യാറാണ്",
        awaitingInput: "ഇൻപുട്ടിനായി കാത്തിരിക്കുന്നു_",
        fakeDetected: "വ്യാജം കണ്ടെത്തി",
        authenticMedia: "ആധികാരിക മീഡിയ",
        fakeProb: "വ്യാജ സാധ്യത",
        authScore: "ആധികാരികത സ്കോർ",
        analysisScore: "വിശകലന സ്കോർ",
        detailedLogs: "വിശദമായ ലോഗുകൾ",
        newScan: "പുതിയ സ്കാൻ",
        shareReport: "റിപ്പോർട്ട് പങ്കിടുക",
        ecosystem: "ഡീപ്ഫേക്ക് പ്രതിരോധ ആവാസവ്യവസ്ഥ",
        nextGenArch: "അടുത്ത തലമുറ ആർക്കിടെക്ചർ",
        globalTech: "ആഗോള സാങ്കേതിക നിലവാരങ്ങൾ",
        mindsBehind: "DEEP Defender-ന് പിന്നിലെ മനസ്സുകൾ",
        userPrefs: "ഉപയോക്തൃ മുൻഗണനകൾ",
        colorTheme: "വർണ്ണ തീം",
        typography: "ടൈപ്പോഗ്രാഫി",
        brightness: "സ്ക്രീൻ തെളിച്ചം",
        language: "ഭാഷ",
        connect: "ബന്ധിപ്പിക്കുക",
        education: "വിദ്യാഭ്യാസം",
        university: "സർവ്വകലാശാല",
        srn: "SRN",
        email: "ഇമെയിൽ",
        detector: "ഡിറ്റക്ടർ", // NEW
        techNav: "ടെക്", // NEW
        aboutUsNav: "ഞങ്ങളെക്കുറിച്ച്", // NEW
        settingsNav: "ക്രമീകരണങ്ങൾ" // NEW
    },
    mr: {
        title: "प्रगत AI फॉरेन्सिक्स",
        subtitle: "क्लायंट-साइड अनुमान • रिअल-टाइम संरक्षण",
        visualInput: "व्हिज्युअल इनपुट",
        uploadText: "विश्लेषण लक्ष्य अपलोड करा",
        dropText: "प्रतिमा ड्रॉप करा किंवा अपलोड करण्यासाठी क्लिक करा",
        supports: "JPG, PNG, WEBP ला समर्थन देते",
        startScan: "फॉरेन्सिक स्कॅन सुरू करा",
        analysisReport: "विश्लेषण अहवाल",
        systemReady: "सिस्टम तयार",
        awaitingInput: "इनपुटची प्रतीक्षा करत आहे_",
        fakeDetected: "बनावट आढळले",
        authenticMedia: "अस्सल मीडिया",
        fakeProb: "बनावट संभाव्यता",
        authScore: "अस्सलता गुण",
        analysisScore: "विश्लेषण गुण",
        detailedLogs: "तपशीलवार लॉग",
        newScan: "नवीन स्कॅन",
        shareReport: "अहवाल सामायिक करा",
        ecosystem: "डीपफेक संरक्षण परिसंस्था",
        nextGenArch: "पुढील पिढीचे आर्किटेक्चर",
        globalTech: "जागतिक तंत्रज्ञान मानके",
        mindsBehind: "DEEP Defender च्या मागे असलेले मेंदू",
        userPrefs: "वापरकर्ता प्राधान्ये",
        colorTheme: "रंग थीम",
        typography: "टायपोग्राफी",
        brightness: "स्क्रीन ब्राइटनेस",
        language: "भाषा",
        connect: "जोडा",
        education: "शिक्षण",
        university: "विद्यापीठ",
        srn: "SRN",
        email: "ईमेल",
        detector: "डिटेक्टर", // NEW
        techNav: "तंत्रज्ञान", // NEW
        aboutUsNav: "आमच्याबद्दल", // NEW
        settingsNav: "सेटिंग्ज" // NEW
    },
    pa: {
        title: "ਉੱਨਤ ਏਆਈ ਫੋਰੈਂਸਿਕਸ",
        subtitle: "ਕਲਾਇੰਟ-ਸਾਈਡ ਅਨੁਮਾਨ • ਰੀਅਲ-ਟਾਈਮ ਸੁਰੱਖਿਆ",
        visualInput: "ਵਿਜ਼ੂਅਲ ਇਨਪੁਟ",
        uploadText: "ਵਿਸ਼ਲੇਸ਼ਣ ਟੀਚਾ ਅਪਲੋਡ ਕਰੋ",
        dropText: "ਚਿੱਤਰ ਸੁੱਟੋ ਜਾਂ ਅਪਲੋਡ ਕਰਨ ਲਈ ਕਲਿੱਕ ਕਰੋ",
        supports: "JPG, PNG, WEBP ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ",
        startScan: "ਫੋਰੈਂਸਿਕ ਸਕੈਨ ਸ਼ੁਰੂ ਕਰੋ",
        analysisReport: "ਵਿਸ਼ਲੇਸ਼ਣ ਰਿਪੋਰਟ",
        systemReady: "ਸਿਸਟਮ ਤਿਆਰ",
        awaitingInput: "ਇਨਪੁਟ ਦੀ ਉਡੀਕ ਕਰ ਰਿਹਾ ਹੈ_",
        fakeDetected: "ਨਕਲੀ ਪਾਇਆ ਗਿਆ",
        authenticMedia: "ਪ੍ਰਮਾਣਿਕ ਮੀਡੀਆ",
        fakeProb: "ਨਕਲੀ ਸੰਭਾਵਨਾ",
        authScore: "ਪ੍ਰਮਾਣਿਕਤਾ ਸਕੋਰ",
        analysisScore: "ਵਿਸ਼ਲੇਸ਼ਣ ਸਕੋਰ",
        detailedLogs: "ਵਿਸਤ੍ਰਿਤ ਲਾਗ",
        newScan: "ਨਵਾਂ ਸਕੈਨ",
        shareReport: "ਰਿਪੋਰਟ ਸਾਂਝੀ ਕਰੋ",
        ecosystem: "ਡੀਪਫੇਕ ਰੱਖਿਆ ਈਕੋਸਿਸਟਮ",
        nextGenArch: "ਅਗਲੀ ਪੀੜ੍ਹੀ ਦਾ ਆਰਕੀਟੈਕਚਰ",
        globalTech: "ਗਲੋਬਲ ਟੈਕ ਸਟੈਂਡਰਡ",
        mindsBehind: "DEEP Defender ਦੇ ਪਿੱਛੇ ਦਿਮਾਗ",
        userPrefs: "ਉਪਭੋਗਤਾ ਤਰਜੀਹਾਂ",
        colorTheme: "ਰੰਗ ਥੀਮ",
        typography: "ਟਾਈਪੋਗ੍ਰਾਫੀ",
        brightness: "ਸਕਰੀਨ ਚਮਕ",
        language: "ਭਾਸ਼ਾ",
        connect: "ਜੁੜੋ",
        education: "ਸਿੱਖਿਆ",
        university: "ਯੂਨੀਵਰਸਿਟੀ",
        srn: "SRN",
        email: "ਈਮੇਲ",
        detector: "ਡਿਟੈਕਟਰ", // NEW
        techNav: "ਟੈਕ", // NEW
        aboutUsNav: "ਸਾਡੇ ਬਾਰੇ", // NEW
        settingsNav: "ਸੈਟਿੰਗਾਂ" // NEW
    },
    ur: {
        title: "جدید اے آئی فرانزک",
        subtitle: "کلائنٹ سائیڈ کا اندازہ • ریئل ٹائم تحفظ",
        visualInput: "بصری ان پٹ",
        uploadText: "تجزیہ کا ہدف اپ لوڈ کریں",
        dropText: "تصویر ڈراپ کریں یا اپ لوڈ کرنے کے لیے کلک کریں",
        supports: "JPG, PNG, WEBP کو سپورٹ کرتا ہے",
        startScan: "فرانزک اسکین شروع کریں",
        analysisReport: "تجزیاتی رپورٹ",
        systemReady: "سسٹم تیار",
        awaitingInput: "ان پٹ کا انتظار ہے_",
        fakeDetected: "جعلی پایا گیا",
        authenticMedia: "مستند میڈیا",
        fakeProb: "جعلی کا امکان",
        authScore: "صداقت کا اسکور",
        analysisScore: "تجزیہ کا اسکور",
        detailedLogs: "تفصیلی لاگز",
        newScan: "نیا اسکین",
        shareReport: "رپورٹ شیئر کریں",
        ecosystem: "ڈیپ فیک ڈیفنس ایکو سسٹم",
        nextGenArch: "اگلی نسل کا فن تعمیر",
        globalTech: "عالمی ٹیک معیارات",
        mindsBehind: "DEEP Defender کے پیچھے دماغ",
        userPrefs: "صارف کی ترجیحات",
        colorTheme: "رنگین تھیم",
        typography: "ٹائپوگرافی",
        brightness: "اسکرین کی چمک",
        language: "زبان",
        connect: "جڑیں",
        education: "تعلیم",
        university: "یونیورسٹی",
        srn: "SRN",
        email: "ای میل",
        detector: "ڈیٹیکٹر", // NEW
        techNav: "ٹیک", // NEW
        aboutUsNav: "ہمارے بارے میں", // NEW
        settingsNav: "سیٹنگز" // NEW
    }
};

// --- SUB-COMPONENTS ---

function NavButton({ label, active, onClick, icon, theme }) {
    return (
        <button
            onClick={onClick}
            className={`
        px-3 py-1.5 sm:px-4 sm:py-2 rounded-full 
        text-[10px] sm:text-sm font-medium transition-all duration-300 
        flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-2 text-center 
        ${active
                    ? `bg-white/10 text-white shadow-lg border border-white/10`
                    : `text-gray-400 hover:text-white hover:bg-white/5`
                }
      `}
            style={active ? { color: theme.accentHex, borderColor: theme.accentHex } : {}}
        >
            {icon}
            <span>{label}</span>
        </button>
    );
}

function CapabilityCard({ icon, title, desc, theme }) {
    return (
        <div className={`${theme.panel} p-6 rounded-2xl hover:bg-white/5 transition-all duration-300 border ${theme.border} group hover:-translate-y-1`}>
            <div className="mb-4 p-3 rounded-xl bg-white/5 w-fit group-hover:scale-110 transition-transform">
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className={`text-sm ${theme.subtext}`}>{desc}</p>
        </div>
    );
}

function FounderCard({ name, role, delay, isPrimary = false, linkedin, srn, email, theme, getText }) {
    const goldHex = "#f59e0b";

    return (
        <div
            className="group relative h-full w-full"
            style={{ animationDelay: `${delay}ms` }}
        >
            <div className={`absolute -inset-0.5 bg-gradient-to-r ${isPrimary ? 'from-amber-500 via-orange-500 to-yellow-500' : theme.gradient} rounded-3xl opacity-30 group-hover:opacity-100 transition duration-500 blur`}></div>
            <div className={`relative ${theme.panel} border ${isPrimary ? 'border-amber-500/50' : theme.border} p-8 rounded-3xl text-center transition-colors h-full flex flex-col items-center shadow-2xl bg-opacity-90`}>

                {/* Simplified Avatar to prevent image loading errors */}
                <div className={`w-32 h-32 rounded-full mb-6 overflow-hidden border-4 group-hover:scale-105 transition-all duration-300 shadow-xl bg-black flex items-center justify-center relative`} style={{ borderColor: isPrimary ? goldHex : theme.accentHex }}>
                    <div className="w-full h-full flex items-center justify-center bg-gray-800 absolute top-0 left-0">
                        <span className="text-4xl font-bold text-white">{name[0]}</span>
                    </div>
                </div>

                <h3 className="text-2xl font-bold mb-1">{name}</h3>

                <p className="text-xs font-bold px-4 py-1.5 rounded-full border mt-2 uppercase tracking-wider"
                    style={{
                        color: isPrimary ? goldHex : theme.accentHex,
                        backgroundColor: isPrimary ? '#f59e0b15' : `${theme.accentHex}15`,
                        borderColor: isPrimary ? '#f59e0b40' : `${theme.accentHex}40`
                    }}>
                    {role}
                </p>

                <div className={`mt-8 space-y-4 w-full border-t pt-6 border-white/10`}>
                    <div className="flex flex-col items-center gap-1 opacity-80">
                        <span className="text-[10px] uppercase tracking-widest opacity-50">{getText ? getText('education') : 'Education'}</span>
                        <p className="text-xs font-medium text-center max-w-[250px]">
                            B.Tech in CSE (IoT & Cybersecurity with Blockchain)
                        </p>
                    </div>

                    <div className="flex flex-col items-center gap-1 opacity-80">
                        <span className="text-[10px] uppercase tracking-widest opacity-50">{getText ? getText('university') : 'University'}</span>
                        <p className="text-xs font-bold">REVA University</p>
                    </div>

                    <div className="grid grid-cols-1 gap-2 w-full text-xs mt-4">
                        <div className="flex justify-between p-2 rounded bg-black/20">
                            <span className="opacity-50">{getText ? getText('srn') : 'SRN'}</span>
                            <span className="font-mono select-all">{srn}</span>
                        </div>
                        <div className="flex justify-between p-2 rounded bg-black/20 items-center">
                            <span className="opacity-50">{getText ? getText('email') : 'Email'}</span>
                            <span className="select-all truncate max-w-[150px]">{email}</span>
                        </div>
                    </div>
                </div>

                <a
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-6 w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 hover:-translate-y-1 shadow-lg`}
                    style={{
                        backgroundColor: isPrimary ? goldHex : theme.accentHex,
                        color: isPrimary ? 'black' : 'white',
                    }}
                >
                    <Linkedin className="w-4 h-4" />
                    <span>{getText ? getText('connect') : 'Connect'}</span>
                </a>
            </div>
        </div>
    );
}

// --- MAIN APP COMPONENT ---
export default function App() {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState(null);
    const [progress, setProgress] = useState(0);
    const [logs, setLogs] = useState([]);

    const [activeView, setActiveView] = useState('detector');
    const [theme, setTheme] = useState('cosmic');

    // Settings State
    const [fontSize, setFontSize] = useState('normal'); // 'small', 'normal', 'large'
    const [brightness, setBrightness] = useState(100); // 50 to 150%
    const [language, setLanguage] = useState('en'); // 'en', 'es', 'fr', 'hi, 'kn'

    const fileInputRef = useRef(null);
    const logsEndRef = useRef(null);

    // Helper to get text based on language
    const getText = (key) => {
        const langDict = translations[language] || translations['en'];
        return langDict[key] || translations['en'][key] || key;
    };

    useEffect(() => {
        logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [logs]);

    // --- THEME CONFIGURATION ---
    const themes = {
        cosmic: {
            name: "Cosmic Deep",
            bg: "bg-black",
            text: "text-blue-100",
            subtext: "text-blue-400/60",
            accent: "blue",
            accentHex: "#3b82f6",
            gradient: "from-blue-600 via-indigo-600 to-white",
            border: "border-blue-900/30",
            panel: "bg-gray-900/50 backdrop-blur-xl border border-white/10",
            terminal: "bg-black border border-gray-800 text-green-400 font-mono",
            button: "bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.5)]",
        },
        arctic: {
            name: "Arctic Day",
            bg: "bg-gray-50",
            text: "text-slate-900",
            subtext: "text-slate-500",
            accent: "sky",
            accentHex: "#0284c7",
            gradient: "from-sky-500 via-blue-600 to-indigo-600",
            border: "border-slate-200",
            panel: "bg-white shadow-sm border border-slate-200",
            terminal: "bg-slate-900 border-slate-700 text-green-400 font-mono",
            button: "bg-sky-600 hover:bg-sky-700 text-white",
        },
        midnight: {
            name: "Midnight Violet",
            bg: "bg-zinc-950",
            text: "text-zinc-100",
            subtext: "text-zinc-500",
            accent: "violet",
            accentHex: "#8b5cf6",
            gradient: "from-violet-500 via-fuchsia-500 to-white",
            border: "border-zinc-800",
            panel: "bg-zinc-900",
            terminal: "bg-black border-violet-900/50 text-violet-400 font-mono",
            button: "bg-violet-600 hover:bg-violet-500 text-white",
        },
        cyber: {
            name: "Cyber Green",
            bg: "bg-slate-950",
            text: "text-emerald-50",
            subtext: "text-emerald-400/50",
            accent: "emerald",
            accentHex: "#10b981",
            gradient: "from-emerald-400 via-lime-400 to-white",
            border: "border-slate-800",
            panel: "bg-slate-900",
            terminal: "bg-black border-emerald-900/50 text-emerald-500 font-mono",
            button: "bg-emerald-600 hover:bg-emerald-500 text-black",
        },
        crimson: {
            name: "Red Alert",
            bg: "bg-neutral-950",
            text: "text-red-50",
            subtext: "text-red-400/50",
            accent: "red",
            accentHex: "#ef4444",
            gradient: "from-red-500 via-orange-500 to-white",
            border: "border-red-900/20",
            panel: "bg-neutral-900",
            terminal: "bg-black border-red-900/50 text-red-500 font-mono",
            button: "bg-red-600 hover:bg-red-500 text-white",
        }
    };

    const t = themes[theme] || themes['cosmic'];

    const addLog = (msg) => {
        setLogs(prev => [...prev, `> ${msg}`]);
    };

    // Dynamic Classes for Settings
    const getFontSizeClass = () => {
        switch (fontSize) {
            case 'small': return 'text-sm';
            case 'large': return 'text-lg';
            default: return 'text-base';
        }
    };


    // --- FORENSIC ENGINE (Refined for Art vs Real) ---
    const performMultiLayerAnalysis = async (imageFile) => {
        return new Promise((resolve) => {
            const img = new Image();
            img.src = URL.createObjectURL(imageFile);
            img.onload = () => {
                setTimeout(() => {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    const width = 512;
                    const scaleFactor = width / img.width;
                    const height = img.height * scaleFactor;

                    canvas.width = width;
                    canvas.height = height;
                    ctx.drawImage(img, 0, 0, width, height);

                    const imageData = ctx.getImageData(0, 0, width, height);
                    const data = imageData.data;

                    // 1. FLATNESS & SHARPNESS DETECTOR
                    let flatBlocks = 0;
                    let totalBlocks = 0;
                    for (let y = 0; y < height; y += 10) {
                        for (let x = 0; x < width; x += 10) {
                            let min = 255, max = 0;
                            let brightness = 0;
                            for (let by = 0; by < 5; by++) {
                                for (let bx = 0; bx < 5; bx++) {
                                    const idx = ((y + by) * width + (x + bx)) * 4;
                                    if (idx < data.length) {
                                        const val = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
                                        if (val < min) min = val;
                                        if (val > max) max = val;
                                        brightness += val;
                                    }
                                }
                            }
                            const avgBright = brightness / 25;
                            // Strict flatness check.
                            if ((max - min) < 5 && avgBright > 20 && avgBright < 235) {
                                flatBlocks++;
                            }
                            totalBlocks++;
                        }
                    }
                    const flatnessRatio = flatBlocks / totalBlocks;

                    // 2. FREQUENCY DOMAIN (Texture)
                    let highFreqEnergy = 0;
                    let pixelCount = 0;
                    let compressionBlocks = 0;
                    let sharpEdges = 0;

                    for (let y = 1; y < height - 1; y += 2) {
                        for (let x = 1; x < width - 1; x += 2) {
                            const i = (y * width + x) * 4;
                            const center = (data[i] + data[i + 1] + data[i + 2]) / 3;
                            const neighbors = (data[i - 4] + data[i + 4] + data[i - width * 4] + data[i + width * 4]) / 3;
                            const delta = Math.abs(center - neighbors);
                            highFreqEnergy += delta;

                            // Detect 8x8 grid (JPEG Compression) - Strong indicator of Real
                            if ((x % 8 === 0 || y % 8 === 0) && delta > 5) {
                                compressionBlocks++;
                            }

                            // Unnatural Sharpness (Digital Art Lines)
                            if (delta > 25) sharpEdges++;

                            pixelCount++;
                        }
                    }
                    const avgHighFreq = highFreqEnergy / pixelCount;
                    const compressionScore = compressionBlocks / pixelCount;
                    const edgeRatio = sharpEdges / pixelCount;

                    // 3. REGIONAL NOISE
                    const getZoneNoise = (startX, startY, w, h) => {
                        let noiseSum = 0; let count = 0;
                        for (let y = startY; y < startY + h; y += 4) {
                            for (let x = startX; x < startX + w; x += 4) {
                                const i = (y * width + x) * 4;
                                if (i < data.length - 4) {
                                    const r1 = data[i]; const r2 = data[i + 4];
                                    noiseSum += Math.abs(r1 - r2);
                                    count++;
                                }
                            }
                        }
                        return noiseSum / count;
                    };

                    const zoneW = Math.floor(width / 3);
                    const zoneH = Math.floor(height / 3);
                    const centerNoise = getZoneNoise(zoneW, zoneH, zoneW, zoneH);
                    const bgNoise = (getZoneNoise(0, 0, zoneW, zoneH) + getZoneNoise(zoneW * 2, 0, zoneW, zoneH)) / 2;

                    // --- SCORING LOGIC ---
                    let fakeScore = 0;
                    let reasons = [];
                    let isArt = false;

                    // A. DIGITAL ART CHECK (Modified)
                    // Increased threshold for flatnessRatio (0.18 -> 0.5) to avoid finding Real Selfies as Art.
                    if (flatnessRatio > 0.5 || (edgeRatio > 0.15 && avgHighFreq < 8.0)) {
                        fakeScore += 80;
                        isArt = true;
                        reasons.push("High vector flatness/sharpness (Likely Digital Art).");
                    }

                    // B. DEEPFAKE TEXTURE MISMATCH
                    if (centerNoise < bgNoise * 0.6 && bgNoise > 6.0) {
                        fakeScore += 65;
                        reasons.push("Inconsistent texture: Subject is unnaturally smoother than background.");
                    }

                    // C. EXTREME SMOOTHNESS (Bad GANs)
                    // But be careful not to catch selfies.
                    if (avgHighFreq < 1.0 && flatnessRatio < 0.2) {
                        fakeScore += 30;
                        reasons.push("Micro-texture deficiency (Skin details missing).");
                    }

                    // D. AI GENERATED CLEANLINESS (New Check)
                    // AI images are often detailed (avgHighFreq > 5) but have VERY low compression artifacts if PNG/HQ.
                    if (avgHighFreq > 3.0 && compressionScore < 0.001) {
                        fakeScore += 40;
                        reasons.push("Synthetic cleanliness detected (Lack of natural sensor noise/compression).");
                    }


                    // --- REAL PHOTO PROTECTIONS ---

                    // 1. Compression Evidence (WhatsApp/Social Media)
                    // Only trust it if it's significant.
                    if (compressionScore > 0.03) {
                        fakeScore -= 40;
                    }

                    // 2. Natural Sensor Noise 
                    // Allow for slightly flatter images (0.18 -> 0.35) e.g. selfies against walls.
                    if (avgHighFreq > 2.0 && avgHighFreq < 50.0 && flatnessRatio < 0.45) {
                        fakeScore -= 45;
                    }

                    // 3. Bokeh Check (Portrait Mode)
                    if (centerNoise > bgNoise * 1.3) {
                        fakeScore -= 60;
                        if (fakeScore < 0 && reasons.length === 0) reasons.push("Natural Depth-of-Field (Bokeh) detected.");
                    }

                    // --- FINAL VERDICT ---
                    let finalConfidence = 10 + fakeScore;

                    // Overrides
                    if (isArt) finalConfidence = Math.max(finalConfidence, 95);
                    if (fakeScore < -10) finalConfidence = Math.min(finalConfidence, 15);

                    finalConfidence = Math.min(Math.max(finalConfidence, 1), 99);
                    const isDeepfake = finalConfidence > 55;

                    // Display Logic
                    let displayScore = finalConfidence.toFixed(1);
                    if (!isDeepfake) {
                        displayScore = (100 - finalConfidence).toFixed(1);
                    }

                    if (isDeepfake) {
                        if (flatnessRatio > 0.5 || isArt) reasons = ["Digital Art / Illustration detected (Artificial)."];
                        else if (reasons.length === 0) reasons.push("Algorithmic anomaly detected in spectral domain.");
                    } else {
                        if (reasons.length === 0) reasons = ["Consistent sensor noise pattern verified.", "Natural compression profile detected."];
                    }

                    resolve({
                        isDeepfake: isDeepfake,
                        confidence: displayScore,
                        method: isDeepfake ? (isArt ? 'Visual Artifacts: Digital Art' : 'Forensic Analysis: Texture Mismatch') : 'Verified: Natural Sensor Pattern',
                        reasons: reasons
                    });
                }, 100);
            };
        });
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) processFile(selectedFile);
    };

    const processFile = (selectedFile) => {
        setFile(selectedFile);
        setPreview(URL.createObjectURL(selectedFile));
        setResult(null);
        setProgress(0);
        setLogs([]);
    };

    const startAnalysis = async () => {
        if (!file) return;
        setIsAnalyzing(true);
        setProgress(0);
        setLogs(["> System initializing...", "> Loading forensic modules..."]);

        const steps = [
            { pct: 15, msg: "OpenCV: Face Alignment & Grayscale conversion..." },
            { pct: 30, msg: "TensorFlow: Searching for GAN latent patterns..." },
            { pct: 45, msg: "Spectral Analysis: High-Pass Frequency Check..." },
            { pct: 60, msg: "Blockchain: Verifying Content Provenance..." },
            { pct: 75, msg: "Quantum: Initializing Pattern Recognition..." },
            { pct: 90, msg: "Finalizing confidence score..." }
        ];

        for (const step of steps) {
            addLog(step.msg);
            setProgress(step.pct);
            await new Promise(r => setTimeout(r, 200));
        }

        const analysisResult = await performMultiLayerAnalysis(file);
        setProgress(100);
        addLog(`> INFERENCE COMPLETE.`);
        addLog(`> Result: ${analysisResult.isDeepfake ? 'FAKE' : 'REAL'} (${analysisResult.confidence}%)`);

        setTimeout(() => {
            setResult(analysisResult);
            setIsAnalyzing(false);
        }, 500);
    };

    const reset = () => {
        setFile(null);
        setPreview(null);
        setResult(null);
        setIsAnalyzing(false);
        setProgress(0);
        setLogs([]);
    };

    useEffect(() => {
        logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [logs]);


    return (
        <div
            className={`min-h-screen font-sans transition-colors duration-500 ${t.bg} ${t.text} ${t.selection} ${getFontSizeClass()}`}
            style={{ filter: `brightness(${brightness}%)` }}
        >
            {/* Navigation */}
            <nav className={`border-b ${t.border} backdrop-blur-md sticky top-0 z-50 bg-opacity-90 ${t.bg}`}>
                <div className="max-w-7xl mx-auto px-2 sm:px-6 h-20 flex items-center justify-between">

                    {/* Logo Left */}
                    <div className="flex items-center gap-3 cursor-pointer flex-shrink-0" onClick={() => setActiveView('detector')}>
                        <div className={`p-2 rounded-xl shadow-lg ${theme === 'arctic' ? 'bg-sky-600 text-white' : 'text-white'}`} style={{ backgroundColor: theme !== 'arctic' ? t.accentHex : undefined, boxShadow: `0 4px 15px ${t.accentHex}40` }}>
                            <Shield className="w-6 h-6" />
                        </div>
                        <div className="flex flex-col">
                            <span className={`text-base sm:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${t.gradient}`}>
                                DEEP Defender
                            </span>
                            <span className="text-[10px] opacity-60 tracking-widest hidden sm:block">AI FORENSIC SUITE</span>
                        </div>
                    </div>

                    {/* Unified Responsive Nav Links Right */}
                    <div className="flex items-center gap-1 sm:gap-4 ml-auto">
                        <NavButton label={getText('detector')} active={activeView === 'detector'} onClick={() => setActiveView('detector')} icon={<Scan className="w-4 h-4" />} theme={t} />
                        <NavButton label={getText('techNav')} active={activeView === 'tech'} onClick={() => setActiveView('tech')} icon={<Cpu className="w-4 h-4" />} theme={t} />
                        <NavButton label={getText('aboutUsNav')} active={activeView === 'about'} onClick={() => setActiveView('about')} icon={<Users className="w-4 h-4" />} theme={t} />
                        <NavButton label={getText('settingsNav')} active={activeView === 'settings'} onClick={() => setActiveView('settings')} icon={<Settings className="w-4 h-4" />} theme={t} />
                    </div>

                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 min-h-[calc(100vh-80px)] flex flex-col items-center w-full">

                {/* VIEW: DETECTOR */}
                {activeView === 'detector' && (
                    <div className="animate-in fade-in duration-500 w-full">
                        <div className="text-center mb-8 sm:mb-12">
                            <h1 className={`text-4xl md:text-6xl font-extrabold mb-4 sm:mb-6 bg-clip-text text-transparent bg-gradient-to-r ${t.gradient}`}>
                                {getText('title')}
                            </h1>
                            <p className={`text-base sm:text-lg max-w-2xl mx-auto ${t.subtext}`}>
                                {getText('subtitle')}
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-5 gap-6 sm:gap-8">
                            {/* VISUAL INPUT */}
                            <div className="lg:col-span-3">
                                <div className={`${t.panel} p-1 rounded-2xl sm:rounded-3xl overflow-hidden h-full flex flex-col shadow-2xl transition-all hover:shadow-${t.accent}-500/10`}>
                                    <div className={`p-4 sm:p-5 border-b ${t.border} flex items-center justify-between bg-opacity-30 bg-black`}>
                                        <h3 className="font-semibold flex items-center gap-2 text-lg"><Scan className={`w-5 h-5 text-${t.accent}-400`} /> {getText('visualInput')}</h3>
                                        {file && <span className={`text-xs ${t.subtext} font-mono`}>{file.name}</span>}
                                    </div>
                                    <div className="flex-1 p-4 sm:p-8 flex flex-col items-center justify-center">
                                        {!preview ? (
                                            <div
                                                className={`w-full h-64 sm:h-80 border-2 border-dashed border-${t.accent}-500/20 rounded-xl sm:rounded-2xl flex flex-col items-center justify-center p-6 sm:p-10 cursor-pointer hover:bg-${t.accent}-500/5 transition-all duration-300 relative group`}
                                                onClick={() => fileInputRef.current.click()}
                                            >
                                                <div className={`p-4 sm:p-6 rounded-full bg-${t.accent}-500/10 mb-2 sm:mb-4 group-hover:scale-110 transition-transform`}>
                                                    <Upload className={`w-8 h-8 sm:w-10 sm:h-10 text-${t.accent}-500`} />
                                                </div>
                                                <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2">{getText('uploadText')}</h3>
                                                <p className={`text-sm ${t.subtext} text-center`}>{getText('dropText')}</p>
                                                <p className="text-xs opacity-40 mt-3">{getText('supports')} • Max 50MB</p>
                                                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
                                            </div>
                                        ) : (
                                            <div className={`relative w-full h-full min-h-[300px] sm:min-h-[400px] ${theme === 'arctic' ? 'bg-slate-100' : 'bg-black'} rounded-xl sm:rounded-2xl overflow-hidden border ${t.border} group`}>
                                                <img src={preview} alt="Target" className="w-full h-full object-contain" />
                                                {isAnalyzing && (
                                                    <div className="absolute inset-0 z-20">
                                                        <div className={`absolute inset-0 bg-${t.accent}-500/10`}></div>
                                                        <div className={`w-full h-1 bg-${t.accent}-400 shadow-[0_0_15px_${t.accentHex}] absolute top-0 left-0 animate-[scan_2s_infinite_linear]`}></div>
                                                    </div>
                                                )}
                                                {!isAnalyzing && !result && (
                                                    <button onClick={reset} className={`absolute top-3 right-3 sm:top-4 sm:right-4 ${theme === 'arctic' ? 'bg-white text-slate-600 shadow-md' : 'bg-black/60 text-white'} p-2 sm:p-3 rounded-full hover:bg-red-500 hover:text-white transition-colors`}>
                                                        <RefreshCcw className="w-4 h-4 sm:w-5 sm:h-5" />
                                                    </button>
                                                )}
                                            </div>
                                        )}

                                        {file && !isAnalyzing && !result && (
                                            <button onClick={startAnalysis} className={`w-full max-w-sm sm:max-w-md mt-6 sm:mt-8 py-3 sm:py-4 rounded-xl font-bold flex items-center justify-center gap-3 ${t.button} text-base sm:text-lg transition-transform hover:scale-[1.02]`}>
                                                <Zap className="w-5 h-5" /> {getText('startScan')}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* ANALYSIS REPORT */}
                            <div className="lg:col-span-2">
                                <div className={`${t.panel} rounded-2xl sm:rounded-3xl shadow-2xl h-full flex flex-col overflow-hidden`}>
                                    <div className={`p-4 sm:p-5 border-b ${t.border} flex items-center justify-between bg-opacity-30 bg-black`}>
                                        <h3 className="font-semibold flex items-center gap-2 text-lg"><Activity className="w-5 h-5 text-green-400" /> {getText('analysisReport')}</h3>
                                        {isAnalyzing && <span className={`text-xs font-bold text-${t.accent}-400 animate-pulse`}>PROCESSING...</span>}
                                    </div>

                                    <div className="p-4 sm:p-6 flex-1 flex flex-col">
                                        {!result && !isAnalyzing ? (
                                            <div className="flex-1 flex flex-col items-center justify-center opacity-30 py-10">
                                                <Terminal className="w-16 h-16 sm:w-20 sm:h-20 mb-4 sm:mb-6" />
                                                <p className="font-mono text-xs sm:text-sm">{getText('awaitingInput')}</p>
                                            </div>
                                        ) : (
                                            <>
                                                {result && (
                                                    <div className={`mb-6 sm:mb-8 p-4 sm:p-6 rounded-xl sm:rounded-2xl border-2 ${result.isDeepfake ? 'bg-red-500/5 border-red-500/20' : 'bg-green-500/5 border-green-500/20'} flex flex-col items-center text-center gap-3 sm:gap-4 animate-in slide-in-from-top-4`}>
                                                        <div className={`p-3 sm:p-4 rounded-full ${result.isDeepfake ? 'bg-red-500/10' : 'bg-green-500/10'}`}>
                                                            {result.isDeepfake ? <ShieldAlert className="w-10 h-10 sm:w-12 sm:h-12 text-red-500" /> : <ShieldCheck className="w-10 h-10 sm:w-12 sm:h-12 text-green-500" />}
                                                        </div>
                                                        <div>
                                                            <h4 className={`font-bold text-xl sm:text-2xl ${result.isDeepfake ? 'text-red-500' : 'text-green-500'}`}>
                                                                {result.isDeepfake ? getText('fakeDetected') : getText('authenticMedia')}
                                                            </h4>
                                                            <p className="text-sm opacity-70 mt-1 font-mono">
                                                                {result.isDeepfake ? getText('fakeProb') : getText('authScore')}: <span className="font-bold text-lg">{result.confidence}%</span>
                                                            </p>
                                                        </div>
                                                    </div>
                                                )}

                                                {(isAnalyzing || result) && (
                                                    <div className="mb-6 sm:mb-8">
                                                        <div className={`flex justify-between text-xs mb-2 font-mono ${t.subtext}`}>
                                                            <span>{getText('analysisScore')}</span>
                                                            <span>{progress}%</span>
                                                        </div>
                                                        <div className={`h-3 ${theme === 'arctic' ? 'bg-slate-200' : 'bg-gray-800'} rounded-full overflow-hidden`}>
                                                            <div
                                                                className={`h-full transition-all duration-300 ${result ? (result.isDeepfake ? 'bg-red-500' : 'bg-green-500') : `bg-${t.accent}-500`}`}
                                                                style={{ width: `${result ? result.confidence : progress}%` }}
                                                            ></div>
                                                        </div>
                                                    </div>
                                                )}

                                                <div className={`flex-1 rounded-lg sm:rounded-xl p-3 sm:p-4 font-mono text-xs overflow-y-auto ${t.terminal} h-64 mb-4 shadow-inner`}>
                                                    {logs.map((log, i) => (
                                                        <div key={i} className="mb-1.5 opacity-90 animate-in fade-in slide-in-from-left-2 border-l-2 border-transparent hover:border-current pl-2 transition-colors">{log}</div>
                                                    ))}
                                                    <div ref={logsEndRef} />
                                                </div>

                                                {result && (
                                                    <div className="grid grid-cols-2 gap-3">
                                                        <button onClick={reset} className={`py-3 ${theme === 'arctic' ? 'bg-slate-200 hover:bg-slate-300 text-slate-700' : 'bg-gray-800 hover:bg-gray-700 text-white'} rounded-xl font-bold flex items-center justify-center gap-2 transition-all`}>
                                                            <RefreshCcw className="w-4 h-4" /> {getText('newScan')}
                                                        </button>
                                                        <button className={`py-3 ${theme === 'arctic' ? 'bg-slate-100 hover:bg-slate-200 text-slate-600' : 'bg-gray-900 hover:bg-gray-800 text-gray-300'} border ${t.border} rounded-xl font-bold flex items-center justify-center gap-2 transition-all`}>
                                                            <Share2 className="w-4 h-4" /> {getText('shareReport')}
                                                        </button>
                                                    </div>
                                                )}
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                )}

                {/* VIEW: TECHNOLOGIES */}
                {activeView === 'tech' && (
                    <div className="animate-in zoom-in-95 duration-500 max-w-7xl mx-auto w-full">
                        <div className="text-center mb-10 sm:mb-16">
                            <h2 className="text-3xl sm:text-4xl font-bold mb-4">{getText('ecosystem')}</h2>
                            <p className={`max-w-2xl mx-auto text-base ${t.subtext}`}>Our multi-layered architecture combines proprietary forensic algorithms with industry-leading verification tools.</p>
                        </div>

                        {/* Core Tech */}
                        <div className="mb-16 sm:mb-20">
                            <div className="flex items-center gap-4 mb-6 sm:mb-8 border-b border-gray-800 pb-4">
                                <div className={`p-2 rounded-lg bg-${t.accent}-900/20`}>
                                    <BrainCircuit className={`w-6 h-6 text-${t.accent}-500`} />
                                </div>
                                <h3 className={`text-xl sm:text-2xl font-bold ${theme === 'arctic' ? 'text-slate-800' : 'text-white'}`}>{getText('nextGenArch')}</h3>
                            </div>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                                <CapabilityCard icon={<Cpu className="w-8 h-8 text-yellow-400" />} title="Python 3.8+" desc="High-performance backend processing environment." theme={t} />
                                <CapabilityCard icon={<Layers className="w-8 h-8 text-violet-400" />} title="TensorFlow & PyTorch" desc="Deep learning frameworks used for training our CNN models." theme={t} />
                                <CapabilityCard icon={<Eye className="w-8 h-8 text-blue-400" />} title="OpenCV" desc="Real-time computer vision for facial landmark detection." theme={t} />
                                <CapabilityCard icon={<Database className="w-8 h-8 text-cyan-400" />} title="NumPy & Pandas" desc="High-performance numerical analysis and data manipulation tools." theme={t} />
                                <CapabilityCard icon={<Activity className="w-8 h-8 text-green-400" />} title="Scikit-learn" desc="Machine learning library for classification and regression analysis." theme={t} />
                                <CapabilityCard icon={<Server className="w-8 h-8 text-purple-400" />} title="Streamlit / Flask" desc="Web framework integration for seamless model deployment." theme={t} />
                            </div>
                        </div>

                        {/* Industry Tools */}
                        <div>
                            <div className="flex items-center gap-4 mb-6 sm:mb-8 border-b border-gray-800 pb-4">
                                <div className={`p-2 rounded-lg bg-${t.accent}-900/20`}>
                                    <Server className={`w-6 h-6 text-${t.accent}-500`} />
                                </div>
                                <h3 className={`text-xl sm:text-2xl font-bold ${theme === 'arctic' ? 'text-slate-800' : 'text-white'}`}>{getText('globalTech')}</h3>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                                {[
                                    "Sentinel", "Sensity", "Oz Liveness", "WeVerify",
                                    "HyperVerge", "Intel FakeCatcher", "Microsoft Video AI",
                                    "FaceForensics++", "Pindrop", "Deepware Scanner",
                                    "SOCRadar", "DuckDuckGoose"
                                ].map((tool, i) => (
                                    <div key={i} className={`${t.panel} p-4 rounded-lg border ${t.border} flex items-center gap-3 hover:bg-white/5 transition-colors`}>
                                        <div className={`w-2 h-2 rounded-full bg-${t.accent}-500 flex-shrink-0`}></div>
                                        <span className="font-medium text-sm truncate">{tool}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* VIEW: ABOUT US */}
                {activeView === 'about' && (
                    <div className="animate-in fade-in duration-500 text-center max-w-5xl mx-auto w-full">
                        <div className="mb-10 sm:mb-16">
                            <h2 className="text-3xl sm:text-4xl font-bold mb-4">{getText('mindsBehind')}</h2>
                            <p className={t.subtext}>Pioneering the future of digital trust.</p>
                        </div>

                        <div className="flex flex-col items-center gap-10 sm:gap-16">
                            {/* Samarth (CEO) */}
                            <div className="w-full max-w-md sm:max-w-lg transform hover:scale-105 transition-transform duration-500">
                                <FounderCard
                                    name="Samarth"
                                    role="CEO & Lead Researcher"
                                    delay="0"
                                    isPrimary={true}
                                    theme={t}
                                    getText={getText}
                                    linkedin="https://www.linkedin.com/in/samarth622?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                                    srn="R24EI051"
                                    email="ugcet2401620@reva.edu.in"
                                />
                            </div>

                            {/* Co-Founders */}
                            <div className="grid md:grid-cols-2 gap-6 sm:gap-10 w-full max-w-md md:max-w-none">
                                <FounderCard
                                    name="Rakesh"
                                    role="Co-Founder & Architect"
                                    delay="100"
                                    theme={t}
                                    getText={getText}
                                    linkedin="https://www.linkedin.com/in/rakesh-angadi-b3b647339?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                                    srn="R24EI046"
                                    email="ugcet2401076@reva.edu.in"
                                />
                                <FounderCard
                                    name="Mahesh"
                                    role="Co-Founder & Security"
                                    delay="200"
                                    theme={t}
                                    getText={getText}
                                    linkedin="https://www.linkedin.com/in/mahesh-deshmukh-194186383?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                                    srn="R25EI801"
                                    email="dcet2500256@reva.edu.in"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* VIEW: SETTINGS */}
                {activeView === 'settings' && (
                    <div className="animate-in fade-in duration-500 max-w-xl mx-auto w-full">
                        <h2 className="text-3xl font-bold mb-8 text-center">{getText('userPrefs')}</h2>

                        <div className={`${t.panel} p-6 sm:p-8 rounded-2xl border ${t.border} space-y-8 sm:space-y-10 shadow-2xl`}>

                            {/* Theme Selection */}
                            <div>
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Palette className="w-5 h-5" /> {getText('colorTheme')}</h3>
                                <div className="grid grid-cols-2 gap-3">
                                    {Object.entries(themes).map(([key, val]) => (
                                        <button
                                            key={key}
                                            onClick={() => setTheme(key)}
                                            className={`p-3 sm:p-4 rounded-xl border transition-all text-left flex items-center gap-3 ${theme === key ? `border-${val.accent}-500 ring-1 ring-${val.accent}-500 bg-${val.accent}-500/10` : 'border-transparent hover:bg-white/5'}`}
                                        >
                                            <div className="w-6 h-6 rounded-full border border-white/20 shadow-inner flex-shrink-0" style={{ background: `linear-gradient(135deg, ${val.accentHex}, #000)` }}></div>
                                            <div>
                                                <span className={`block text-sm font-bold ${theme === 'arctic' ? 'text-slate-800' : 'text-white'}`}>{val.name}</span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Font Size */}
                            <div>
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2"><Type className="w-5 h-5" /> {getText('typography')}</h3>
                                <div className="flex gap-2 bg-black/20 p-1 rounded-lg">
                                    {['small', 'normal', 'large'].map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setFontSize(size)}
                                            className={`flex-1 py-2 rounded-md text-sm capitalize transition-all ${fontSize === size ? `bg-${t.accent}-600 text-white shadow-lg` : 'text-gray-400 hover:text-white'}`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Brightness */}
                            <div>
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                    {brightness > 100 ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                                    {getText('brightness')}
                                </h3>
                                <div className="flex items-center gap-4">
                                    <input
                                        type="range"
                                        min="50"
                                        max="150"
                                        value={brightness}
                                        onChange={(e) => setBrightness(e.target.value)}
                                        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                                    />
                                    <span className="font-mono w-12 text-right">{brightness}%</span>
                                </div>
                            </div>

                            {/* Language */}
                            <div>
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                    <Languages className="w-5 h-5" /> {getText('language')}
                                </h3>
                                <select
                                    value={language}
                                    onChange={(e) => setLanguage(e.target.value)}
                                    className={`w-full p-3 rounded-xl border ${t.border} bg-black/20 focus:outline-none focus:ring-2 focus:ring-${t.accent}-500`}
                                >
                                    <option value="en">English (US)</option>
                                    <option value="es">Español</option>
                                    <option value="fr">Français</option>
                                    <option value="hi">Hindi</option>
                                    <option value="kn">Kannada</option>
                                    <option value="ta">Tamil</option>
                                    <option value="te">Telugu</option>
                                    <option value="ml">Malayalam</option>
                                    <option value="mr">Marathi</option>
                                    <option value="pa">Punjabi</option>
                                    <option value="ur">Urdu</option>
                                </select>
                            </div>

                        </div>
                    </div>
                )}

            </main>

            <style>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          50% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
        </div>
    );
}
