import { Language } from '@/locales';
import { HealthcareFacility } from '@/types';

export interface AssistantMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  isEmergencyAlert?: boolean;
  actionButtons?: {
    label: string;
    action: 'EMERGENCY_SOS' | 'FIND_HOSPITALS' | 'CHECK_SCHEMES' | 'VIEW_DIGITAL_CARD' | 'CALL_108';
    params?: any;
  }[];
}

const EMERGENCY_KEYWORDS = [
  'chest pain', 'heart attack', 'cardiac', 'stroke', 'unconscious', 'severe bleeding',
  'breathless', 'cannot breathe', 'severe head injury', 'accident', 'blood loss',
  'सीने में दर्द', 'दौरा', 'बेहोश', 'खून बह रहा है', 'दुर्घटना',
  'గుండె నొప్పి', 'స్పృహ తప్పింది', 'రక్తం కారుతోంది', 'ఊపిరి ఆడట్లేదు', 'ప్రమాదం',
  'நெஞ்சு வலி', 'மயக்கம்', 'இரத்தப்போக்கு', 'மூச்சுத்திணறல்', 'விபத்து'
];

export function generateAssistantResponse(
  query: string,
  lang: Language = 'en',
  facilities: HealthcareFacility[] = []
): AssistantMessage {
  const lower = query.toLowerCase();
  const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // 1. Emergency Escalation Check
  const isEmergency = EMERGENCY_KEYWORDS.some((kw) => lower.includes(kw.toLowerCase()));
  if (isEmergency) {
    let alertText = '';
    if (lang === 'hi') {
      alertText = '⚠️ **तत्काल आपातकालीन चेतावनी**: आपके द्वारा बताए गए लक्षण गंभीर आपातकाल का संकेत हो सकते हैं। कृपया समय बर्बाद न करें और तुरंत **आपातकालीन SOS** सक्रिय करें या **108 / 112** पर कॉल करें।';
    } else if (lang === 'te') {
      alertText = '⚠️ **తక్షణ అత్యవసర హెచ్చరిక**: మీరు తెలిపిన లక్షణాలు తీవ్రమైన అత్యవసర పరిస్థితిని సూచిస్తున్నాయి. దయచేసి సమయం వృధా చేయకుండా వెంటనే **ఎమర్జెన్సీ SOS** ప్రారంభించండి లేదా **108 / 112** కి కాల్ చేయండి.';
    } else if (lang === 'ta') {
      alertText = '⚠️ **உடனடி அவசர எச்சரிக்கை**: நீங்கள் குறிப்பிட்ட அறிகுறிகள் தீவிர அவசரநிலையைக் குறிக்கலாம். தாமதிக்காமல் உடனடியாக **அவசர SOS** ஐ அழுத்தவும் அல்லது **108 / 112** ஐ அழைக்கவும்.';
    } else {
      alertText = '⚠️ **URGENT EMERGENCY ALERT**: The symptoms you mentioned may indicate a time-critical medical emergency. Please do not delay. Trigger **Emergency SOS** immediately or call **108 / 112** for an ambulance.';
    }

    return {
      id: `msg-${Date.now()}`,
      sender: 'assistant',
      content: alertText,
      timestamp,
      isEmergencyAlert: true,
      actionButtons: [
        { label: '🚨 Trigger Emergency SOS (108)', action: 'EMERGENCY_SOS' },
        { label: '🏥 Find Nearest Trauma ICU Hospital', action: 'FIND_HOSPITALS' },
        { label: '📞 Call 108 Direct', action: 'CALL_108' },
      ],
    };
  }

  // 2. PM-JAY / Government Scheme Inquiries
  if (lower.includes('pmjay') || lower.includes('ayushman') || lower.includes('scheme') || lower.includes('aarogyasri') || lower.includes('cmchis') || lower.includes('योजना') || lower.includes('పథకం') || lower.includes('திட்டம்')) {
    let schemeText = '';
    if (lang === 'hi') {
      schemeText = '🏥 **आयुष्मान भारत (AB-PMJAY) एवं राज्य स्वास्थ्य योजनाएं**:\n\n- **कवरेज**: ₹5,00,000 प्रति परिवार प्रति वर्ष (द्वितीयक एवं तृतीयक कैशलेस उपचार)। 70 वर्ष से अधिक आयु के सभी वरिष्ठ नागरिक भी शामिल हैं।\n- **आवश्यक दस्तावेज**: आधार कार्ड, राशन कार्ड, और सक्रिय पहचान पत्र।\n- **कैशलेस अस्पताल**: सभी आधिकारिक रूप से पैनलबद्ध सरकारी और निजी अस्पताल।\n\nआप हमारे पोर्टल पर अपनी पात्रता जांच सकते हैं और पास के पैनलबद्ध अस्पताल खोज सकते हैं।';
    } else if (lang === 'te') {
      schemeText = '🏥 **ఆయుష్మాన్ భారత్ (PM-JAY) & ఆరోగ్యశ్రీ పథకాలు**:\n\n- **కవరేజ్**: సంవత్సరానికి కుటుంబానికి ₹5,00,000 నుండి ₹10,00,000 వరకు నగదు రహిత చికిత్స (ఆంధ్రప్రదేశ్ & తెలంగాణలో తెల్ల రేషన్ కార్డుదారులకు).\n- **అవసరమైన పత్రాలు**: ఆహార భద్రతా కార్డ్ (రేషన్ కార్డ్), ఆధార్ కార్డు.\n- **హాస్పిటల్స్**: ఎంపానెల్ చేయబడిన అన్ని ప్రభుత్వ మరియు ప్రైవేట్ సూపర్ స్పెషాలిటీ ఆసుపత్రులు.\n\nమీరు మీ అర్హతలను మరియు ఎంపానెల్డ్ ఆసుపత్రుల వివరాలను సులభంగా తనిఖీ చేయవచ్చు.';
    } else if (lang === 'ta') {
      schemeText = '🏥 **முதலமைச்சரின் விரிவான மருத்துவக் காப்பீட்டுத் திட்டம் (CMCHIS) & PM-JAY**:\n\n- **காப்பீடு தொகை**: குடும்பத்திற்கு ஆண்டுக்கு ₹5,00,000 வரை பணமில்லா சிகிச்சை.\n- **தேவையான ஆவணங்கள்**: முதலமைச்சர் காப்பீட்டு அட்டை, ஸ்மார்ட் ரேஷன் கார்டு, ஆதார் அட்டை.\n- **இணைக்கப்பட்ட மருத்துவமனைகள்**: தமிழகத்தின் முன்னணி அரசு மற்றும் தனியார் மருத்துவமனைகள்.\n\nநீங்கள் திட்டப் பக்கத்தில் முழு விவரங்களையும் சரிபார்க்கலாம்.';
    } else {
      schemeText = '🏥 **Ayushman Bharat (AB-PMJAY) & State Government Health Schemes**:\n\n- **Coverage**: ₹5,00,000 per family per year for secondary and tertiary cashless hospitalization across 27,000+ empaneled hospitals. Senior citizens aged 70+ receive expanded universal coverage.\n- **State Schemes**: Dr. YSR / Telangana Aarogyasri (up to ₹10 Lakhs with White Ration Card), CMCHIS (Tamil Nadu), Arogya Karnataka.\n- **Documents Needed**: Aadhaar Card, NFSA / State Ration Card, PMJAY Family Verification Letter.';
    }

    return {
      id: `msg-${Date.now()}`,
      sender: 'assistant',
      content: schemeText,
      timestamp,
      actionButtons: [
        { label: '📑 Check Health Schemes & Eligibility', action: 'CHECK_SCHEMES' },
        { label: '🏥 View Empanelled Hospitals', action: 'FIND_HOSPITALS' },
      ],
    };
  }

  // 3. Hospital Discovery / ICU / Bed Search
  if (lower.includes('hospital') || lower.includes('bed') || lower.includes('icu') || lower.includes('oxygen') || lower.includes('doctor') || lower.includes('अस्पताल') || lower.includes('ఆసుపత్రి') || lower.includes('மருத்துவமனை')) {
    const verifiedCount = facilities.length || 8;
    let hospText = '';
    if (lang === 'hi') {
      hospText = `📍 **सत्यापित अस्पताल खोज**: स्वास्थ्यसेतु पर **${verifiedCount}+ आधिकारिक ABDM HFR-सत्यापित अस्पताल** उपलब्ध हैं।\n\nआप आईसीयू बेड, 24x7 इमरजेंसी, ऑक्सीजन सपोर्ट, ब्लड बैंक और आयुष्मान भारत योजना के आधार पर लाइव फिल्टर कर सकते हैं।`;
    } else if (lang === 'te') {
      hospText = `📍 **ధృవీకరించబడిన ఆసుపత్రులు**: స్వాస్థ్యసేతు వద్ద **${verifiedCount}+ అధికారిక ABDM HFR-ధృవీకరించబడిన ఆసుపత్రులు** అందుబాటులో ఉన్నాయి.\n\nమీరు 24x7 ఎమర్జెన్సీ, ICU పడకలు, ఆక్సిజన్ మరియు ఆరోగ్యశ్రీ నెట్‌వర్క్ ఆధారంగా ఆసుపత్రులను కనుగొనవచ్చు.`;
    } else if (lang === 'ta') {
      hospText = `📍 **சரிபார்க்கப்பட்ட மருத்துவமனைகள்**: **${verifiedCount}+ ABDM HFR-சரிபார்க்கப்பட்ட மருத்துவமனைகள்** சுவாஸ்தியசேதுவில் பட்டியலிடப்பட்டுள்ளன.\n\n24x7 அவசர சிகிச்சை, ஐசியூ படுக்கைகள் மற்றும் பணமில்லா சிகிச்சை அடிப்படையில் தேடலாம்.`;
    } else {
      hospText = `📍 **Verified Hospital Discovery**: SwasthyaSetu tracks **${verifiedCount}+ official ABDM HFR-verified healthcare facilities** with real-time bed tracking, 24x7 emergency wards, ICU capacity, and turn-by-turn GPS navigation.`;
    }

    return {
      id: `msg-${Date.now()}`,
      sender: 'assistant',
      content: hospText,
      timestamp,
      actionButtons: [
        { label: '🗺️ Open Hospital Discovery Map', action: 'FIND_HOSPITALS' },
      ],
    };
  }

  // 4. Digital Health Card / Patient ID & EHR
  if (lower.includes('card') || lower.includes('id') || lower.includes('health record') || lower.includes('prescription') || lower.includes('कार्ड') || lower.includes('కార్డు') || lower.includes('அட்டை')) {
    let cardText = '';
    if (lang === 'hi') {
      cardText = '💳 **स्वास्थयसेतु डिजिटल हेल्थ कार्ड एवं रोगी आईडी**:\n\n- आपकी सुरक्षित रोगी आईडी प्रारूप: `अस्पतालकोड-टोकन-अनुक्रम-पिनकोड` (उदा. `AIIMS-AX7Q-000184-110029`)।\n- इसमें आपका ब्लड ग्रुप, आपातकालीन संपर्क और क्यूआर कोड शामिल होता है।\n- आप अपने मरीज पोर्टल से कार्ड डाउनलोड कर सकते हैं।';
    } else if (lang === 'te') {
      cardText = '💳 **స్వాస్థ్యసేతు డిజిటల్ హెల్త్ కార్డ్ & రోగి ఐడి**:\n\n- మీ సురక్షిత ఐడి ఫార్మాట్: `HOSPITALCODE-UNIQUELETTERS-SEQUENCE-PINCODE` (ఉదా. `NIMS-HYD9-002341-500082`).\n- ఇందులో మీ బ్లడ్ గ్రూప్, ఎమర్జెన్సీ నంబర్ మరియు QR కోడ్ సురక్షితంగా ఉంటాయి.\n- మీ పేషెంట్ పోర్టల్ నుండి హెల్త్ కార్డును డౌన్‌లోడ్ చేసుకోండి.';
    } else if (lang === 'ta') {
      cardText = '💳 **டிஜிட்டல் சுகாதார அட்டை & நோயாளி ஐடி**:\n\n- தனித்துவமான நோயாளி ஐடி: `HOSPITALCODE-UNIQUELETTERS-SEQUENCE-PINCODE`.\n- உங்கள் அவசர தொடர்பு, இரத்த வகை மற்றும் க்யூஆர் குறியீடு இதில் அடங்கும்.';
    } else {
      cardText = '💳 **SwasthyaSetu Secure Digital Health Card & Patient Identifier**:\n\n- **Unique Format**: `HOSPITALCODE-UNIQUELETTERS-SEQUENCE-PINCODE` (e.g. `AIIMS-AX7Q-000184-110029`).\n- Contains zero raw Aadhaar or unencrypted PII, embedded with emergency contacts, blood group, and cryptographic QR code.\n- Access your longitudinal prescriptions, vitals, and lab reports directly in your Patient Portal.';
    }

    return {
      id: `msg-${Date.now()}`,
      sender: 'assistant',
      content: cardText,
      timestamp,
      actionButtons: [
        { label: '🪪 View My Digital Health Card', action: 'VIEW_DIGITAL_CARD' },
      ],
    };
  }

  // 5. General Fallback with Medical Ethics Disclaimer
  let generalText = '';
  if (lang === 'hi') {
    generalText = 'नमस्ते! मैं स्वास्थयमित्र हूँ। मैं आपको अस्पताल खोजने, सरकारी स्वास्थ्य योजनाओं की जानकारी देने, प्राथमिक उपचार और स्वास्थ्य रिकॉर्ड नेविगेशन में मदद कर सकता हूँ। कृपया अपना प्रश्न पूछें या त्वरित विकल्पों में से चुनें।\n\n*सूचना: यह एक एआई स्वास्थ्य मार्गदर्शक है, चिकित्सीय पर्चा नहीं।*';
  } else if (lang === 'te') {
    generalText = 'నమస్కారం! నేను స్వాస్థ్యమిత్రను. ఆసుపత్రుల గుర్తింపు, ఆరోగ్యశ్రీ/PM-JAY పథకాలు, ప్రథమ చికిత్స సమాచారం మరియు మీ ఆరోగ్య రికార్డులను పరిశీలించడంలో నేను మీకు సహాయపడగలను.\n\n*గమనిక: ఇది AI ఆరోగ్య సమాచార సహాయకుడు మాత్రమే, వైద్యుని నిర్ధారణ కాదు.*';
  } else if (lang === 'ta') {
    generalText = 'வணக்கம்! நான் சுவாஸ்தியமித்ரா. மருத்துவமனை தேடல், அரசு திட்டங்கள், முதலுதவி வழிகாட்டுதல் மற்றும் சுகாதார பதிவுகளை நிர்வகிக்க நான் உங்களுக்கு உதவ முடியும்.\n\n*குறிப்பு: இது AI நல வழிகாட்டுதல் மட்டுமே, மருத்துவ ஆலோசனையல்ல.*';
  } else {
    generalText = 'Namaste! I am SwasthyaMitra, your national AI healthcare guide. I can help you locate verified HFR hospitals, understand AB-PMJAY and state health schemes, check emergency protocols, or navigate your digital health records.\n\n*Medical Ethics Note: SwasthyaMitra provides health navigation & education. It does not issue clinical prescriptions or replace registered medical practitioners.*';
  }

  return {
    id: `msg-${Date.now()}`,
    sender: 'assistant',
    content: generalText,
    timestamp,
    actionButtons: [
      { label: '🏥 Find Nearby Hospitals', action: 'FIND_HOSPITALS' },
      { label: '📑 Explore Health Schemes', action: 'CHECK_SCHEMES' },
      { label: '🪪 Digital Health Card', action: 'VIEW_DIGITAL_CARD' },
    ],
  };
}
