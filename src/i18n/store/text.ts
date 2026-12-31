import type { Locale } from '../locales';

/**
 * 英語（米国）だけに使う検索語（100文字まで、1.9 から）。
 * 日本のストアは、日本語に加えて英語（米国）の検索語も拾うとされるため、日本語を入れる。
 * 2つの言語の語は組み合わされないとされるので、「割り勘」「旅行」なども重ねて入れる。
 * 根拠は docs/APP_STORE_RELEASE.md。
 */
export const usKeywords =
  '割り勘アプリ,割り勘,アプリ,計算,精算,立替,旅行,飲み会,幹事,会費,集金,管理,人数,端数,車,お金,生活費,宴会,キャンプ,ゴルフ,レンタカー,傾斜,同棲,折半,カップル,貸し借り';

/**
 * App Store の名前（30文字まで）・サブタイトル（30文字まで）・検索語（100文字まで）。
 * 名前は、検索される言葉を先に、WARICA を後に置く（2026-12-28 の検索で、名前が検索語で始まるアプリが上位に多かったため）。
 * 日本語の名前は、いちばん多い検索の候補「割り勘アプリ」をそのまま入れる（2026-12-29）。根拠は docs/APP_STORE_RELEASE.md。
 * 名前とサブタイトルに使った語は検索語に重ねない。他社の名前は入れない。
 * 新機能は whats-new.ts に置く。説明文・画像の見出しは content の訳から組み立てる（scripts/store-metadata.mts）。
 */
export const storeText: Record<Locale, { name: string; subtitle: string; keywords: string }> = {
  ja: {
    name: '割り勘アプリ WARICA - 立て替え・旅行の精算',
    subtitle: '飲み会の傾斜も、カップルや同棲のお金もかんたん計算',
    keywords:
      'わりかん,ワリカン,ワリカ,割勘,会計,立替,建て替え,たてかえ,幹事,集金,貸し借り,管理,旅費,費用,夫婦,ルームシェア,折半,ガソリン代,サークル,グループ,合宿,海外,共有,電卓,記録',
  },
  en: {
    name: 'Split Bills & Expenses: WARICA',
    subtitle: 'Trip & group costs, no sign-up',
    keywords:
      'splitter,tracker,friends,shared,sharing,roommate,couple,travel,vacation,dinner,settle,IOU,owes,tab',
  },
  'zh-Hans': {
    name: 'AA制分账：WARICA',
    subtitle: '旅行聚餐记账，谁该给谁一目了然',
    keywords:
      '平摊,均摊,分摊,费用,账单,朋友,室友,出游,垫付,结算,计算器,多人,情侣,聚会,开销,欠款,拆账,花费,免费',
  },
  'zh-Hant': {
    name: '分帳計算：WARICA',
    subtitle: '旅行聚餐拆帳，誰該給誰一看就懂',
    keywords:
      '代墊,均分,AA制,平分,費用,帳單,朋友,室友,旅遊,出遊,群組,結算,計算機,多人,情侶,聚會,開銷,欠款,記帳,花費',
  },
  ko: {
    name: '더치페이 정산: WARICA',
    subtitle: '여행·모임 비용 N빵 계산',
    keywords:
      '엔빵,계산기,회식,술자리,총무,친구,커플,룸메이트,가계부,경비,나누기,지출,영수증,회비,관리,동아리,분담',
  },
  es: {
    name: 'Dividir gastos: WARICA',
    subtitle: 'Cuentas de viaje y en grupo',
    keywords:
      'repartir,compartir,amigos,piso,cena,deudas,calculadora,pagos,pareja,factura,bote,vacaciones',
  },
  fr: {
    name: 'Partage de frais : WARICA',
    subtitle: 'Dépenses de groupe et voyage',
    keywords:
      'compte,amis,colocation,addition,resto,dette,calcul,remboursement,couple,vacances,partager,diviser',
  },
  de: {
    name: 'Ausgaben teilen: WARICA',
    subtitle: 'Kosten für Reise, WG & Gruppe',
    keywords:
      'Rechnung,aufteilen,abrechnen,Gruppenkasse,Freunde,Urlaub,Schulden,Kasse,Essen,Rechner,Paar,splitten',
  },
  it: {
    name: 'Dividi le spese: WARICA',
    subtitle: 'Conto di viaggio e di gruppo',
    keywords:
      'dividere,amici,coinquilini,cena,debiti,calcolatrice,vacanza,cassa,coppia,pagamenti,quota,ristorante',
  },
  'pt-BR': {
    name: 'Dividir contas: WARICA',
    subtitle: 'Despesas de viagem e do grupo',
    keywords:
      'gastos,amigos,rachar,rateio,república,jantar,dívida,calculadora,casal,racha,divisão,bar,férias',
  },
  'pt-PT': {
    name: 'Dividir despesas: WARICA',
    subtitle: 'Quem deve a quem, sem registo',
    keywords:
      'contas,gastos,grupo,viagem,amigos,partilhar,casa,jantar,dívidas,calculadora,casal,férias,pagamentos',
  },
  nl: {
    name: 'Kosten delen: WARICA',
    subtitle: 'Uitgaven van reis en groep',
    keywords:
      'rekening,splitten,vrienden,huisgenoten,eten,schuld,verdelen,vakantie,afrekenen,betalen,koppel',
  },
  sv: {
    name: 'Dela notan: WARICA',
    subtitle: 'Vem är skyldig vem?',
    keywords:
      'utgifter,kostnader,grupp,resa,vänner,kompisar,middag,skuld,räkna,sambo,semester,betala,utlägg,gratis',
  },
  da: {
    name: 'Del regningen: WARICA',
    subtitle: 'Hvem skylder hvem?',
    keywords:
      'udgifter,deling,gruppe,rejse,venner,middag,gæld,beregner,bofællesskab,ferie,betaling,udlæg,gratis',
  },
  nb: {
    name: 'Del regningen: WARICA',
    subtitle: 'Hvem skylder hvem?',
    keywords:
      'utgifter,spleis,deling,gruppe,reise,venner,middag,gjeld,kalkulator,kollektiv,ferie,betaling,utlegg',
  },
  fi: {
    name: 'Jaa kulut: WARICA',
    subtitle: 'Kuka on velkaa kenelle?',
    keywords:
      'lasku,jakaminen,ryhmä,matka,ystävät,kaverit,illallinen,velka,laskin,kämppis,loma,maksut,tasaus',
  },
  pl: {
    name: 'Podział wydatków: WARICA',
    subtitle: 'Kto komu ile oddaje',
    keywords:
      'rachunek,koszty,grupa,wyjazd,podróż,znajomi,współlokatorzy,kolacja,dług,kalkulator,rozliczenie',
  },
  cs: {
    name: 'Rozdělení útraty: WARICA',
    subtitle: 'Kdo komu kolik dluží',
    keywords:
      'výdaje,účet,skupina,výlet,cesta,přátelé,spolubydlící,večeře,dluh,kalkulačka,vyrovnání,náklady',
  },
  sk: {
    name: 'Rozdelenie útraty: WARICA',
    subtitle: 'Kto komu koľko dlhuje',
    keywords:
      'výdavky,účet,skupina,výlet,cesta,priatelia,spolubývajúci,večera,dlh,kalkulačka,vyrovnanie,náklady',
  },
  sl: {
    name: 'Delitev stroškov: WARICA',
    subtitle: 'Kdo komu koliko dolguje',
    keywords:
      'račun,izdatki,skupina,izlet,potovanje,prijatelji,sostanovalci,večerja,dolg,kalkulator,poravnava',
  },
  hr: {
    name: 'Podjela troškova: WARICA',
    subtitle: 'Tko kome koliko duguje',
    keywords:
      'račun,izdaci,grupa,izlet,putovanje,prijatelji,cimeri,večera,dug,kalkulator,obračun,odmor,podijeli',
  },
  hu: {
    name: 'Számla szétosztása: WARICA',
    subtitle: 'Ki kinek mennyivel tartozik',
    keywords:
      'költség,kiadás,csoport,utazás,barátok,lakótárs,vacsora,tartozás,kalkulátor,elszámolás,nyaralás,közös',
  },
  ro: {
    name: 'Împarte nota: WARICA',
    subtitle: 'Cine cui cât datorează',
    keywords:
      'cheltuieli,grup,excursie,călătorie,prieteni,colegi,cină,datorie,calculator,decont,vacanță,cont',
  },
  ca: {
    name: 'Divideix despeses: WARICA',
    subtitle: 'Qui deu quant a qui',
    keywords:
      'compte,repartir,compartir,grup,viatge,amics,pis,sopar,deutes,calculadora,pagaments,parella,vacances',
  },
  el: {
    name: 'Μοίρασμα εξόδων: WARICA',
    subtitle: 'Ποιος χρωστάει σε ποιον',
    keywords:
      'λογαριασμός,ομάδα,ταξίδι,φίλοι,συγκάτοικοι,δείπνο,χρέος,υπολογισμός,διακοπές,δαπάνες,ρεφενέ,πληρωμή',
  },
  tr: {
    name: 'Hesap Bölüşme: WARICA',
    subtitle: 'Kim kime ne kadar borçlu',
    keywords:
      'harcama,masraf,grup,gezi,seyahat,arkadaş,ev,yemek,alman,usulü,hesaplama,tatil,ödeme,paylaş,bölme',
  },
  ru: {
    name: 'Разделить счёт: WARICA',
    subtitle: 'Кто кому сколько должен',
    keywords:
      'расходы,траты,группа,поездка,друзья,соседи,ужин,долг,калькулятор,складчина,отпуск,делёж,чек',
  },
  uk: {
    name: 'Поділити рахунок: WARICA',
    subtitle: 'Хто кому скільки винен',
    keywords:
      'витрати,група,поїздка,друзі,сусіди,вечеря,борг,калькулятор,подорож,відпустка,чек,скинутися,оплата',
  },
  ar: {
    name: 'تقسيم الفاتورة: WARICA',
    subtitle: 'من يدين لمن وبكم',
    keywords:
      'مصاريف,نفقات,حساب,مجموعة,رحلة,سفر,أصدقاء,سكن,عشاء,ديون,حاسبة,تسوية,قطة,مشترك,دفع,مجاني',
  },
  he: {
    name: 'חלוקת חשבון: WARICA',
    subtitle: 'מי חייב למי וכמה',
    keywords:
      'הוצאות,קבוצה,טיול,חברים,שותפים,ארוחה,חוב,מחשבון,התחשבנות,חופשה,תשלום,מסעדה,זוג,עלויות,חינם',
  },
  ur: {
    name: 'بل کی تقسیم: WARICA',
    subtitle: 'کس نے کس کو کتنا دینا ہے',
    keywords: 'خرچ,اخراجات,گروپ,سفر,دوست,کھانا,ادھار,قرض,حساب,کیلکولیٹر,پارٹی,ادائیگی,مشترکہ,مفت',
  },
  hi: {
    name: 'बिल बाँटें: WARICA',
    subtitle: 'किसे किसको कितना देना है',
    keywords:
      'खर्च,हिसाब,ग्रुप,यात्रा,दोस्त,खाना,उधार,कैलकुलेटर,पार्टी,भुगतान,रूममेट,मुफ्त,split,bill,expense',
  },
  bn: {
    name: 'বিল ভাগ করুন: WARICA',
    subtitle: 'কে কাকে কত দেবে',
    keywords:
      'খরচ,হিসাব,গ্রুপ,ভ্রমণ,বন্ধু,খাবার,ধার,ক্যালকুলেটর,পার্টি,পেমেন্ট,রুমমেট,split,bill,expense',
  },
  gu: {
    name: 'બિલ વહેંચો: WARICA',
    subtitle: 'કોણે કોને કેટલા આપવાના',
    keywords:
      'ખર્ચ,હિસાબ,ગ્રુપ,પ્રવાસ,મિત્રો,જમણ,ઉધાર,કેલ્ક્યુલેટર,પાર્ટી,ચુકવણી,split,bill,expense,trip',
  },
  kn: {
    name: 'ಬಿಲ್ ಹಂಚಿಕೆ: WARICA',
    subtitle: 'ಯಾರು ಯಾರಿಗೆ ಎಷ್ಟು ಕೊಡಬೇಕು',
    keywords:
      'ಖರ್ಚು,ಲೆಕ್ಕ,ಗುಂಪು,ಪ್ರವಾಸ,ಸ್ನೇಹಿತರು,ಊಟ,ಸಾಲ,ಪಾರ್ಟಿ,ಪಾವತಿ,split,bill,expense,trip,friends',
  },
  ml: {
    name: 'ബിൽ പങ്കിടാം: WARICA',
    subtitle: 'ആര് ആർക്ക് എത്ര കൊടുക്കണം',
    keywords:
      'ചെലവ്,കണക്ക്,ഗ്രൂപ്പ്,യാത്ര,സുഹൃത്തുക്കൾ,ഭക്ഷണം,കടം,പാർട്ടി,split,bill,expense,trip,friends',
  },
  mr: {
    name: 'बिल वाटून घ्या: WARICA',
    subtitle: 'कोणी कोणाला किती द्यायचे',
    keywords:
      'खर्च,हिशोब,ग्रुप,सहल,मित्र,जेवण,उधार,कॅल्क्युलेटर,पार्टी,पेमेंट,split,bill,expense,trip',
  },
  or: {
    name: 'ବିଲ୍ ବାଣ୍ଟନ୍ତୁ: WARICA',
    subtitle: 'କିଏ କାହାକୁ କେତେ ଦେବ',
    keywords: 'ଖର୍ଚ୍ଚ,ହିସାବ,ଦଳ,ଯାତ୍ରା,ସାଙ୍ଗ,ଖାଇବା,ଧାର,ପାର୍ଟି,split,bill,expense,trip,friends,group',
  },
  pa: {
    name: 'ਬਿੱਲ ਵੰਡੋ: WARICA',
    subtitle: 'ਕਿਸ ਨੇ ਕਿਸ ਨੂੰ ਕਿੰਨਾ ਦੇਣਾ ਹੈ',
    keywords: 'ਖਰਚਾ,ਹਿਸਾਬ,ਗਰੁੱਪ,ਸੈਰ,ਦੋਸਤ,ਖਾਣਾ,ਉਧਾਰ,ਪਾਰਟੀ,ਭੁਗਤਾਨ,split,bill,expense,trip,friends',
  },
  ta: {
    name: 'பில் பிரித்தல்: WARICA',
    subtitle: 'யார் யாருக்கு எவ்வளவு',
    keywords:
      'செலவு,கணக்கு,குழு,பயணம்,நண்பர்கள்,உணவு,கடன்,விருந்து,split,bill,expense,trip,friends,group',
  },
  te: {
    name: 'బిల్లు పంపకం: WARICA',
    subtitle: 'ఎవరు ఎవరికి ఎంత ఇవ్వాలి',
    keywords:
      'ఖర్చు,లెక్క,గ్రూప్,యాత్ర,స్నేహితులు,భోజనం,అప్పు,పార్టీ,split,bill,expense,trip,friends,group',
  },
  th: {
    name: 'หารค่าใช้จ่าย: WARICA',
    subtitle: 'ใครต้องจ่ายใครเท่าไร',
    keywords:
      'หารบิล,แชร์,กลุ่ม,ทริป,เที่ยว,เพื่อน,อาหาร,หนี้,เครื่องคิดเลข,ปาร์ตี้,โอนเงิน,รูมเมท,เคลียร์เงิน',
  },
  vi: {
    name: 'Chia tiền nhóm: WARICA',
    subtitle: 'Ai nợ ai bao nhiêu',
    keywords:
      'hóa đơn,chi phí,chi tiêu,du lịch,bạn bè,ăn uống,máy tính,phòng trọ,tiệc,thanh toán,share',
  },
  id: {
    name: 'Bagi Tagihan: WARICA',
    subtitle: 'Siapa bayar siapa, tanpa akun',
    keywords:
      'patungan,split,bill,pengeluaran,grup,liburan,teman,makan,utang,kalkulator,kos,biaya,iuran,urunan',
  },
  ms: {
    name: 'Kongsi Bil: WARICA',
    subtitle: 'Siapa perlu bayar siapa',
    keywords:
      'bahagi,belanja,perbelanjaan,kumpulan,percutian,kawan,makan,kira,kalkulator,rumah,kos,bayaran,split',
  },
};
