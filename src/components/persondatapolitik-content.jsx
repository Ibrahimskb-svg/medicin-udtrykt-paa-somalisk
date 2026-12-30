"use client";
import { useLanguageRouting } from "../hooks/use-language-routing";
import { formatRevisedDate } from "../lib/format-revised-date";
import { PRIVACY_REVISED_ISO } from "../data/legal-revised.generated";
import { LegalLangNav } from "./legal-lang-nav";
import { Section, SECTION_COLORS } from "./legal-section";

const REVISED_PREFIX = { da: "Sidst revideret", en: "Last revised", so: "La cusbooneysiiyay", ar: "آخر مراجعة" };

const TITLE = { da: "Persondatapolitik", en: "Privacy Policy", so: "Siyaasadda Xogta Shakhsiga", ar: "سياسة الخصوصية" };

// #0D9488 giver kun 3.38:1 mod sidens baggrund som almindelig 14px tekst (WCAG AA kræver 4.5:1) — mørknet til #0a766d, samme justering som legal-section.jsx.
const MAIL = <a href="mailto:Ibrahim_skb@live.dk" style={{ color: "#0a766d", fontWeight: 600 }}>Ibrahim_skb@live.dk</a>;
const DT_DA = <a href="https://www.datatilsynet.dk" target="_blank" rel="noopener noreferrer" style={{ color: "#0a766d", fontWeight: 600 }}>datatilsynet.dk</a>;

const CONTENT = {
  da: {
    tableHeaders: ["Kilde", "Data", "Formål", "Opbevaring"],
    rows: [
      ["Kontaktformular", "Navn, by, evt. e-mail og telefon", "For at kunne besvare din henvendelse, ros, ris eller forslag.", "Sendes gennem min mailtjeneste på Ibrahimdh.dk eller fra din egen e-mail-app til Ibrahim_skb@live.dk. Skriver du din e-mail, får du en kvittering. Beskeden gemmes ikke i en database på siden."],
      ["Google Analytics (GA4)", "Anonymiseret besøgsstatistik (IP anonymiseres)", "Forstå hvordan siden bruges, så den kan forbedres.", "Op til 2 år. Se detaljer i min Cookiepolitik."],
      ["Crisp Chat", "Chatbeskeder, hvis du skriver til mig", "Besvare spørgsmål via live chat.", "Op til 1 år. Se detaljer i min Cookiepolitik."],
    ],
    sections: [
      { title: "Dataansvarlig", body: <>Ibrahim Dahir Hanaf er dataansvarlig for behandlingen af persondata på somalimed.dk. Kontakt: {MAIL}.</> },
      { title: "Hvilke data behandler jeg, og hvorfor?", table: true },
      { title: "Retsgrundlag", body: "Kontaktformularen behandles på baggrund af dit samtykke, ved at du selv vælger at sende den. Statistik (GA4) og chat (Crisp) bruges kun, hvis du siger ja i cookiebanneret. Du kan altid trække dit ja tilbage med cookieknappen nederst på siden." },
      { title: "Deles dine data med andre?", body: "Kontaktformularen sendes udelukkende til Ibrahim Dahir Hanaf. Google og Crisp behandler data som beskrevet i min Cookiepolitik. Dine data sælges aldrig til tredjeparter." },
      { title: "Appen SomaliMed", list: [
        "Din medicinliste, dit doseringsskema, dit sprog, din by og tekststørrelsen gemmes kun på din telefon. Jeg kan ikke se dem.",
        "Du kan slette listen og skemaet i appen. Gør det, før du fjerner appen, for en iPhone kan ellers beholde dem.",
        "Kameraet bruges kun, når du selv trykker på det. Billedet læses på din telefon. Det bliver ikke gemt og ikke sendt til mig.",
        "Påmindelser laves på din telefon, og kun hvis du giver lov.",
        "Bruger du diktering, er det telefonens egen funktion fra Apple eller Google, der behandler din stemme.",
        "Kontaktformularen virker som den på hjemmesiden. Chatten (Crisp) starter først, når du selv åbner den.",
        "Lyd, video og filer til kameraet hentes fra somalimed.dk og jsDelivr. De modtager din IP-adresse, ligesom når du besøger en hjemmeside.",
        "Appen har ingen reklamer og ingen besøgsstatistik.",
      ] },
      { title: "Dine rettigheder", body: <>Du har ret til at få indsigt i, rettet eller slettet de data, jeg har om dig, samt ret til at gøre indsigelse mod behandlingen. Kontakt {MAIL} for at gøre brug af dine rettigheder. Du kan også klage til Datatilsynet på {DT_DA}.</> },
      { title: "Kontakt", body: <>Har du spørgsmål til min behandling af persondata, er du velkommen til at kontakte mig via chat-funktionen på siden eller på {MAIL}.</> },
    ],
  },
  en: {
    tableHeaders: ["Source", "Data", "Purpose", "Storage"],
    rows: [
      ["Contact form", "Name, city, optional email and phone", "So I can respond to your message, praise, criticism or suggestion.", "Sent through my email service at Ibrahimdh.dk or from your own email app to Ibrahim_skb@live.dk. If you enter your email, you get a confirmation. The message is not stored in a database on the site."],
      ["Google Analytics (GA4)", "Anonymised visit statistics (IP anonymised)", "Understand how the site is used, so it can be improved.", "Up to 2 years. See details in my Cookie Policy."],
      ["Crisp Chat", "Chat messages, if you write to me", "Answering questions via live chat.", "Up to 1 year. See details in my Cookie Policy."],
    ],
    sections: [
      { title: "Data controller", body: <>Ibrahim Dahir Hanaf is the data controller for personal data processed on somalimed.dk. Contact: {MAIL}.</> },
      { title: "What data do I process, and why?", table: true },
      { title: "Legal basis", body: "The contact form is processed based on your consent, given by choosing to send it. Statistics (GA4) and chat (Crisp) are only used if you say yes in the cookie banner. You can withdraw your consent at any time with the cookie button at the bottom of the page." },
      { title: "Is your data shared with others?", body: "The contact form is sent only to Ibrahim Dahir Hanaf. Google and Crisp process data as described in my Cookie Policy. Your data is never sold to third parties." },
      { title: "The SomaliMed app", list: [
        "Your medicine list, dose schedule, language, city and text size are stored only on your phone. I cannot see them.",
        "You can delete the list and the schedule in the app. Do this before you remove the app, because an iPhone may otherwise keep them.",
        "The camera is only used when you tap it yourself. The picture is read on your phone. It is not saved and not sent to me.",
        "Reminders are created on your phone, and only if you allow them.",
        "If you use dictation, your voice is processed by your phone's own feature from Apple or Google.",
        "The contact form works like the one on the website. The chat (Crisp) only starts when you open it yourself.",
        "Audio, video and files for the camera are fetched from somalimed.dk and jsDelivr. They receive your IP address, just as when you visit a website.",
        "The app has no ads and no visitor statistics.",
      ] },
      { title: "Your rights", body: <>You have the right to access, correct or delete the data I hold about you, and the right to object to the processing. Contact {MAIL} to exercise your rights. You can also file a complaint with the Danish Data Protection Agency at {DT_DA}.</> },
      { title: "Contact", body: <>If you have questions about my processing of personal data, you&apos;re welcome to contact me via the chat function on the site or at {MAIL}.</> },
    ],
  },
  so: {
    tableHeaders: ["Isha", "Xogta", "Ujeeddada", "Kaydinta"],
    rows: [
      ["Foomka xiriirka", "Magaca, magaalada, email-ka iyo lambarka telefoonka (haddii aad bixiso)", "Si aan uga jawaabo fariintaada, ammaanta, dhaleeceynta ama soo jeedintaada.", "Fariinta waxaa loo diraa Ibrahim_skb@live.dk iyada oo la mariyo adeegga iimaylkayga ee Ibrahimdh.dk ama barnaamijkaaga iimaylka. Haddii aad qorto iimaylkaaga, waxaad helaysaa xaqiijin. Fariinta laguma kaydiyo keydka xogta (database-ka) ee bogga."],
      ["Google Analytics (GA4)", "Tirakoobka booqashooyinka oo aan lagu aqoonsan karin qofka (IP-ga waa la qariyaa)", "Si aan u fahmo sida bogga loo isticmaalo loona sii horumariyo.", "Ilaa 2 sano. Faahfaahinta ka eeg Siyaasadda Cookies-ka."],
      ["Crisp Chat", "Fariimaha chat-ka (haddii aad ila soo xiriirto)", "Si aan uga jawaabo su'aalahaaga iyada oo loo marayo chat-ka tooska ah.", "Ilaa 1 sano. Faahfaahinta ka eeg Siyaasadda Cookies-ka."],
    ],
    sections: [
      { title: "Mas'uulka xogta shakhsiga", body: <>Ibraahim Dahir Xanaf ayaa mas&apos;uul ka ah xogta shakhsiga ee lagu ururiyo laguna habeeyo somalimed.dk. La xiriir: {MAIL}</> },
      { title: "Xogtee ayaan ururiyaa, maxaase loo ururiyaa?", table: true },
      { title: "Aasaaska sharciyeed", body: "Foomka xiriirka waxaa lagu habeeyaa oggolaanshahaaga, maadaama aad adigu dooranayso inaad ii soo dirto. Tirakoobka (GA4) iyo Crisp Chat waxaa la isticmaalaa oo keliya haddii aad haa ku tiraahdo ogeysiiska cookies-ka. Mar kasta waad ka noqon kartaa oggolaanshahaaga adiga oo adeegsanaya batoonka cookies-ka ee bogga hoose." },
      { title: "Xogtaada ma lala wadaagaa cid kale?", body: "Foomka xiriirka waxaa loo diraa oo keliya Ibraahim Dahir Xanaf. Google iyo Crisp waxay xogta u habeeyaan sida lagu sharaxay Siyaasadda Cookies-ka. Wax xog ah lagama iibiyo cid saddexaad." },
      { title: "App-ka SomaliMed", list: [
        "Liiska daawooyinkaaga, jadwalka qaadashada, luqadda, magaaladaada iyo cabbirka qoraalka waxaa lagu kaydiyaa taleefankaaga oo keliya. Aniga ma arki karo.",
        "Liiska iyo jadwalka waxaad ka tirtiri kartaa app-ka gudihiisa. Samee ka hor intaadan app-ka ka saarin taleefanka, sababtoo ah iPhone-ku wuu sii hayn karaa.",
        "Kamaradda waxaa la isticmaalaa oo keliya marka aad adigu taabato. Sawirka waxaa lagu akhriyaa taleefankaaga. Lama kaydiyo, anigana la iima soo diro.",
        "Xasuusinta waxaa lagu sameeyaa taleefankaaga, oo keliya haddii aad oggolaato.",
        "Haddii aad codka wax ku qorto, codkaaga waxaa habeeya adeegga taleefanka ee Apple ama Google.",
        "Foomka xiriirku wuxuu u shaqeeyaa sida kan bogga. Chat-ku (Crisp) wuxuu bilaabmaa oo keliya marka aad adigu furto.",
        "Codka, muuqaalka iyo faylasha kamaraddu u baahan tahay waxaa laga soo qaadaa somalimed.dk iyo jsDelivr. Waxay helaan cinwaankaaga IP, sida marka aad booqato bog internet.",
        "App-ku ma laha xayeysiis iyo tirakoob booqasho midna.",
      ] },
      { title: "Xuquuqdaada", body: <>Waxaad xaq u leedahay inaad codsato inaad aragto, saxdo ama tirtirto xogta aan kaa hayo. Waxa kale oo aad xaq u leedahay inaad ka soo horjeedsato habaynta xogtaada. Si aad u isticmaasho xuquuqdaada, kala xiriir {MAIL}.<br /><br />Waxaad sidoo kale cabasho u gudbin kartaa Datatilsynet adiga oo booqanaya {DT_DA}.</> },
      { title: "Xiriir", body: <>Haddii aad qabto wax su&apos;aalo ah oo ku saabsan habaynta xogtaada shakhsiga, waxaad ila soo xiriiri kartaa adeegga wada sheekaysiga (chat-ka) ee bogga ama email-ka: {MAIL}.</> },
    ],
  },
  ar: {
    tableHeaders: ["المصدر", "البيانات", "الغرض", "التخزين"],
    rows: [
      ["نموذج التواصل", "الاسم، المدينة، البريد الإلكتروني والهاتف (اختياري)", "للرد على رسالتك أو مدحك أو انتقادك أو اقتراحك.", "يُرسل عبر خدمة البريد الإلكتروني الخاصة بي على Ibrahimdh.dk أو من تطبيق بريدك الإلكتروني إلى Ibrahim_skb@live.dk. وإذا كتبت بريدك الإلكتروني، فستصلك رسالة تأكيد. لا تُخزَّن الرسالة في قاعدة بيانات على الموقع."],
      ["Google Analytics (GA4)", "إحصائيات زيارات مجهولة الهوية (يتم إخفاء IP)", "فهم كيفية استخدام الموقع لتحسينه.", "حتى سنتين. راجع التفاصيل في سياسة ملفات تعريف الارتباط."],
      ["Crisp Chat", "رسائل الدردشة، إذا راسلتني", "الرد على الأسئلة عبر الدردشة المباشرة.", "حتى سنة واحدة. راجع التفاصيل في سياسة ملفات تعريف الارتباط."],
    ],
    sections: [
      { title: "المسؤول عن البيانات", body: <>إبراهيم ظاهر حنف هو المسؤول عن معالجة البيانات الشخصية على somalimed.dk. للتواصل: {MAIL}.</> },
      { title: "ما هي البيانات التي أعالجها، ولماذا؟", table: true },
      { title: "الأساس القانوني", body: "تتم معالجة نموذج التواصل بناءً على موافقتك، من خلال اختيارك إرساله. لا تُستخدم الإحصائيات (GA4) والدردشة (Crisp) إلا إذا وافقت في شعار ملفات تعريف الارتباط. ويمكنك سحب موافقتك في أي وقت عبر زر ملفات تعريف الارتباط أسفل الصفحة." },
      { title: "هل تتم مشاركة بياناتك مع آخرين؟", body: "يُرسل نموذج التواصل فقط إلى إبراهيم ظاهر حنف. تعالج Google وCrisp البيانات كما هو موضح في سياسة ملفات تعريف الارتباط. لا تُباع بياناتك أبدًا لأطراف ثالثة." },
      { title: "تطبيق SomaliMed", list: [
        "تُحفظ قائمة أدويتك وجدول الجرعات واللغة والمدينة وحجم النص على هاتفك فقط. لا يمكنني رؤيتها.",
        "يمكنك حذف القائمة والجدول من داخل التطبيق. افعل ذلك قبل إزالة التطبيق، لأن جهاز iPhone قد يحتفظ بهما.",
        "لا تُستخدم الكاميرا إلا عندما تضغط عليها بنفسك. تُقرأ الصورة على هاتفك، ولا تُحفظ ولا تُرسل إليّ.",
        "تُنشأ التذكيرات على هاتفك، وفقط إذا سمحت بذلك.",
        "إذا استخدمت الإملاء الصوتي، فإن خدمة هاتفك من Apple أو Google هي التي تعالج صوتك.",
        "يعمل نموذج التواصل مثل النموذج الموجود على الموقع. ولا تبدأ الدردشة (Crisp) إلا عندما تفتحها بنفسك.",
        "يُجلب الصوت والفيديو وملفات الكاميرا من somalimed.dk وjsDelivr، ويصلهما عنوان IP الخاص بك كما يحدث عند زيارة أي موقع.",
        "لا يحتوي التطبيق على إعلانات ولا على إحصاءات زيارات.",
      ] },
      { title: "حقوقك", body: <>يحق لك الاطلاع على البيانات التي أحتفظ بها عنك أو تصحيحها أو حذفها، ولك الحق في الاعتراض على المعالجة. تواصل عبر {MAIL} لممارسة حقوقك. يمكنك أيضًا تقديم شكوى إلى الهيئة الدنماركية لحماية البيانات عبر {DT_DA}.</> },
      { title: "التواصل", body: <>إذا كانت لديك أسئلة حول معالجتي للبيانات الشخصية، فمرحبًا بتواصلك عبر خاصية الدردشة على الموقع أو عبر {MAIL}.</> },
    ],
  },
};

export function PersondatapolitikContent({ initialLanguage }) {
  const { language, updateLanguage } = useLanguageRouting({ initialLanguage });
  const data = CONTENT[language] ?? CONTENT.so;
  const isRtl = language === "ar";

  return (
    <main dir={isRtl ? "rtl" : "ltr"} style={{ maxWidth: "720px", margin: "0 auto", padding: "48px 24px 80px", fontFamily: "system-ui, sans-serif", color: "#1e293b", lineHeight: 1.8 }}>
      <h1 style={{ fontSize: "26px", fontWeight: 800, color: "#0D9488", marginBottom: "8px" }}>{TITLE[language] ?? TITLE.so}</h1>
      <p style={{ fontSize: "13px", color: "#556173", marginBottom: "20px" }}>
        {REVISED_PREFIX[language] ?? REVISED_PREFIX.so}: {formatRevisedDate(PRIVACY_REVISED_ISO, language)}
      </p>

      <LegalLangNav language={language} onChange={updateLanguage} />

      {data.sections.map((s, i) => {
        const color = SECTION_COLORS[i % SECTION_COLORS.length];
        return (
          <Section key={s.title} title={s.title} color={color} index={i + 1}>
            {s.table ? <DataTable headers={data.tableHeaders} rows={data.rows} color={color} />
              : s.list ? <ul style={{ listStyle: "disc", margin: 0, paddingInlineStart: "18px" }}>{s.list.map((v) => <li key={v} style={{ marginBottom: "6px" }}>{v}</li>)}</ul>
              : s.body}
          </Section>
        );
      })}
    </main>
  );
}

function DataTable({ headers, rows, color }) {
  return (
    <div style={{ overflowX: "auto", marginTop: "8px", borderRadius: "10px", border: `1.5px solid ${color}33` }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
        <thead>
          <tr style={{ background: `${color}17` }}>
            {headers.map((h) => (
              <th key={h} style={{ padding: "9px 12px", textAlign: "start", fontWeight: 700, color, borderBottom: `2px solid ${color}55`, whiteSpace: "nowrap" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} style={{ borderBottom: "1px solid #e2e8f0", background: i % 2 === 0 ? "#fff" : "#f8fafc" }}>
              {row.map((cell, j) => (
                <td key={j} style={{ padding: "9px 12px", verticalAlign: "top" }}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
