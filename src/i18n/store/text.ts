import type { Locale } from '../locales';

/**
 * App Store の名前（30文字まで）・サブタイトル（30文字まで）・検索語（100文字まで）。
 * 名前とサブタイトルに使った語は検索語に重ねない。他社の名前は入れない。
 * 説明文・新機能・画像の見出しは content の訳から組み立てる（scripts/store-metadata.mts）。
 */
export const storeText: Record<Locale, { name: string; subtitle: string; keywords: string }> = {
  ja: {
    name: '割り勘 WARICA - 立て替え・旅行の精算',
    subtitle: '飲み会・カップルの会計を登録なしでかんたん計算',
    keywords:
      'わりかん,ワリカン,割勘,建て替え,たてかえ,傾斜,幹事,旅費,送金,ルームシェア,同棲,夫婦,友達,合宿,サークル,BBQ,女子会,支払い,メモ,ランチ,ドライブ',
  },
  en: {
    name: 'WARICA: Split Bills',
    subtitle: 'Who owes whom, no sign-up',
    keywords:
      'splitter,group,trip,expense,tracker,friends,share,roommates,travel,dinner,settle,IOU,debt,tab,cost',
  },
  'zh-Hans': {
    name: 'WARICA：AA制分账',
    subtitle: '旅行聚餐记账，谁该给谁一目了然',
    keywords:
      '平摊,均摊,分摊,费用,账单,朋友,室友,出游,垫付,结算,计算器,多人,情侣,聚会,开销,欠款,拆账,花费,免费',
  },
  'zh-Hant': {
    name: 'WARICA：分帳計算',
    subtitle: '旅行聚餐代墊，誰該給誰一看就懂',
    keywords:
      '拆帳,均分,AA制,平分,費用,帳單,朋友,室友,出遊,結算,計算機,多人,情侶,聚會,開銷,欠款,記帳,花費,免費',
  },
  ko: {
    name: 'WARICA: 더치페이 정산',
    subtitle: '여행·모임 비용, 누가 누구에게 얼마',
    keywords:
      'N빵,엔빵,계산기,회식,총무,친구,커플,룸메이트,가계부,경비,나누기,지출,영수증,회비,송금,동아리,분담',
  },
  es: {
    name: 'WARICA: Dividir gastos',
    subtitle: 'Quién debe a quién, sin cuenta',
    keywords:
      'repartir,compartir,grupo,viaje,amigos,piso,cena,deudas,calculadora,pagos,pareja,factura,bote',
  },
  fr: {
    name: 'WARICA : Partage de frais',
    subtitle: 'Qui doit combien à qui',
    keywords:
      'dépenses,compte,groupe,voyage,amis,colocation,addition,resto,dette,calcul,remboursement,couple',
  },
  de: {
    name: 'WARICA: Rechnung teilen',
    subtitle: 'Wer schuldet wem? Ohne Konto',
    keywords:
      'Ausgaben,Kosten,Gruppe,Reise,Freunde,WG,Urlaub,Schulden,abrechnen,Kasse,Essen,Rechner,aufteilen,Paar',
  },
  it: {
    name: 'WARICA: Dividi le spese',
    subtitle: 'Chi deve quanto a chi',
    keywords:
      'conto,gruppo,viaggio,amici,coinquilini,cena,debiti,calcolatrice,vacanza,cassa,coppia,pagamenti,quota',
  },
  'pt-BR': {
    name: 'WARICA: Dividir contas',
    subtitle: 'Quem deve a quem, sem cadastro',
    keywords:
      'despesas,gastos,grupo,viagem,amigos,rachar,rateio,república,jantar,dívida,calculadora,casal,racha',
  },
  'pt-PT': {
    name: 'WARICA: Dividir despesas',
    subtitle: 'Quem deve a quem, sem registo',
    keywords:
      'contas,gastos,grupo,viagem,amigos,partilhar,casa,jantar,dívidas,calculadora,casal,férias,pagamentos',
  },
  nl: {
    name: 'WARICA: Kosten delen',
    subtitle: 'Wie betaalt wie? Geen account',
    keywords:
      'rekening,splitten,groep,reis,vrienden,huisgenoten,uitgaven,eten,schuld,verdelen,vakantie,afrekenen',
  },
  sv: {
    name: 'WARICA: Dela notan',
    subtitle: 'Vem är skyldig vem?',
    keywords:
      'utgifter,kostnader,grupp,resa,vänner,kompisar,middag,skuld,räkna,sambo,semester,betala,utlägg,gratis',
  },
  da: {
    name: 'WARICA: Del regningen',
    subtitle: 'Hvem skylder hvem?',
    keywords:
      'udgifter,deling,gruppe,rejse,venner,middag,gæld,beregner,bofællesskab,ferie,betaling,udlæg,gratis',
  },
  nb: {
    name: 'WARICA: Del regningen',
    subtitle: 'Hvem skylder hvem?',
    keywords:
      'utgifter,spleis,deling,gruppe,reise,venner,middag,gjeld,kalkulator,kollektiv,ferie,betaling,utlegg',
  },
  fi: {
    name: 'WARICA: Jaa kulut',
    subtitle: 'Kuka on velkaa kenelle?',
    keywords:
      'lasku,jakaminen,ryhmä,matka,ystävät,kaverit,illallinen,velka,laskin,kämppis,loma,maksut,tasaus',
  },
  pl: {
    name: 'WARICA: Podział wydatków',
    subtitle: 'Kto komu ile oddaje',
    keywords:
      'rachunek,koszty,grupa,wyjazd,podróż,znajomi,współlokatorzy,kolacja,dług,kalkulator,rozliczenie',
  },
  cs: {
    name: 'WARICA: Rozdělení útraty',
    subtitle: 'Kdo komu kolik dluží',
    keywords:
      'výdaje,účet,skupina,výlet,cesta,přátelé,spolubydlící,večeře,dluh,kalkulačka,vyrovnání,náklady',
  },
  sk: {
    name: 'WARICA: Rozdelenie útraty',
    subtitle: 'Kto komu koľko dlhuje',
    keywords:
      'výdavky,účet,skupina,výlet,cesta,priatelia,spolubývajúci,večera,dlh,kalkulačka,vyrovnanie,náklady',
  },
  sl: {
    name: 'WARICA: Delitev stroškov',
    subtitle: 'Kdo komu koliko dolguje',
    keywords:
      'račun,izdatki,skupina,izlet,potovanje,prijatelji,sostanovalci,večerja,dolg,kalkulator,poravnava',
  },
  hr: {
    name: 'WARICA: Podjela troškova',
    subtitle: 'Tko kome koliko duguje',
    keywords:
      'račun,izdaci,grupa,izlet,putovanje,prijatelji,cimeri,večera,dug,kalkulator,obračun,odmor,podijeli',
  },
  hu: {
    name: 'WARICA: Számla szétosztása',
    subtitle: 'Ki kinek mennyivel tartozik',
    keywords:
      'költség,kiadás,csoport,utazás,barátok,lakótárs,vacsora,tartozás,kalkulátor,elszámolás,nyaralás,közös',
  },
  ro: {
    name: 'WARICA: Împarte nota',
    subtitle: 'Cine cui cât datorează',
    keywords:
      'cheltuieli,grup,excursie,călătorie,prieteni,colegi,cină,datorie,calculator,decont,vacanță,cont',
  },
  ca: {
    name: 'WARICA: Divideix despeses',
    subtitle: 'Qui deu quant a qui',
    keywords:
      'compte,repartir,compartir,grup,viatge,amics,pis,sopar,deutes,calculadora,pagaments,parella,vacances',
  },
  el: {
    name: 'WARICA: Μοίρασμα εξόδων',
    subtitle: 'Ποιος χρωστάει σε ποιον',
    keywords:
      'λογαριασμός,ομάδα,ταξίδι,φίλοι,συγκάτοικοι,δείπνο,χρέος,υπολογισμός,διακοπές,δαπάνες,ρεφενέ,πληρωμή',
  },
  tr: {
    name: 'WARICA: Hesap Bölüşme',
    subtitle: 'Kim kime ne kadar borçlu',
    keywords:
      'harcama,masraf,grup,gezi,seyahat,arkadaş,ev,yemek,alman,usulü,hesaplama,tatil,ödeme,paylaş,bölme',
  },
  ru: {
    name: 'WARICA: Разделить счёт',
    subtitle: 'Кто кому сколько должен',
    keywords:
      'расходы,траты,группа,поездка,друзья,соседи,ужин,долг,калькулятор,складчина,отпуск,делёж,чек',
  },
  uk: {
    name: 'WARICA: Поділити рахунок',
    subtitle: 'Хто кому скільки винен',
    keywords:
      'витрати,група,поїздка,друзі,сусіди,вечеря,борг,калькулятор,подорож,відпустка,чек,скинутися,оплата',
  },
  ar: {
    name: 'WARICA: تقسيم الفاتورة',
    subtitle: 'من يدين لمن وبكم',
    keywords:
      'مصاريف,نفقات,حساب,مجموعة,رحلة,سفر,أصدقاء,سكن,عشاء,ديون,حاسبة,تسوية,قطة,مشترك,دفع,مجاني',
  },
  he: {
    name: 'WARICA: חלוקת חשבון',
    subtitle: 'מי חייב למי וכמה',
    keywords:
      'הוצאות,קבוצה,טיול,חברים,שותפים,ארוחה,חוב,מחשבון,התחשבנות,חופשה,תשלום,מסעדה,זוג,עלויות,חינם',
  },
  ur: {
    name: 'WARICA: بل کی تقسیم',
    subtitle: 'کس نے کس کو کتنا دینا ہے',
    keywords: 'خرچ,اخراجات,گروپ,سفر,دوست,کھانا,ادھار,قرض,حساب,کیلکولیٹر,پارٹی,ادائیگی,مشترکہ,مفت',
  },
  hi: {
    name: 'WARICA: बिल बाँटें',
    subtitle: 'किसे किसको कितना देना है',
    keywords:
      'खर्च,हिसाब,ग्रुप,यात्रा,दोस्त,खाना,उधार,कैलकुलेटर,पार्टी,भुगतान,रूममेट,मुफ्त,split,bill,expense',
  },
  bn: {
    name: 'WARICA: বিল ভাগ করুন',
    subtitle: 'কে কাকে কত দেবে',
    keywords:
      'খরচ,হিসাব,গ্রুপ,ভ্রমণ,বন্ধু,খাবার,ধার,ক্যালকুলেটর,পার্টি,পেমেন্ট,রুমমেট,split,bill,expense',
  },
  gu: {
    name: 'WARICA: બિલ વહેંચો',
    subtitle: 'કોણે કોને કેટલા આપવાના',
    keywords:
      'ખર્ચ,હિસાબ,ગ્રુપ,પ્રવાસ,મિત્રો,જમણ,ઉધાર,કેલ્ક્યુલેટર,પાર્ટી,ચુકવણી,split,bill,expense,trip',
  },
  kn: {
    name: 'WARICA: ಬಿಲ್ ಹಂಚಿಕೆ',
    subtitle: 'ಯಾರು ಯಾರಿಗೆ ಎಷ್ಟು ಕೊಡಬೇಕು',
    keywords:
      'ಖರ್ಚು,ಲೆಕ್ಕ,ಗುಂಪು,ಪ್ರವಾಸ,ಸ್ನೇಹಿತರು,ಊಟ,ಸಾಲ,ಪಾರ್ಟಿ,ಪಾವತಿ,split,bill,expense,trip,friends',
  },
  ml: {
    name: 'WARICA: ബിൽ പങ്കിടാം',
    subtitle: 'ആര് ആർക്ക് എത്ര കൊടുക്കണം',
    keywords:
      'ചെലവ്,കണക്ക്,ഗ്രൂപ്പ്,യാത്ര,സുഹൃത്തുക്കൾ,ഭക്ഷണം,കടം,പാർട്ടി,split,bill,expense,trip,friends',
  },
  mr: {
    name: 'WARICA: बिल वाटून घ्या',
    subtitle: 'कोणी कोणाला किती द्यायचे',
    keywords:
      'खर्च,हिशोब,ग्रुप,सहल,मित्र,जेवण,उधार,कॅल्क्युलेटर,पार्टी,पेमेंट,split,bill,expense,trip',
  },
  or: {
    name: 'WARICA: ବିଲ୍ ବାଣ୍ଟନ୍ତୁ',
    subtitle: 'କିଏ କାହାକୁ କେତେ ଦେବ',
    keywords: 'ଖର୍ଚ୍ଚ,ହିସାବ,ଦଳ,ଯାତ୍ରା,ସାଙ୍ଗ,ଖାଇବା,ଧାର,ପାର୍ଟି,split,bill,expense,trip,friends,group',
  },
  pa: {
    name: 'WARICA: ਬਿੱਲ ਵੰਡੋ',
    subtitle: 'ਕਿਸ ਨੇ ਕਿਸ ਨੂੰ ਕਿੰਨਾ ਦੇਣਾ ਹੈ',
    keywords: 'ਖਰਚਾ,ਹਿਸਾਬ,ਗਰੁੱਪ,ਸੈਰ,ਦੋਸਤ,ਖਾਣਾ,ਉਧਾਰ,ਪਾਰਟੀ,ਭੁਗਤਾਨ,split,bill,expense,trip,friends',
  },
  ta: {
    name: 'WARICA: பில் பிரித்தல்',
    subtitle: 'யார் யாருக்கு எவ்வளவு',
    keywords:
      'செலவு,கணக்கு,குழு,பயணம்,நண்பர்கள்,உணவு,கடன்,விருந்து,split,bill,expense,trip,friends,group',
  },
  te: {
    name: 'WARICA: బిల్లు పంపకం',
    subtitle: 'ఎవరు ఎవరికి ఎంత ఇవ్వాలి',
    keywords:
      'ఖర్చు,లెక్క,గ్రూప్,యాత్ర,స్నేహితులు,భోజనం,అప్పు,పార్టీ,split,bill,expense,trip,friends,group',
  },
  th: {
    name: 'WARICA: หารค่าใช้จ่าย',
    subtitle: 'ใครต้องจ่ายใครเท่าไร',
    keywords:
      'หารบิล,แชร์,กลุ่ม,ทริป,เที่ยว,เพื่อน,อาหาร,หนี้,เครื่องคิดเลข,ปาร์ตี้,โอนเงิน,รูมเมท,เคลียร์เงิน',
  },
  vi: {
    name: 'WARICA: Chia tiền nhóm',
    subtitle: 'Ai nợ ai bao nhiêu',
    keywords:
      'hóa đơn,chi phí,chi tiêu,du lịch,bạn bè,ăn uống,máy tính,phòng trọ,tiệc,thanh toán,share',
  },
  id: {
    name: 'WARICA: Bagi Tagihan',
    subtitle: 'Siapa bayar siapa, tanpa akun',
    keywords:
      'patungan,split,bill,pengeluaran,grup,liburan,teman,makan,utang,kalkulator,kos,biaya,iuran,urunan',
  },
  ms: {
    name: 'WARICA: Kongsi Bil',
    subtitle: 'Siapa perlu bayar siapa',
    keywords:
      'bahagi,belanja,perbelanjaan,kumpulan,percutian,kawan,makan,kira,kalkulator,rumah,kos,bayaran,split',
  },
};
