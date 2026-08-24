export type Language = 'en' | 'hi' | 'te' | 'ta';

export interface TranslationDictionary {
  brandName: string;
  nationalTagline: string;
  nav: {
    home: string;
    findHospitals: string;
    emergencySos: string;
    highwayAccident: string;
    schemes: string;
    portals: string;
    telemedicine: string;
    login: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    findNearMe: string;
    emergencySosButton: string;
    verifiedBadge: string;
    verifiedSub: string;
    statsHospitals: string;
    statsBeds: string;
    statsAmbulances: string;
    statsPmjay: string;
  };
  emergency: {
    title: string;
    subtitle: string;
    triggerSos: string;
    cancelCount: string;
    selectType: string;
    roadAccident: string;
    cardiacEmergency: string;
    traumaEmergency: string;
    maternalEmergency: string;
    burnEmergency: string;
    respiratoryEmergency: string;
    gpsAcquiring: string;
    gpsReady: string;
    goldenHourWarning: string;
    dispatchedAmbulance: string;
    nearestTraumaCenter: string;
    call112: string;
    call108: string;
  };
  assistant: {
    title: string;
    welcomeMsg: string;
    disclaimer: string;
    askPlaceholder: string;
    suggestFindHospitals: string;
    suggestPmjayRules: string;
    suggestFirstAid: string;
    suggestEhrHelp: string;
    emergencyEscalation: string;
  };
  portals: {
    patient: string;
    govtHospital: string;
    privateHospital: string;
    doctor: string;
    ambulance: string;
    insurance: string;
    admin: string;
    superadmin: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    brandName: 'SwasthyaSetu',
    nationalTagline: 'National Unified Digital Healthcare Platform of India',
    nav: {
      home: 'Home',
      findHospitals: 'Find Hospitals',
      emergencySos: 'Emergency SOS',
      highwayAccident: 'Highway Smart Response',
      schemes: 'PM-JAY & Schemes',
      portals: 'Portals',
      telemedicine: 'Teleconsult',
      login: 'Sign In',
    },
    hero: {
      badge: 'Ministry of Health & ABDM Compliant Architecture',
      title: 'Connecting Every Indian to Verified Healthcare & Rapid Emergency Response',
      subtitle: 'Discover official ABDM HFR-verified hospitals, request instant emergency ambulance dispatch, track highway accidents in real-time, and manage your longitudinal health records securely.',
      searchPlaceholder: 'Search by Hospital, Specialty (e.g. Cardiology), City or Pincode...',
      findNearMe: 'Locate Nearest Facility',
      emergencySosButton: 'Emergency SOS (108/112)',
      verifiedBadge: 'Verified HFR Source',
      verifiedSub: 'Official Facility Synchronization',
      statsHospitals: 'Verified Facilities',
      statsBeds: 'Tracked Beds',
      statsAmbulances: 'Active Ambulances',
      statsPmjay: 'Empanelled Centers',
    },
    emergency: {
      title: 'Emergency Response & Live Trauma Dispatch',
      subtitle: 'Immediate GPS telemetry dispatch to nearest Advanced Life Support (ALS) ambulances and trauma centers.',
      triggerSos: 'HOLD TO TRIGGER SOS (3s)',
      cancelCount: 'Cancel SOS',
      selectType: 'Select Emergency Incident Type',
      roadAccident: 'Highway / Road Accident',
      cardiacEmergency: 'Cardiac / Stroke Emergency',
      traumaEmergency: 'Severe Trauma / Hemorrhage',
      maternalEmergency: 'Maternal / Obstetric Emergency',
      burnEmergency: 'Burn / Fire Injury',
      respiratoryEmergency: 'Severe Respiratory Distress',
      gpsAcquiring: 'Locking GPS Coordinates...',
      gpsReady: 'Location Locked with High Accuracy',
      goldenHourWarning: 'Golden Hour Protocol Activated: Time to Care Critical',
      dispatchedAmbulance: 'Nearest Dispatched Ambulance',
      nearestTraumaCenter: 'Designated Level-1 Trauma Hospital',
      call112: 'National Emergency 112',
      call108: 'Ambulance Helpline 108',
    },
    assistant: {
      title: 'SwasthyaMitra AI Health Guide',
      welcomeMsg: 'Namaste! I am SwasthyaMitra, your national digital health assistant. How can I assist you with hospital discovery, scheme eligibility, or health records today?',
      disclaimer: 'Note: I provide health navigation and first-aid guidance. I do not prescribe medicines or replace licensed medical doctors. For emergencies, press Emergency SOS.',
      askPlaceholder: 'Ask in English, Hindi, Telugu, or Tamil...',
      suggestFindHospitals: 'Find nearest 24x7 ICU hospital',
      suggestPmjayRules: 'Check PM-JAY eligibility criteria',
      suggestFirstAid: 'First aid for severe bleeding & fractures',
      suggestEhrHelp: 'How to download my Digital Health Card?',
      emergencyEscalation: 'Urgent symptoms detected! Please use Emergency SOS or call 108 immediately.',
    },
    portals: {
      patient: 'Patient Health Portal',
      govtHospital: 'Government Hospital Portal',
      privateHospital: 'Private Hospital Portal',
      doctor: 'Doctor & RMP Clinical Portal',
      ambulance: 'Ambulance Fleet Dispatch',
      insurance: 'Insurance & TPA Cashless Desk',
      admin: 'State & Health Administrator',
      superadmin: 'National Super Administrator',
    },
  },
  hi: {
    brandName: 'स्वास्थ्यसेतु',
    nationalTagline: 'भारत का राष्ट्रीय एकीकृत डिजिटल स्वास्थ्य मंच',
    nav: {
      home: 'मुख्य पृष्ठ',
      findHospitals: 'अस्पताल खोजें',
      emergencySos: 'आपातकालीन SOS',
      highwayAccident: 'राजमार्ग स्मार्ट प्रतिक्रिया',
      schemes: 'पीएम-जय और योजनाएं',
      portals: 'पोर्टल',
      telemedicine: 'ई-परामर्श',
      login: 'लॉग इन',
    },
    hero: {
      badge: 'स्वास्थ्य मंत्रालय एवं ABDM अनुपालन प्रणाली',
      title: 'प्रत्येक भारतीय को सत्यापित स्वास्थ्य सेवा और त्वरित आपातकालीन सहायता से जोड़ना',
      subtitle: 'आधिकारिक ABDM HFR-सत्यापित अस्पतालों की खोज करें, तत्काल एम्बुलेंस प्राप्त करें, राजमार्ग दुर्घटनाओं की लाइव निगरानी करें और अपने स्वास्थ्य रिकॉर्ड सुरक्षित रखें।',
      searchPlaceholder: 'अस्पताल, विशेषता (उदा. कार्डियोलॉजी), शहर या पिनकोड खोजें...',
      findNearMe: 'निकटतम अस्पताल खोजें',
      emergencySosButton: 'आपातकालीन SOS (108/112)',
      verifiedBadge: 'सत्यापित HFR स्रोत',
      verifiedSub: 'आधिकारिक सुविधा सिंक्रनाइज़ेशन',
      statsHospitals: 'सत्यापित अस्पताल',
      statsBeds: 'ट्रैक किए गए बेड',
      statsAmbulances: 'सक्रिय एम्बुलेंस',
      statsPmjay: 'पैनलबद्ध केंद्र',
    },
    emergency: {
      title: 'आपातकालीन प्रतिक्रिया एवं लाइव ट्रॉमा डिस्पैच',
      subtitle: 'निकटतम एडवांस्ड लाइफ सपोर्ट (ALS) एम्बुलेंस और ट्रॉमा केंद्रों को तत्काल जीपीएस टेलीमेट्री डिस्पैच।',
      triggerSos: 'SOS सक्रिय करने के लिए दबाएं (3 सेकंड)',
      cancelCount: 'SOS रद्द करें',
      selectType: 'आपातकालीन घटना का प्रकार चुनें',
      roadAccident: 'राजमार्ग / सड़क दुर्घटना',
      cardiacEmergency: 'हृदय / स्ट्रोक आपातकाल',
      traumaEmergency: 'गंभीर आघात / रक्तस्राव',
      maternalEmergency: 'मातृ / प्रसूति आपातकाल',
      burnEmergency: 'आग / जलने की चोट',
      respiratoryEmergency: 'गंभीर सांस की तकलीफ',
      gpsAcquiring: 'जीपीएस स्थान प्राप्त किया जा रहा है...',
      gpsReady: 'सटीक स्थान लॉक किया गया',
      goldenHourWarning: 'गोल्डन ऑवर प्रोटोकॉल सक्रिय: समय अत्यंत महत्वपूर्ण है',
      dispatchedAmbulance: 'निकटतम रवाना की गई एम्बुलेंस',
      nearestTraumaCenter: 'नामित स्तर-1 ट्रॉमा अस्पताल',
      call112: 'राष्ट्रीय आपातकालीन 112',
      call108: 'एम्बुलेंस हेल्पलाइन 108',
    },
    assistant: {
      title: 'स्वास्थ्यमित्र एआई स्वास्थ्य मार्गदर्शक',
      welcomeMsg: 'नमस्ते! मैं स्वास्थ्यमित्र हूँ, आपका राष्ट्रीय स्वास्थ्य सहायक। अस्पताल खोजने, सरकारी योजनाओं की पात्रता या स्वास्थ्य रिकॉर्ड में मैं आपकी कैसे सहायता कर सकता हूँ?',
      disclaimer: 'सूचना: मैं स्वास्थ्य जानकारी और प्राथमिक उपचार मार्गदर्शन प्रदान करता हूँ। मैं दवाएं नहीं लिखता या डॉक्टर का विकल्प नहीं हूँ। आपातकाल में SOS का उपयोग करें।',
      askPlaceholder: 'हिंदी, अंग्रेजी, तेलुगु या तमिल में पूछें...',
      suggestFindHospitals: 'निकटतम 24x7 आईसीयू अस्पताल खोजें',
      suggestPmjayRules: 'आयुष्मान भारत (PM-JAY) पात्रता की जाँच करें',
      suggestFirstAid: 'गंभीर रक्तस्राव के लिए प्राथमिक उपचार',
      suggestEhrHelp: 'डिजिटल हेल्थ कार्ड कैसे डाउनलोड करें?',
      emergencyEscalation: 'गंभीर लक्षण पाए गए! कृपया तुरंत इमरजेंसी SOS दबाएं या 108 पर कॉल करें।',
    },
    portals: {
      patient: 'मरीज स्वास्थ्य पोर्टल',
      govtHospital: 'सरकारी अस्पताल पोर्टल',
      privateHospital: 'निजी अस्पताल पोर्टल',
      doctor: 'डॉक्टर एवं चिकित्सक पोर्टल',
      ambulance: 'एम्बुलेंस फ्लीट डिस्पैच',
      insurance: 'बीमा एवं टीपीए कैशलेस डेस्क',
      admin: 'राज्य एवं स्वास्थ्य प्रशासक',
      superadmin: 'राष्ट्रीय सुपर प्रशासक',
    },
  },
  te: {
    brandName: 'స్వాస్థ్యసేతు',
    nationalTagline: 'భారత జాతీయ సమగ్ర డిజిటల్ ఆరోగ్య వేదిక',
    nav: {
      home: 'హోమ్',
      findHospitals: 'ఆసుపత్రులు',
      emergencySos: 'ఎమర్జెన్సీ SOS',
      highwayAccident: 'హైవే రెస్పాన్స్',
      schemes: 'ఆరోగ్యశ్రీ & పథకాలు',
      portals: 'పోర్టల్స్',
      telemedicine: 'టెలికన్సల్ట్',
      login: 'లాగిన్',
    },
    hero: {
      badge: 'ఆరోగ్య మంత్రిత్వ శాఖ & ABDM ధృవీకృత ప్లాట్‌ఫారమ్',
      title: 'ప్రతి భారతీయుడికి ధృవీకరించబడిన వైద్య సేవలు & తక్షణ అత్యవసర సహాయం',
      subtitle: 'ABDM HFR-ధృవీకరించబడిన ఆసుపత్రులను కనుగొనండి, తక్షణ అంబులెన్స్ సేవలను పొందండి, హైవే ప్రమాదాలను నివారించండి మరియు మీ ఆరోగ్య రికార్డులను సురక్షితంగా నిర్వహించండి.',
      searchPlaceholder: 'ఆసుపత్రి, స్పెషాలిటీ (ఉదా. కార్డియాలజీ), నగరం లేదా పిన్‌కోడ్ శోధించండి...',
      findNearMe: 'సమీప ఆసుపత్రిని కనుగొనండి',
      emergencySosButton: 'ఎమర్జెన్సీ SOS (108/112)',
      verifiedBadge: 'ధృవీకరించబడిన HFR మూలం',
      verifiedSub: 'అధికారిక ఆసుపత్రి సమకాలీకరణ',
      statsHospitals: 'ధృవీకరించబడిన ఆసుపత్రులు',
      statsBeds: 'ట్రాక్ చేయబడిన పడకలు',
      statsAmbulances: 'అందుబాటులో ఉన్న అంబులెన్సులు',
      statsPmjay: 'ఆరోగ్యశ్రీ / PM-JAY కేంద్రాలు',
    },
    emergency: {
      title: 'అత్యవసర ప్రతిస్పందన & లైవ్ ట్రామా డిస్పాచ్',
      subtitle: 'సమీపంలోని అడ్వాన్స్‌డ్ లైఫ్ సపోర్ట్ (ALS) అంబులెన్స్‌లు మరియు ట్రామా సెంటర్లకు తక్షణ GPS సమాచారం.',
      triggerSos: 'SOS ప్రారంభించడానికి 3 సెకన్లు నొక్కండి',
      cancelCount: 'రద్దు చేయండి',
      selectType: 'అత్యవసర రకాన్ని ఎంచుకోండి',
      roadAccident: 'హైవే / రోడ్డు ప్రమాదం',
      cardiacEmergency: 'గుండెపోటు / బ్రెయిన్ స్ట్రోక్',
      traumaEmergency: 'తీవ్రమైన గాయం / రక్తస్రావం',
      maternalEmergency: 'ప్రసవ అత్యవసరం',
      burnEmergency: 'అగ్ని ప్రమాదం / కాలిన గాయాలు',
      respiratoryEmergency: 'తీవ్రమైన శ్వాసకోశ సమస్య',
      gpsAcquiring: 'GPS లొకేషన్ గుర్తిస్తోంది...',
      gpsReady: 'లొకేషన్ ఖచ్చితంగా లాక్ చేయబడింది',
      goldenHourWarning: 'గోల్డెన్ అవర్ ప్రోటోకాల్ ప్రారంభించబడింది: సమయం అత్యంత కీలకం',
      dispatchedAmbulance: 'చేరువలో ఉన్న అంబులెన్స్',
      nearestTraumaCenter: 'సమీప లెవల్-1 ట్రామా ఆసుపత్రి',
      call112: 'జాతీయ అత్యవసర నంబర్ 112',
      call108: 'అంబులెన్స్ హెల్ప్‌లైన్ 108',
    },
    assistant: {
      title: 'స్వాస్థ్యమిత్ర AI హెల్త్ గైడ్',
      welcomeMsg: 'నమస్కారం! నేను స్వాస్థ్యమిత్ర, మీ జాతీయ డిజిటల్ ఆరోగ్య సహాయకుడిని. ఆసుపత్రి శోధన, ఆరోగ్యశ్రీ/PM-JAY పథకాలు లేదా ఆరోగ్య రికార్డులలో మీకు ఎలా సహాయపడగలను?',
      disclaimer: 'గమనిక: నేను సమాచారం మరియు ప్రథమ చికిత్స మార్గదర్శకత్వాన్ని మాత్రమే అందిస్తాను. మందులను సూచించను. అత్యవసర సమయంలో SOS ఉపయోగించండి.',
      askPlaceholder: 'తెలుగు, ఇంగ్లీష్, హిందీ లేదా తమిళ్‌లో అడగండి...',
      suggestFindHospitals: 'సమీప 24x7 ICU ఆసుపత్రిని కనుగొనండి',
      suggestPmjayRules: 'ఆరోగ్యశ్రీ / PM-JAY అర్హతలను పరిశీలించండి',
      suggestFirstAid: 'రక్తస్రావానికి ప్రథమ చికిత్స',
      suggestEhrHelp: 'డిజిటల్ హెల్త్ కార్డును డౌన్‌లోడ్ చేసుకోవడం ఎలా?',
      emergencyEscalation: 'తీవ్రమైన లక్షణాలు గుర్తించబడ్డాయి! దయచేసి వెంటనే ఎమర్జెన్సీ SOS నొక్కండి లేదా 108 కి కాల్ చేయండి.',
    },
    portals: {
      patient: 'రోగి ఆరోగ్య పోర్టల్',
      govtHospital: 'ప్రభుత్వ ఆసుపత్రి పోర్టల్',
      privateHospital: 'ప్రైవేట్ ఆసుపత్రి పోర్టల్',
      doctor: 'వైద్యుల క్లినికల్ పోర్టల్',
      ambulance: 'అంబులెన్స్ ఫ్లీట్ డిస్పాచ్',
      insurance: 'భీమా & TPA క్యాష్‌లెస్ డెస్క్',
      admin: 'రాష్ట్ర & ఆరోగ్య నిర్వాహకుడు',
      superadmin: 'జాతీయ సూపర్ అడ్మినిస్ట్రేటర్',
    },
  },
  ta: {
    brandName: 'சுவாஸ்தியசேது',
    nationalTagline: 'இந்தியாவின் தேசிய ஒருங்கிணைந்த டிஜிட்டல் சுகாதார தளம்',
    nav: {
      home: 'முகப்பு',
      findHospitals: 'மருத்துவமனைகள்',
      emergencySos: 'அவசர SOS',
      highwayAccident: 'நெடுஞ்சாலை அவசர உதவி',
      schemes: 'முதல்வர் திட்டம் & PM-JAY',
      portals: 'தளங்கள்',
      telemedicine: 'தொலைமருத்துவம்',
      login: 'உள்நுழைவு',
    },
    hero: {
      badge: 'சுகாதார அமைச்சகம் & ABDM இணக்கத் தளம்',
      title: 'ஒவ்வொரு இந்தியரையும் சரிபார்க்கப்பட்ட சுகாதார சேவை மற்றும் அவசர உதவியுடன் இணைக்கிறது',
      subtitle: 'ABDM HFR-சரிபார்க்கப்பட்ட மருத்துவமனைகளைக் கண்டறியவும், அவசர ஆம்புலன்ஸ் சேவையைப் பெறவும், உங்கள் மருத்துவ பதிவுகளைப் பாதுகாப்பாக நிர்வகிக்கவும்.',
      searchPlaceholder: 'மருத்துவமனை, சிறப்பு பிரிவு (எ.கா. கார்டியாலஜி), நகரம் அல்லது பின்கோட்...',
      findNearMe: 'அருகிலுள்ள மருத்துவமனை',
      emergencySosButton: 'அவசர SOS (108/112)',
      verifiedBadge: 'சரிபார்க்கப்பட்ட HFR ஆதாரம்',
      verifiedSub: 'அதிகாரப்பூர்வ வசதி ஒருங்கிணைப்பு',
      statsHospitals: 'சரிபார்க்கப்பட்ட மையங்கள்',
      statsBeds: 'கண்காணிக்கப்படும் படுக்கைகள்',
      statsAmbulances: 'இயங்கும் ஆம்புலன்ஸ்கள்',
      statsPmjay: 'இணைக்கப்பட்ட மையங்கள்',
    },
    emergency: {
      title: 'அவசர கால மீட்பு மற்றும் நேரடி அதிர்ச்சி சிகிச்சை',
      subtitle: 'அருகிலுள்ள மேம்பட்ட ஆம்புலன்ஸ் மற்றும் விபத்து சிகிச்சை மையங்களுக்கு உடனடி ஜி.பி.எஸ் தகவல்.',
      triggerSos: 'SOS செயல்படுத்த 3 வினாடிகள் அழுத்தவும்',
      cancelCount: 'ரத்து செய்',
      selectType: 'அவசர நிகழ்வின் வகையைத் தேர்ந்தெடுக்கவும்',
      roadAccident: 'நெடுஞ்சாலை / சாலை விபத்து',
      cardiacEmergency: 'மாரடைப்பு / பக்கவாதம்',
      traumaEmergency: 'கடுமையான காயம் / இரத்தப்போக்கு',
      maternalEmergency: 'மகப்பேறு அவசரநிலை',
      burnEmergency: 'தீக்காயம் / தீ விபத்து',
      respiratoryEmergency: 'சுவாசக் கோளாறு',
      gpsAcquiring: 'ஜி.பி.எஸ் இருப்பிடம் பெறப்படுகிறது...',
      gpsReady: 'இருப்பிடம் துல்லியமாக உறுதி செய்யப்பட்டது',
      goldenHourWarning: 'கோல்டன் ஹவர் நெறிமுறை செயலில் உள்ளது: நேரம் மிகவும் முக்கியமானது',
      dispatchedAmbulance: 'அனுப்பப்பட்ட ஆம்புலன்ஸ்',
      nearestTraumaCenter: 'அருகிலுள்ள நிலை-1 அவசர சிகிச்சை மருத்துவமனை',
      call112: 'தேசிய அவசர எண் 112',
      call108: 'ஆம்புலன்ஸ் உதவி எண் 108',
    },
    assistant: {
      title: 'சுவாஸ்தியமித்ரா AI நல வழிகாட்டி',
      welcomeMsg: 'வணக்கம்! நான் சுவாஸ்தியமித்ரா, உங்கள் தேசிய டிஜிட்டல் சுகாதார உதவியாளர். மருத்துவமனை தேடல், அரசு திட்டங்கள் அல்லது மருத்துவப் பதிவுகளில் நான் எவ்வாறு உதவ முடியும்?',
      disclaimer: 'குறிப்பு: நான் தகவல்களையும் முதலுதவி வழிகாட்டுதலையும் மட்டுமே வழங்குகிறேன். மருத்துவர்களுக்கு மாற்றாக மாட்டேன். அவசர காலங்களில் SOS-ஐப் பயன்படுத்தவும்.',
      askPlaceholder: 'தமிழ், ஆங்கிலம், இந்தி அல்லது தெலுங்கில் கேளுங்கள்...',
      suggestFindHospitals: 'அருகிலுள்ள 24x7 அவசர சிகிச்சை மருத்துவமனை',
      suggestPmjayRules: 'முதலமைச்சரின் மருத்துவக் காப்பீடு & PM-JAY தகுதி',
      suggestFirstAid: 'கடுமையான இரத்தப்போக்கிற்கான முதலுதவி',
      suggestEhrHelp: 'டிஜிட்டல் ஹெல்த் கார்டை பதிவிறக்குவது எப்படி?',
      emergencyEscalation: 'தீவிர அறிகுறிகள் கண்டறியப்பட்டன! தயவுசெய்து அவசர SOS-ஐ அழுத்தவும் அல்லது 108-ஐ அழைக்கவும்.',
    },
    portals: {
      patient: 'நோயாளி சுகாதார தளம்',
      govtHospital: 'அரசு மருத்துவமனை தளம்',
      privateHospital: 'தனியார் மருத்துவமனை தளம்',
      doctor: 'மருத்துவர் மருத்துவ தளம்',
      ambulance: 'ஆம்புலன்ஸ் அவசர மையம்',
      insurance: 'காப்பீட்டு சேவை மேசை',
      admin: 'மாநில & சுகாதார நிர்வாகி',
      superadmin: 'தேசிய தலைமை நிர்வாகி',
    },
  },
};
