import type { Language } from "@/types";

// DRAFT CONTENT. Written by us from the topics in the client PDF, because the PDF list
// has repeats and cut-off rows and gives no explanations. The client must send the final
// statements, explanations and translations, and a medical reviewer must check them.

export type Answer = "myth" | "fact";

export interface Statement {
  id: string;
  answer: Answer;
  text: Record<Language, string>;
  why: Record<Language, string>;
}

export const STATEMENTS: Statement[] = [
  // ---------- Myths ----------
  {
    id: "no-bath",
    answer: "myth",
    text: {
      en: "You should not take a bath or wash your hair during your period.",
      hi: "मासिक धर्म के दौरान नहाना या बाल धोना नहीं चाहिए।",
      kn: "ಮುಟ್ಟಿನ ಸಮಯದಲ್ಲಿ ಸ್ನಾನ ಮಾಡಬಾರದು ಅಥವಾ ತಲೆ ತೊಳೆಯಬಾರದು.",
    },
    why: {
      en: "Bathing is safe and keeps you clean and fresh. A warm bath can even ease cramps.",
      hi: "नहाना सुरक्षित है और आपको साफ़ और ताज़ा रखता है। गुनगुने पानी से नहाने से ऐंठन भी कम हो सकती है।",
      kn: "ಸ್ನಾನ ಸುರಕ್ಷಿತ, ಅದು ನಿಮ್ಮನ್ನು ಸ್ವಚ್ಛ ಮತ್ತು ತಾಜಾ ಆಗಿರಿಸುತ್ತದೆ. ಬೆಚ್ಚಗಿನ ನೀರಿನ ಸ್ನಾನ ಹೊಟ್ಟೆ ನೋವನ್ನೂ ಕಡಿಮೆ ಮಾಡಬಹುದು.",
    },
  },
  {
    id: "no-kitchen",
    answer: "myth",
    text: {
      en: "A girl on her period should not enter the kitchen or touch pickles.",
      hi: "मासिक धर्म वाली लड़की को रसोई में नहीं जाना चाहिए या अचार नहीं छूना चाहिए।",
      kn: "ಮುಟ್ಟಾದ ಹುಡುಗಿ ಅಡುಗೆಮನೆಗೆ ಹೋಗಬಾರದು ಅಥವಾ ಉಪ್ಪಿನಕಾಯಿ ಮುಟ್ಟಬಾರದು.",
    },
    why: {
      en: "Periods do not spoil food. A girl on her period can cook and touch anything, just like any other day.",
      hi: "मासिक धर्म से खाना ख़राब नहीं होता। मासिक धर्म में लड़की बाकी दिनों की तरह खाना बना सकती है और कुछ भी छू सकती है।",
      kn: "ಮುಟ್ಟಿನಿಂದ ಆಹಾರ ಕೆಡುವುದಿಲ್ಲ. ಮುಟ್ಟಾದ ಹುಡುಗಿ ಬೇರೆ ದಿನಗಳಂತೆಯೇ ಅಡುಗೆ ಮಾಡಬಹುದು ಮತ್ತು ಏನನ್ನಾದರೂ ಮುಟ್ಟಬಹುದು.",
    },
  },
  {
    id: "dirty-blood",
    answer: "myth",
    text: {
      en: "Period blood is dirty or impure blood.",
      hi: "मासिक धर्म का खून गंदा या अशुद्ध होता है।",
      kn: "ಮುಟ್ಟಿನ ರಕ್ತ ಕೊಳಕು ಅಥವಾ ಅಶುದ್ಧ ರಕ್ತ.",
    },
    why: {
      en: "Period blood is normal blood and tissue from the lining of the uterus. It is not dirty.",
      hi: "मासिक धर्म का खून सामान्य खून और गर्भाशय की परत के ऊतक होते हैं। यह गंदा नहीं होता।",
      kn: "ಮುಟ್ಟಿನ ರಕ್ತ ಸಾಮಾನ್ಯ ರಕ್ತ ಮತ್ತು ಗರ್ಭಕೋಶದ ಒಳಪದರದ ಅಂಗಾಂಶ. ಅದು ಕೊಳಕಲ್ಲ.",
    },
  },
  {
    id: "no-sports",
    answer: "myth",
    text: {
      en: "You should not play sports or exercise during your period.",
      hi: "मासिक धर्म के दौरान खेलना या व्यायाम नहीं करना चाहिए।",
      kn: "ಮುಟ್ಟಿನ ಸಮಯದಲ್ಲಿ ಆಟ ಆಡಬಾರದು ಅಥವಾ ವ್ಯಾಯಾಮ ಮಾಡಬಾರದು.",
    },
    why: {
      en: "You can play and exercise as usual. Moving your body can even help with cramps.",
      hi: "आप हमेशा की तरह खेल और व्यायाम कर सकती हैं। शरीर को हिलाने-डुलाने से ऐंठन में भी आराम मिल सकता है।",
      kn: "ನೀವು ಎಂದಿನಂತೆ ಆಟ ಆಡಬಹುದು ಮತ್ತು ವ್ಯಾಯಾಮ ಮಾಡಬಹುದು. ದೇಹವನ್ನು ಚಲಿಸುವುದರಿಂದ ಹೊಟ್ಟೆ ನೋವು ಕಡಿಮೆಯಾಗಬಹುದು.",
    },
  },
  {
    id: "ready-for-marriage",
    answer: "myth",
    text: {
      en: "Getting your first period means your body is fully grown and ready for marriage.",
      hi: "पहला मासिक धर्म आने का मतलब है कि शरीर पूरी तरह बड़ा हो गया है और शादी के लिए तैयार है।",
      kn: "ಮೊದಲ ಮುಟ್ಟು ಬಂದರೆ ದೇಹ ಪೂರ್ತಿಯಾಗಿ ಬೆಳೆದಿದೆ ಮತ್ತು ಮದುವೆಗೆ ಸಿದ್ಧವಾಗಿದೆ ಎಂದರ್ಥ.",
    },
    why: {
      en: "The first period is only the start of puberty. The body keeps growing for many years after it.",
      hi: "पहला मासिक धर्म यौवन की सिर्फ़ शुरुआत है। इसके बाद भी शरीर कई सालों तक बढ़ता रहता है।",
      kn: "ಮೊದಲ ಮುಟ್ಟು ಪ್ರೌಢಾವಸ್ಥೆಯ ಆರಂಭ ಮಾತ್ರ. ಅದರ ನಂತರವೂ ದೇಹ ಹಲವು ವರ್ಷಗಳ ಕಾಲ ಬೆಳೆಯುತ್ತಲೇ ಇರುತ್ತದೆ.",
    },
  },
  {
    id: "only-girls-learn",
    answer: "myth",
    text: {
      en: "Only girls need to learn about periods.",
      hi: "मासिक धर्म के बारे में सिर्फ़ लड़कियों को जानना चाहिए।",
      kn: "ಮುಟ್ಟಿನ ಬಗ್ಗೆ ಹುಡುಗಿಯರು ಮಾತ್ರ ತಿಳಿಯಬೇಕು.",
    },
    why: {
      en: "Everyone should learn about periods, so they can understand and support their friends and family.",
      hi: "सभी को मासिक धर्म के बारे में जानना चाहिए, ताकि वे अपने दोस्तों और परिवार को समझ सकें और उनका साथ दे सकें।",
      kn: "ಎಲ್ಲರೂ ಮುಟ್ಟಿನ ಬಗ್ಗೆ ತಿಳಿಯಬೇಕು, ಆಗ ಅವರು ತಮ್ಮ ಸ್ನೇಹಿತರು ಮತ್ತು ಕುಟುಂಬವನ್ನು ಅರ್ಥಮಾಡಿಕೊಂಡು ಬೆಂಬಲಿಸಬಹುದು.",
    },
  },
  {
    id: "sour-food",
    answer: "myth",
    text: {
      en: "Eating curd or sour food during your period is harmful.",
      hi: "मासिक धर्म के दौरान दही या खट्टा खाना नुकसान करता है।",
      kn: "ಮುಟ್ಟಿನ ಸಮಯದಲ್ಲಿ ಮೊಸರು ಅಥವಾ ಹುಳಿ ಆಹಾರ ತಿನ್ನುವುದು ಹಾನಿಕರ.",
    },
    why: {
      en: "No food is banned during periods. Eating healthy food and drinking water helps you feel better.",
      hi: "मासिक धर्म में कोई भी खाना मना नहीं है। पौष्टिक खाना और पानी पीने से आप बेहतर महसूस करती हैं।",
      kn: "ಮುಟ್ಟಿನ ಸಮಯದಲ್ಲಿ ಯಾವ ಆಹಾರವೂ ನಿಷೇಧವಲ್ಲ. ಪೌಷ್ಟಿಕ ಆಹಾರ ತಿನ್ನುವುದು ಮತ್ತು ನೀರು ಕುಡಿಯುವುದು ನಿಮಗೆ ಹಿತ ನೀಡುತ್ತದೆ.",
    },
  },
  {
    id: "stay-apart",
    answer: "myth",
    text: {
      en: "A girl on her period should sleep and eat away from her family.",
      hi: "मासिक धर्म वाली लड़की को परिवार से अलग सोना और खाना चाहिए।",
      kn: "ಮುಟ್ಟಾದ ಹುಡುಗಿ ಕುಟುಂಬದಿಂದ ದೂರ ಮಲಗಬೇಕು ಮತ್ತು ಊಟ ಮಾಡಬೇಕು.",
    },
    why: {
      en: "Periods are not catching and do not make anyone unclean. There is no need to stay apart.",
      hi: "मासिक धर्म छूने से नहीं फैलता और किसी को अशुद्ध नहीं बनाता। अलग रहने की कोई ज़रूरत नहीं है।",
      kn: "ಮುಟ್ಟು ಮುಟ್ಟುವುದರಿಂದ ಹರಡುವುದಿಲ್ಲ ಮತ್ತು ಯಾರನ್ನೂ ಅಶುದ್ಧರನ್ನಾಗಿಸುವುದಿಲ್ಲ. ದೂರ ಇರುವ ಅಗತ್ಯವಿಲ್ಲ.",
    },
  },
  {
    id: "keep-secret",
    answer: "myth",
    text: {
      en: "Periods are shameful and should be kept a secret.",
      hi: "मासिक धर्म शर्म की बात है और इसे छिपाकर रखना चाहिए।",
      kn: "ಮುಟ್ಟು ನಾಚಿಕೆಯ ವಿಷಯ, ಅದನ್ನು ರಹಸ್ಯವಾಗಿಡಬೇಕು.",
    },
    why: {
      en: "Periods are a normal part of life. It is good to talk about them with people you trust.",
      hi: "मासिक धर्म जीवन का सामान्य हिस्सा है। जिन पर भरोसा हो, उनसे इसके बारे में बात करना अच्छा है।",
      kn: "ಮುಟ್ಟು ಜೀವನದ ಸಾಮಾನ್ಯ ಭಾಗ. ನೀವು ನಂಬುವವರೊಂದಿಗೆ ಅದರ ಬಗ್ಗೆ ಮಾತನಾಡುವುದು ಒಳ್ಳೆಯದು.",
    },
  },

  // ---------- Facts ----------
  {
    id: "normal-healthy",
    answer: "fact",
    text: {
      en: "Periods are a normal and healthy part of growing up.",
      hi: "मासिक धर्म बड़े होने का एक सामान्य और स्वस्थ हिस्सा है।",
      kn: "ಮುಟ್ಟು ಬೆಳೆಯುವುದರ ಸಾಮಾನ್ಯ ಮತ್ತು ಆರೋಗ್ಯಕರ ಭಾಗ.",
    },
    why: {
      en: "Periods show that the body is growing and working as it should.",
      hi: "मासिक धर्म दिखाता है कि शरीर बढ़ रहा है और ठीक से काम कर रहा है।",
      kn: "ದೇಹ ಬೆಳೆಯುತ್ತಿದೆ ಮತ್ತು ಸರಿಯಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತಿದೆ ಎಂದು ಮುಟ್ಟು ತೋರಿಸುತ್ತದೆ.",
    },
  },
  {
    id: "lasts-3-7",
    answer: "fact",
    text: {
      en: "A period usually lasts for about 3 to 7 days.",
      hi: "मासिक धर्म आमतौर पर लगभग 3 से 7 दिन तक रहता है।",
      kn: "ಮುಟ್ಟು ಸಾಮಾನ್ಯವಾಗಿ ಸುಮಾರು 3 ರಿಂದ 7 ದಿನಗಳವರೆಗೆ ಇರುತ್ತದೆ.",
    },
    why: {
      en: "Most periods last 3 to 7 days. It can be a little different for each person.",
      hi: "ज़्यादातर मासिक धर्म 3 से 7 दिन रहता है। हर किसी के लिए यह थोड़ा अलग हो सकता है।",
      kn: "ಹೆಚ್ಚಿನವರಿಗೆ ಮುಟ್ಟು 3 ರಿಂದ 7 ದಿನ ಇರುತ್ತದೆ. ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಇದು ಸ್ವಲ್ಪ ಬೇರೆ ಇರಬಹುದು.",
    },
  },
  {
    id: "cycle-21-35",
    answer: "fact",
    text: {
      en: "The menstrual cycle usually lasts 21 to 35 days.",
      hi: "मासिक धर्म चक्र आमतौर पर 21 से 35 दिन का होता है।",
      kn: "ಋತುಚಕ್ರ ಸಾಮಾನ್ಯವಾಗಿ 21 ರಿಂದ 35 ದಿನಗಳದ್ದಾಗಿರುತ್ತದೆ.",
    },
    why: {
      en: "The cycle is counted from the first day of one period to the first day of the next.",
      hi: "चक्र एक मासिक धर्म के पहले दिन से अगले मासिक धर्म के पहले दिन तक गिना जाता है।",
      kn: "ಒಂದು ಮುಟ್ಟಿನ ಮೊದಲ ದಿನದಿಂದ ಮುಂದಿನ ಮುಟ್ಟಿನ ಮೊದಲ ದಿನದವರೆಗೆ ಚಕ್ರವನ್ನು ಎಣಿಸಲಾಗುತ್ತದೆ.",
    },
  },
  {
    id: "change-pad",
    answer: "fact",
    text: {
      en: "You should change your pad every 4 to 6 hours.",
      hi: "पैड को हर 4 से 6 घंटे में बदलना चाहिए।",
      kn: "ಪ್ಯಾಡ್ ಅನ್ನು ಪ್ರತಿ 4 ರಿಂದ 6 ಗಂಟೆಗೊಮ್ಮೆ ಬದಲಾಯಿಸಬೇಕು.",
    },
    why: {
      en: "Changing pads often keeps you clean and stops itching and infections. Change sooner if it feels full.",
      hi: "पैड बार-बार बदलने से आप साफ़ रहती हैं और खुजली व संक्रमण से बचती हैं। भरा लगे तो जल्दी बदलें।",
      kn: "ಪ್ಯಾಡ್ ಆಗಾಗ ಬದಲಿಸುವುದರಿಂದ ನೀವು ಸ್ವಚ್ಛವಾಗಿರುತ್ತೀರಿ ಮತ್ತು ತುರಿಕೆ, ಸೋಂಕು ತಡೆಯಬಹುದು. ತುಂಬಿದಂತೆ ಅನಿಸಿದರೆ ಬೇಗ ಬದಲಿಸಿ.",
    },
  },
  {
    id: "cloth-sun",
    answer: "fact",
    text: {
      en: "Cloth pads should be washed with soap and dried in the sun.",
      hi: "कपड़े के पैड को साबुन से धोकर धूप में सुखाना चाहिए।",
      kn: "ಬಟ್ಟೆಯ ಪ್ಯಾಡ್‌ಗಳನ್ನು ಸಾಬೂನಿನಿಂದ ತೊಳೆದು ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸಬೇಕು.",
    },
    why: {
      en: "Soap cleans the cloth and sunlight helps kill germs. Store it dry in a clean place.",
      hi: "साबुन कपड़े को साफ़ करता है और धूप कीटाणुओं को मारने में मदद करती है। सूखने के बाद साफ़ जगह पर रखें।",
      kn: "ಸಾಬೂನು ಬಟ್ಟೆಯನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸುತ್ತದೆ ಮತ್ತು ಬಿಸಿಲು ಸೂಕ್ಷ್ಮಾಣುಗಳನ್ನು ಕೊಲ್ಲಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಒಣಗಿದ ನಂತರ ಸ್ವಚ್ಛ ಜಾಗದಲ್ಲಿ ಇಡಿ.",
    },
  },
  {
    id: "wrap-pad",
    answer: "fact",
    text: {
      en: "A used pad should be wrapped in paper before putting it in the dustbin.",
      hi: "इस्तेमाल किए गए पैड को कूड़ेदान में डालने से पहले कागज़ में लपेटना चाहिए।",
      kn: "ಬಳಸಿದ ಪ್ಯಾಡ್ ಅನ್ನು ಕಸದ ಬುಟ್ಟಿಗೆ ಹಾಕುವ ಮೊದಲು ಕಾಗದದಲ್ಲಿ ಸುತ್ತಬೇಕು.",
    },
    why: {
      en: "Wrapping keeps things clean for everyone. Never flush a pad down the toilet.",
      hi: "लपेटने से सबके लिए सफ़ाई बनी रहती है। पैड को कभी भी टॉयलेट में फ्लश न करें।",
      kn: "ಸುತ್ತುವುದರಿಂದ ಎಲ್ಲರಿಗೂ ಸ್ವಚ್ಛತೆ ಉಳಿಯುತ್ತದೆ. ಪ್ಯಾಡ್ ಅನ್ನು ಎಂದಿಗೂ ಶೌಚಾಲಯದಲ್ಲಿ ಫ್ಲಶ್ ಮಾಡಬೇಡಿ.",
    },
  },
  {
    id: "cramps-common",
    answer: "fact",
    text: {
      en: "Mild cramps in the tummy during a period are common.",
      hi: "मासिक धर्म के दौरान पेट में हल्की ऐंठन होना आम है।",
      kn: "ಮುಟ್ಟಿನ ಸಮಯದಲ್ಲಿ ಹೊಟ್ಟೆಯಲ್ಲಿ ಸ್ವಲ್ಪ ನೋವು ಸಾಮಾನ್ಯ.",
    },
    why: {
      en: "The uterus squeezes to let the blood out, which can cause cramps. If the pain is very bad, tell an adult or a doctor.",
      hi: "खून बाहर निकालने के लिए गर्भाशय सिकुड़ता है, इससे ऐंठन हो सकती है। दर्द बहुत ज़्यादा हो तो किसी बड़े या डॉक्टर को बताएँ।",
      kn: "ರಕ್ತ ಹೊರಹೋಗಲು ಗರ್ಭಕೋಶ ಸಂಕುಚಿಸುತ್ತದೆ, ಇದರಿಂದ ನೋವು ಬರಬಹುದು. ನೋವು ತುಂಬಾ ಇದ್ದರೆ ಹಿರಿಯರಿಗೆ ಅಥವಾ ವೈದ್ಯರಿಗೆ ತಿಳಿಸಿ.",
    },
  },
  {
    id: "puberty-everyone",
    answer: "fact",
    text: {
      en: "Puberty brings changes to the body of both boys and girls.",
      hi: "यौवन में लड़कों और लड़कियों दोनों के शरीर में बदलाव आते हैं।",
      kn: "ಪ್ರೌಢಾವಸ್ಥೆಯಲ್ಲಿ ಹುಡುಗರು ಮತ್ತು ಹುಡುಗಿಯರು ಇಬ್ಬರ ದೇಹದಲ್ಲೂ ಬದಲಾವಣೆಗಳಾಗುತ್ತವೆ.",
    },
    why: {
      en: "Everyone grows taller, gets body hair and has new feelings during puberty. It happens at different ages for different people.",
      hi: "यौवन में सब लंबे होते हैं, शरीर पर बाल आते हैं और नई भावनाएँ आती हैं। यह हर किसी के लिए अलग उम्र में होता है।",
      kn: "ಪ್ರೌಢಾವಸ್ಥೆಯಲ್ಲಿ ಎಲ್ಲರೂ ಎತ್ತರವಾಗುತ್ತಾರೆ, ದೇಹದ ಮೇಲೆ ಕೂದಲು ಬರುತ್ತದೆ ಮತ್ತು ಹೊಸ ಭಾವನೆಗಳು ಬರುತ್ತವೆ. ಇದು ಬೇರೆ ಬೇರೆಯವರಿಗೆ ಬೇರೆ ವಯಸ್ಸಿನಲ್ಲಿ ಆಗುತ್ತದೆ.",
    },
  },
  {
    id: "menopause",
    answer: "fact",
    text: {
      en: "Menopause is when periods stop for good, usually between the ages of 45 and 55.",
      hi: "रजोनिवृत्ति वह समय है जब मासिक धर्म हमेशा के लिए रुक जाता है, आमतौर पर 45 से 55 साल की उम्र में।",
      kn: "ಋತುಬಂಧ ಎಂದರೆ ಮುಟ್ಟು ಶಾಶ್ವತವಾಗಿ ನಿಲ್ಲುವ ಸಮಯ, ಸಾಮಾನ್ಯವಾಗಿ 45 ರಿಂದ 55 ವರ್ಷದ ನಡುವೆ.",
    },
    why: {
      en: "Menopause is a natural stage of life, just like the first period.",
      hi: "रजोनिवृत्ति जीवन का एक प्राकृतिक पड़ाव है, बिल्कुल पहले मासिक धर्म की तरह।",
      kn: "ಮೊದಲ ಮುಟ್ಟಿನಂತೆಯೇ ಋತುಬಂಧವೂ ಜೀವನದ ಸಹಜ ಹಂತ.",
    },
  },
  {
    id: "irregular-first-years",
    answer: "fact",
    text: {
      en: "In the first few years, periods may not come at the same time every month.",
      hi: "शुरुआती कुछ सालों में मासिक धर्म हर महीने एक ही समय पर नहीं भी आ सकता।",
      kn: "ಮೊದಲ ಕೆಲವು ವರ್ಷಗಳಲ್ಲಿ ಮುಟ್ಟು ಪ್ರತಿ ತಿಂಗಳು ಒಂದೇ ಸಮಯಕ್ಕೆ ಬರದೇ ಇರಬಹುದು.",
    },
    why: {
      en: "The body takes time to settle into a pattern. This is normal.",
      hi: "शरीर को एक तय क्रम में आने में समय लगता है। यह सामान्य है।",
      kn: "ದೇಹ ಒಂದು ಕ್ರಮಕ್ಕೆ ಬರಲು ಸಮಯ ತೆಗೆದುಕೊಳ್ಳುತ್ತದೆ. ಇದು ಸಹಜ.",
    },
  },
  {
    id: "hands-clean",
    answer: "fact",
    text: {
      en: "You should wash your hands before and after changing a pad.",
      hi: "पैड बदलने से पहले और बाद में हाथ धोने चाहिए।",
      kn: "ಪ್ಯಾಡ್ ಬದಲಿಸುವ ಮೊದಲು ಮತ್ತು ನಂತರ ಕೈ ತೊಳೆಯಬೇಕು.",
    },
    why: {
      en: "Clean hands stop germs from spreading and help prevent infections.",
      hi: "साफ़ हाथ कीटाणुओं को फैलने से रोकते हैं और संक्रमण से बचाते हैं।",
      kn: "ಸ್ವಚ್ಛ ಕೈಗಳು ಸೂಕ್ಷ್ಮಾಣುಗಳು ಹರಡುವುದನ್ನು ತಡೆಯುತ್ತವೆ ಮತ್ತು ಸೋಂಕನ್ನು ತಡೆಯುತ್ತವೆ.",
    },
  },
];
