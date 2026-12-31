import type { Locale } from '../locales';

/** App Store の「新機能」の文（1.9）。版を出すたびに書きかえる */
export const whatsNew: Record<Locale, string> = {
  ja: `画面のデザインを新しくしました。
・合計金額とイベント名を大きくして、ひと目で分かるようにしました
・黄色い面のふちが、メンバーの人数で割れます。人を足すと、山が増えます
・支払った人や割り方は、選んだものがはっきり分かります
・次へ進むボタンを、画面の下のバーにまとめました`,
  en: 'A new look. Totals are bigger, your choices stand out, and the next step is always at the bottom of the screen. The yellow edge splits into one curve for each person.',
  'zh-Hans':
    '全新界面。总金额更大，选中的内容更醒目，下一步按钮始终在屏幕底部。黄色区域的边缘会按人数分成一个个弧形。',
  'zh-Hant':
    '全新介面。總金額更大，選取的項目更醒目，下一步按鈕固定在畫面底部。黃色區塊的邊緣會依人數分成一個個弧形。',
  ko: '화면 디자인이 새로워졌습니다. 합계 금액이 더 커지고, 선택한 항목이 또렷하게 보이며, 다음 단계 버튼은 항상 화면 아래에 있습니다. 노란 면의 가장자리는 인원수만큼 나뉩니다.',
  es: 'Nuevo diseño. Los totales se ven más grandes, lo que eliges destaca y el siguiente paso está siempre en la parte inferior de la pantalla. El borde amarillo se divide en una curva por persona.',
  fr: 'Nouveau design. Les totaux sont plus grands, vos choix ressortent mieux et l’étape suivante est toujours en bas de l’écran. Le bord jaune se divise en une courbe par personne.',
  de: 'Neues Design. Summen sind größer, deine Auswahl ist klar zu erkennen und der nächste Schritt steht immer unten auf dem Bildschirm. Der gelbe Rand teilt sich in einen Bogen pro Person.',
  it: 'Nuovo design. I totali sono più grandi, le scelte risaltano e il passo successivo è sempre in fondo allo schermo. Il bordo giallo si divide in una curva per ogni persona.',
  'pt-BR':
    'Novo visual. Os totais estão maiores, suas escolhas se destacam e o próximo passo fica sempre na parte de baixo da tela. A borda amarela se divide em uma curva por pessoa.',
  'pt-PT':
    'Novo visual. Os totais estão maiores, as escolhas destacam-se e o passo seguinte está sempre na parte inferior do ecrã. A margem amarela divide-se numa curva por pessoa.',
  nl: 'Nieuw ontwerp. Totalen zijn groter, je keuzes vallen op en de volgende stap staat altijd onderaan het scherm. De gele rand splitst zich in één boog per persoon.',
  sv: 'Ny design. Summorna är större, dina val syns tydligt och nästa steg finns alltid längst ner på skärmen. Den gula kanten delas i en båge per person.',
  da: 'Nyt design. Totalerne er større, dine valg er tydelige, og næste trin er altid nederst på skærmen. Den gule kant deler sig i én bue pr. person.',
  nb: 'Nytt design. Summene er større, valgene dine er tydelige, og neste steg er alltid nederst på skjermen. Den gule kanten deles i én bue per person.',
  fi: 'Uusi ulkoasu. Summat ovat suurempia, valintasi erottuvat selvästi ja seuraava vaihe on aina näytön alareunassa. Keltainen reuna jakautuu yhteen kaareen henkilöä kohden.',
  pl: 'Nowy wygląd. Sumy są większe, wybrane opcje wyraźnie się wyróżniają, a następny krok jest zawsze na dole ekranu. Żółta krawędź dzieli się na jeden łuk na osobę.',
  cs: 'Nový vzhled. Součty jsou větší, vybrané možnosti jsou zřetelné a další krok je vždy dole na obrazovce. Žlutý okraj se dělí na jeden oblouk na osobu.',
  sk: 'Nový vzhľad. Súčty sú väčšie, vybrané možnosti sú zreteľné a ďalší krok je vždy dole na obrazovke. Žltý okraj sa delí na jeden oblúk na osobu.',
  sl: 'Nov videz. Skupni zneski so večji, izbrane možnosti so jasno vidne, naslednji korak pa je vedno na dnu zaslona. Rumeni rob se razdeli na en lok za vsako osebo.',
  hr: 'Novi izgled. Ukupni iznosi su veći, odabir se jasno ističe, a sljedeći korak uvijek je na dnu zaslona. Žuti rub dijeli se na jedan luk po osobi.',
  hu: 'Új megjelenés. Az összegek nagyobbak, a kiválasztott elemek jól láthatók, a következő lépés pedig mindig a képernyő alján van. A sárga szegély személyenként egy ívre oszlik.',
  ro: 'Aspect nou. Totalurile sunt mai mari, opțiunile alese ies în evidență, iar pasul următor este mereu în partea de jos a ecranului. Marginea galbenă se împarte într-o curbă pentru fiecare persoană.',
  ca: 'Nou disseny. Els totals es veuen més grans, el que tries destaca i el pas següent és sempre a la part inferior de la pantalla. La vora groga es divideix en una corba per persona.',
  el: 'Νέα εμφάνιση. Τα σύνολα είναι μεγαλύτερα, οι επιλογές σας ξεχωρίζουν και το επόμενο βήμα βρίσκεται πάντα στο κάτω μέρος της οθόνης. Το κίτρινο άκρο χωρίζεται σε μία καμπύλη για κάθε άτομο.',
  tr: 'Yeni görünüm. Toplamlar daha büyük, seçimleriniz daha belirgin ve sonraki adım her zaman ekranın altında. Sarı kenar, her kişi için bir kavise bölünür.',
  ru: 'Новый дизайн. Суммы стали крупнее, выбранное хорошо заметно, а следующий шаг всегда внизу экрана. Жёлтый край делится на дуги — по одной на каждого человека.',
  uk: 'Новий дизайн. Суми стали більшими, вибране добре помітно, а наступний крок завжди внизу екрана. Жовтий край ділиться на дуги — по одній на кожну людину.',
  ar: 'تصميم جديد. المجاميع أكبر، واختياراتك أوضح، والخطوة التالية دائمًا في أسفل الشاشة. وتنقسم الحافة الصفراء إلى قوس لكل شخص.',
  he: 'עיצוב חדש. הסכומים גדולים יותר, הבחירות שלכם בולטות והשלב הבא נמצא תמיד בתחתית המסך. השוליים הצהובים מתחלקים לקשת אחת לכל אדם.',
  ur: 'نیا ڈیزائن۔ کل رقم اب بڑی نظر آتی ہے، آپ کا انتخاب نمایاں ہے، اور اگلا قدم ہمیشہ اسکرین کے نیچے ہے۔ پیلا کنارہ ہر فرد کے لیے ایک خم میں تقسیم ہوتا ہے۔',
  hi: 'नया डिज़ाइन। कुल रकम अब बड़ी दिखती है, आपके चुने हुए विकल्प साफ़ दिखते हैं और अगला कदम हमेशा स्क्रीन के नीचे रहता है। पीला किनारा हर व्यक्ति के लिए एक घुमाव में बँटता है।',
  bn: 'নতুন ডিজাইন। মোট টাকা এখন বড় করে দেখা যায়, আপনার বেছে নেওয়া বিকল্প স্পষ্ট, আর পরের ধাপ সব সময় স্ক্রিনের নিচে। হলুদ প্রান্তটি প্রতিজনের জন্য একটি করে বাঁকে ভাগ হয়।',
  gu: 'નવી ડિઝાઇન. કુલ રકમ હવે મોટી દેખાય છે, તમારી પસંદગી સ્પષ્ટ દેખાય છે અને આગળનું પગલું હંમેશાં સ્ક્રીનની નીચે છે. પીળી કિનારી દરેક વ્યક્તિ માટે એક વળાંકમાં વહેંચાય છે.',
  kn: 'ಹೊಸ ವಿನ್ಯಾಸ. ಒಟ್ಟು ಮೊತ್ತ ಈಗ ದೊಡ್ಡದಾಗಿ ಕಾಣುತ್ತದೆ, ನಿಮ್ಮ ಆಯ್ಕೆ ಸ್ಪಷ್ಟವಾಗಿದೆ ಮತ್ತು ಮುಂದಿನ ಹಂತ ಯಾವಾಗಲೂ ಪರದೆಯ ಕೆಳಗಿದೆ. ಹಳದಿ ಅಂಚು ಪ್ರತಿ ವ್ಯಕ್ತಿಗೆ ಒಂದು ವಕ್ರವಾಗಿ ಭಾಗವಾಗುತ್ತದೆ.',
  ml: 'പുതിയ ഡിസൈൻ. ആകെ തുക ഇപ്പോൾ വലുതായി കാണാം, നിങ്ങൾ തിരഞ്ഞെടുത്തത് വ്യക്തമാണ്, അടുത്ത ഘട്ടം എപ്പോഴും സ്ക്രീനിന്റെ താഴെയുണ്ട്. മഞ്ഞ അരിക് ഓരോ ആൾക്കും ഒരു വളവായി വിഭജിക്കപ്പെടുന്നു.',
  mr: 'नवीन डिझाइन. एकूण रक्कम आता मोठी दिसते, तुमची निवड स्पष्ट दिसते आणि पुढची पायरी नेहमी स्क्रीनच्या तळाशी असते. पिवळी कडा प्रत्येक व्यक्तीसाठी एका वळणात विभागली जाते.',
  or: 'ନୂଆ ଡିଜାଇନ୍। ମୋଟ ଟଙ୍କା ଏବେ ବଡ଼ ଦେଖାଯାଏ, ଆପଣଙ୍କ ପସନ୍ଦ ସ୍ପଷ୍ଟ ଦେଖାଯାଏ ଏବଂ ପରବର୍ତ୍ତୀ ପଦକ୍ଷେପ ସବୁବେଳେ ସ୍କ୍ରିନ୍‌ର ତଳେ ଥାଏ। ହଳଦିଆ ଧାର ପ୍ରତ୍ୟେକ ବ୍ୟକ୍ତିଙ୍କ ପାଇଁ ଗୋଟିଏ ବକ୍ରରେ ଭାଗ ହୁଏ।',
  pa: 'ਨਵਾਂ ਡਿਜ਼ਾਈਨ। ਕੁੱਲ ਰਕਮ ਹੁਣ ਵੱਡੀ ਦਿਸਦੀ ਹੈ, ਤੁਹਾਡੀ ਚੋਣ ਸਾਫ਼ ਦਿਸਦੀ ਹੈ ਅਤੇ ਅਗਲਾ ਕਦਮ ਹਮੇਸ਼ਾ ਸਕ੍ਰੀਨ ਦੇ ਹੇਠਾਂ ਹੁੰਦਾ ਹੈ। ਪੀਲਾ ਕਿਨਾਰਾ ਹਰ ਵਿਅਕਤੀ ਲਈ ਇੱਕ ਮੋੜ ਵਿੱਚ ਵੰਡਿਆ ਜਾਂਦਾ ਹੈ।',
  ta: 'புதிய வடிவமைப்பு. மொத்தத் தொகை இப்போது பெரிதாகத் தெரியும், நீங்கள் தேர்ந்தெடுத்தது தெளிவாகத் தெரியும், அடுத்த படி எப்போதும் திரையின் கீழே இருக்கும். மஞ்சள் விளிம்பு ஒவ்வொருவருக்கும் ஒரு வளைவாகப் பிரியும்.',
  te: 'కొత్త డిజైన్. మొత్తం ఇప్పుడు పెద్దగా కనిపిస్తుంది, మీ ఎంపిక స్పష్టంగా కనిపిస్తుంది, తదుపరి దశ ఎప్పుడూ స్క్రీన్ కింద ఉంటుంది. పసుపు అంచు ఒక్కొక్కరికి ఒక వంపుగా విడిపోతుంది.',
  th: 'ดีไซน์ใหม่ ยอดรวมใหญ่ขึ้น สิ่งที่เลือกเห็นชัดขึ้น และปุ่มขั้นตอนถัดไปอยู่ด้านล่างหน้าจอเสมอ ขอบสีเหลืองจะแบ่งเป็นส่วนโค้งตามจำนวนคน',
  vi: 'Giao diện mới. Tổng số tiền lớn hơn, mục bạn chọn nổi bật hơn và bước tiếp theo luôn ở cuối màn hình. Mép màu vàng chia thành một đường cong cho mỗi người.',
  id: 'Tampilan baru. Total lebih besar, pilihan Anda terlihat jelas, dan langkah berikutnya selalu ada di bagian bawah layar. Tepi kuning terbagi menjadi satu lengkungan untuk setiap orang.',
  ms: 'Reka bentuk baharu. Jumlah lebih besar, pilihan anda lebih jelas, dan langkah seterusnya sentiasa di bahagian bawah skrin. Tepi kuning terbahagi kepada satu lengkung bagi setiap orang.',
};
