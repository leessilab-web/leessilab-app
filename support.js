// 실시간 상담 창 (2026-12-06) — 무역 사이트(app.leessilab.com 앱·품목 안내 페이지) 오른쪽 아래 "문의"
// AI 자동 답변 없이 바로 운영자에게 (함수 support-chat, 마이그레이션 43). 운영자는 앱 운영자 화면 → 상담 에서 실시간으로 답함.
// 배포: tools/deploy-app.mjs 가 앱 저장소 /support.js 로 복사. 품목 페이지는 <script src="/support.js" defer>, 앱은 LiveApp 이 불러옴.
// 다른 화면 CSS와 섞이지 않게 Shadow DOM. 화면 숨기기·보이기: window.leessiSupport.hide() / show()
(function () {
  if (window.leessiSupport) return;
  var FN = "https://rzobwcsmgfswiepnmlcz.supabase.co/functions/v1/support-chat";
  var K = "leessi.support";
  var L = {
    ko: ["문의", "담당자와 바로 대화", "AI가 아니라 이씨연구실 담당자가 직접 답해요.", "메시지를 입력하세요", "보내기", "담당자에게 보냈어요. 답은 이 창에 와요.", "창을 닫아도 답을 받으려면 이메일을 남겨 주세요", "저장", "답장이 오면 이메일로도 알려 드려요.", "WhatsApp으로 대화", "보내지 못했어요. 다시 시도해 주세요.", "닫기", "평일 9~18시(한국 시간, UTC+9)에 답해요. 그 밖의 시간에 남긴 글은 다음 영업일에 답해요."],
    en: ["Chat", "Talk to our team", "A real person at LEESSI LAB answers, not an AI.", "Type your message", "Send", "Sent to our team. Replies appear here.", "Leave your email to get the reply even if you close this window", "Save", "We'll also email you when we reply.", "Chat on WhatsApp", "Couldn't send. Please try again.", "Close", "We reply Mon–Fri 9:00–18:00 Korea time (UTC+9). Messages left outside these hours are answered the next business day."],
    es: ["Chat", "Hable con nuestro equipo", "Le responde una persona de LEESSI LAB, no una IA.", "Escriba su mensaje", "Enviar", "Enviado a nuestro equipo. Las respuestas aparecen aquí.", "Deje su correo para recibir la respuesta aunque cierre esta ventana", "Guardar", "También le avisaremos por correo cuando respondamos.", "Chatear por WhatsApp", "No se pudo enviar. Inténtelo de nuevo.", "Cerrar", "Respondemos de lunes a viernes, de 9:00 a 18:00 hora de Corea (UTC+9). Fuera de ese horario, respondemos el siguiente día hábil."],
    pt: ["Chat", "Fale com nossa equipe", "Quem responde é uma pessoa da LEESSI LAB, não uma IA.", "Digite sua mensagem", "Enviar", "Enviado à nossa equipe. As respostas aparecem aqui.", "Deixe seu e-mail para receber a resposta mesmo se fechar esta janela", "Salvar", "Também avisaremos por e-mail quando respondermos.", "Conversar no WhatsApp", "Não foi possível enviar. Tente novamente.", "Fechar", "Respondemos de segunda a sexta, das 9h às 18h, hora da Coreia (UTC+9). Fora desse horário, respondemos no próximo dia útil."],
    fr: ["Chat", "Parler à notre équipe", "Une vraie personne de LEESSI LAB vous répond, pas une IA.", "Écrivez votre message", "Envoyer", "Envoyé à notre équipe. Les réponses s'affichent ici.", "Laissez votre e-mail pour recevoir la réponse même si vous fermez cette fenêtre", "Enregistrer", "Nous vous préviendrons aussi par e-mail.", "Discuter sur WhatsApp", "Échec de l'envoi. Réessayez.", "Fermer", "Nous répondons du lundi au vendredi, de 9 h à 18 h, heure de Corée (UTC+9). En dehors de ces horaires, réponse le jour ouvré suivant."],
    de: ["Chat", "Mit unserem Team sprechen", "Es antwortet ein Mensch bei LEESSI LAB, keine KI.", "Nachricht eingeben", "Senden", "An unser Team gesendet. Antworten erscheinen hier.", "Hinterlassen Sie Ihre E-Mail, um die Antwort auch nach dem Schließen zu erhalten", "Speichern", "Wir benachrichtigen Sie auch per E-Mail.", "Per WhatsApp chatten", "Senden fehlgeschlagen. Bitte erneut versuchen.", "Schließen", "Wir antworten Mo–Fr 9:00–18:00 koreanischer Zeit (UTC+9). Nachrichten außerhalb dieser Zeit beantworten wir am nächsten Werktag."],
    it: ["Chat", "Parla con il nostro team", "Ti risponde una persona di LEESSI LAB, non un'IA.", "Scrivi il messaggio", "Invia", "Inviato al nostro team. Le risposte appaiono qui.", "Lascia la tua email per ricevere la risposta anche se chiudi la finestra", "Salva", "Ti avviseremo anche via email.", "Chatta su WhatsApp", "Invio non riuscito. Riprova.", "Chiudi", "Rispondiamo lun–ven 9:00–18:00 ora coreana (UTC+9). Ai messaggi fuori orario rispondiamo il giorno lavorativo successivo."],
    nl: ["Chat", "Praat met ons team", "Een echt persoon van LEESSI LAB antwoordt, geen AI.", "Typ uw bericht", "Versturen", "Verstuurd naar ons team. Antwoorden verschijnen hier.", "Laat uw e-mail achter om het antwoord ook na sluiten te ontvangen", "Opslaan", "We laten het u ook per e-mail weten.", "Chatten via WhatsApp", "Versturen mislukt. Probeer opnieuw.", "Sluiten", "We antwoorden ma–vr 9:00–18:00 Koreaanse tijd (UTC+9). Berichten buiten deze uren beantwoorden we de volgende werkdag."],
    pl: ["Czat", "Porozmawiaj z naszym zespołem", "Odpowiada człowiek z LEESSI LAB, nie AI.", "Wpisz wiadomość", "Wyślij", "Wysłano do zespołu. Odpowiedzi pojawią się tutaj.", "Zostaw e-mail, aby dostać odpowiedź nawet po zamknięciu okna", "Zapisz", "Powiadomimy Cię też e-mailem.", "Czat na WhatsApp", "Nie udało się wysłać. Spróbuj ponownie.", "Zamknij", "Odpowiadamy pn–pt 9:00–18:00 czasu koreańskiego (UTC+9). Na wiadomości poza tymi godzinami odpowiadamy następnego dnia roboczego."],
    cs: ["Chat", "Mluvte s naším týmem", "Odpovídá člověk z LEESSI LAB, ne AI.", "Napište zprávu", "Odeslat", "Odesláno týmu. Odpovědi se zobrazí zde.", "Zanechte e-mail a odpověď dostanete i po zavření okna", "Uložit", "Dáme vám vědět i e-mailem.", "Chat přes WhatsApp", "Odeslání se nezdařilo. Zkuste znovu.", "Zavřít", "Odpovídáme po–pá 9:00–18:00 korejského času (UTC+9). Na zprávy mimo tuto dobu odpovíme další pracovní den."],
    sk: ["Chat", "Hovorte s naším tímom", "Odpovedá človek z LEESSI LAB, nie AI.", "Napíšte správu", "Odoslať", "Odoslané tímu. Odpovede sa zobrazia tu.", "Zanechajte e-mail a odpoveď dostanete aj po zatvorení okna", "Uložiť", "Dáme vám vedieť aj e-mailom.", "Chat cez WhatsApp", "Odoslanie zlyhalo. Skúste znova.", "Zavrieť", "Odpovedáme po–pi 9:00–18:00 kórejského času (UTC+9). Na správy mimo tohto času odpovieme nasledujúci pracovný deň."],
    hu: ["Chat", "Beszéljen csapatunkkal", "A LEESSI LAB egy munkatársa válaszol, nem MI.", "Írja be üzenetét", "Küldés", "Elküldve a csapatnak. A válaszok itt jelennek meg.", "Adja meg e-mail-címét, hogy az ablak bezárása után is megkapja a választ", "Mentés", "E-mailben is értesítjük.", "Csevegés WhatsAppon", "Nem sikerült elküldeni. Próbálja újra.", "Bezárás", "Hétfőtől péntekig 9:00–18:00 között válaszolunk koreai idő szerint (UTC+9). Az ezen kívül érkezett üzenetekre a következő munkanapon."],
    ro: ["Chat", "Vorbiți cu echipa noastră", "Vă răspunde un om de la LEESSI LAB, nu o IA.", "Scrieți mesajul", "Trimite", "Trimis echipei. Răspunsurile apar aici.", "Lăsați e-mailul pentru a primi răspunsul chiar dacă închideți fereastra", "Salvează", "Vă anunțăm și prin e-mail.", "Chat pe WhatsApp", "Nu s-a putut trimite. Încercați din nou.", "Închide", "Răspundem luni–vineri 9:00–18:00 ora Coreei (UTC+9). La mesajele din afara acestui interval răspundem în următoarea zi lucrătoare."],
    bg: ["Чат", "Говорете с нашия екип", "Отговаря човек от LEESSI LAB, не ИИ.", "Напишете съобщение", "Изпрати", "Изпратено до екипа. Отговорите ще се появят тук.", "Оставете имейл, за да получите отговора и след затваряне", "Запази", "Ще ви уведомим и по имейл.", "Чат в WhatsApp", "Неуспешно изпращане. Опитайте пак.", "Затвори", "Отговаряме пон–пет 9:00–18:00 корейско време (UTC+9). На съобщения извън това време отговаряме в следващия работен ден."],
    hr: ["Chat", "Razgovarajte s našim timom", "Odgovara osoba iz LEESSI LAB-a, ne AI.", "Upišite poruku", "Pošalji", "Poslano timu. Odgovori se pojavljuju ovdje.", "Ostavite e-poštu da dobijete odgovor i nakon zatvaranja", "Spremi", "Obavijestit ćemo vas i e-poštom.", "Chat na WhatsAppu", "Slanje nije uspjelo. Pokušajte ponovno.", "Zatvori", "Odgovaramo pon–pet 9:00–18:00 po korejskom vremenu (UTC+9). Na poruke izvan tog vremena odgovaramo sljedeći radni dan."],
    sl: ["Klepet", "Pogovorite se z ekipo", "Odgovarja človek iz LEESSI LAB, ne UI.", "Vpišite sporočilo", "Pošlji", "Poslano ekipi. Odgovori bodo tukaj.", "Pustite e-pošto, da prejmete odgovor tudi po zaprtju okna", "Shrani", "Obvestili vas bomo tudi po e-pošti.", "Klepet na WhatsAppu", "Pošiljanje ni uspelo. Poskusite znova.", "Zapri", "Odgovarjamo pon–pet 9:00–18:00 po korejskem času (UTC+9). Na sporočila zunaj tega časa odgovorimo naslednji delovni dan."],
    el: ["Συνομιλία", "Μιλήστε με την ομάδα μας", "Απαντά άνθρωπος της LEESSI LAB, όχι AI.", "Γράψτε το μήνυμά σας", "Αποστολή", "Στάλθηκε στην ομάδα. Οι απαντήσεις εμφανίζονται εδώ.", "Αφήστε το email σας για να λάβετε την απάντηση και αν κλείσετε το παράθυρο", "Αποθήκευση", "Θα σας ειδοποιήσουμε και με email.", "Συνομιλία στο WhatsApp", "Η αποστολή απέτυχε. Δοκιμάστε ξανά.", "Κλείσιμο", "Απαντάμε Δευ–Παρ 9:00–18:00 ώρα Κορέας (UTC+9). Σε μηνύματα εκτός ωραρίου απαντάμε την επόμενη εργάσιμη."],
    da: ["Chat", "Tal med vores team", "Et rigtigt menneske hos LEESSI LAB svarer, ikke en AI.", "Skriv din besked", "Send", "Sendt til vores team. Svar vises her.", "Skriv din e-mail for at få svaret, selv hvis du lukker vinduet", "Gem", "Vi giver også besked på e-mail.", "Chat på WhatsApp", "Kunne ikke sende. Prøv igen.", "Luk", "Vi svarer man–fre 9:00–18:00 koreansk tid (UTC+9). Beskeder uden for dette tidsrum besvares næste hverdag."],
    sv: ["Chatt", "Prata med vårt team", "En riktig person på LEESSI LAB svarar, inte en AI.", "Skriv ditt meddelande", "Skicka", "Skickat till teamet. Svar visas här.", "Lämna din e-post för att få svaret även om du stänger fönstret", "Spara", "Vi meddelar dig även via e-post.", "Chatta på WhatsApp", "Kunde inte skicka. Försök igen.", "Stäng", "Vi svarar mån–fre 9:00–18:00 koreansk tid (UTC+9). Meddelanden utanför dessa tider besvaras nästa arbetsdag."],
    fi: ["Chat", "Keskustele tiimimme kanssa", "Vastaaja on LEESSI LABin ihminen, ei tekoäly.", "Kirjoita viesti", "Lähetä", "Lähetetty tiimille. Vastaukset näkyvät tässä.", "Jätä sähköpostisi, niin saat vastauksen vaikka suljet ikkunan", "Tallenna", "Ilmoitamme myös sähköpostilla.", "Keskustele WhatsAppissa", "Lähetys epäonnistui. Yritä uudelleen.", "Sulje", "Vastaamme ma–pe klo 9–18 Korean aikaa (UTC+9). Muulloin jätettyihin viesteihin vastaamme seuraavana arkipäivänä."],
    et: ["Vestlus", "Räägi meie meeskonnaga", "Vastab LEESSI LAB-i inimene, mitte tehisintellekt.", "Kirjuta sõnum", "Saada", "Saadetud meeskonnale. Vastused ilmuvad siia.", "Jäta e-post, et saada vastus ka pärast akna sulgemist", "Salvesta", "Teavitame ka e-postiga.", "Vestle WhatsAppis", "Saatmine ebaõnnestus. Proovi uuesti.", "Sulge", "Vastame E–R kell 9–18 Korea aja järgi (UTC+9). Muul ajal saadetud sõnumitele vastame järgmisel tööpäeval."],
    lv: ["Tērzēšana", "Runājiet ar mūsu komandu", "Atbild LEESSI LAB cilvēks, nevis MI.", "Ierakstiet ziņu", "Sūtīt", "Nosūtīts komandai. Atbildes parādīsies šeit.", "Atstājiet e-pastu, lai saņemtu atbildi arī pēc loga aizvēršanas", "Saglabāt", "Paziņosim arī pa e-pastu.", "Tērzēt WhatsApp", "Neizdevās nosūtīt. Mēģiniet vēlreiz.", "Aizvērt", "Atbildam pirmdien–piektdien 9:00–18:00 pēc Korejas laika (UTC+9). Uz ziņām ārpus šī laika atbildam nākamajā darba dienā."],
    lt: ["Pokalbis", "Kalbėkite su mūsų komanda", "Atsako LEESSI LAB žmogus, ne DI.", "Įrašykite žinutę", "Siųsti", "Išsiųsta komandai. Atsakymai bus čia.", "Palikite el. paštą, kad gautumėte atsakymą ir uždarę langą", "Išsaugoti", "Pranešime ir el. paštu.", "Pokalbis per WhatsApp", "Nepavyko išsiųsti. Bandykite dar kartą.", "Uždaryti", "Atsakome pr–pn 9:00–18:00 Korėjos laiku (UTC+9). Į žinutes, gautas kitu metu, atsakome kitą darbo dieną."],
    tr: ["Sohbet", "Ekibimizle konuşun", "Size yapay zekâ değil, LEESSI LAB'den bir kişi yanıt verir.", "Mesajınızı yazın", "Gönder", "Ekibimize gönderildi. Yanıtlar burada görünür.", "Pencereyi kapatsanız da yanıt almak için e-postanızı bırakın", "Kaydet", "Yanıt verdiğimizde e-postayla da haber veririz.", "WhatsApp'tan yazın", "Gönderilemedi. Tekrar deneyin.", "Kapat", "Pazartesi–Cuma 9:00–18:00 Kore saatiyle (UTC+9) yanıtlıyoruz. Bu saatler dışındaki mesajlara bir sonraki iş günü yanıt veriyoruz."],
    ar: ["محادثة", "تحدث مع فريقنا", "يرد عليك موظف من LEESSI LAB وليس ذكاءً اصطناعيًا.", "اكتب رسالتك", "إرسال", "أُرسلت إلى فريقنا. ستظهر الردود هنا.", "اترك بريدك الإلكتروني لتصلك الإجابة حتى لو أغلقت النافذة", "حفظ", "سنُعلمك بالبريد الإلكتروني أيضًا عند الرد.", "محادثة عبر واتساب", "تعذّر الإرسال. حاول مرة أخرى.", "إغلاق", "نردّ من الاثنين إلى الجمعة من 9:00 إلى 18:00 بتوقيت كوريا (UTC+9). نردّ على الرسائل خارج هذه الأوقات في يوم العمل التالي."],
    ja: ["お問い合わせ", "担当者と直接チャット", "AIではなく LEESSI LAB の担当者が直接お答えします。", "メッセージを入力", "送信", "担当者に送信しました。返信はこの画面に届きます。", "画面を閉じても返信を受け取るにはメールアドレスを残してください", "保存", "返信時にメールでもお知らせします。", "WhatsAppで相談", "送信できませんでした。もう一度お試しください。", "閉じる", "韓国時間（UTC+9）の平日9:00〜18:00に返信します。時間外のメッセージには翌営業日に返信します。"],
    "zh-CN": ["咨询", "直接与工作人员对话", "由 LEESSI LAB 工作人员亲自回复，不是 AI。", "输入消息", "发送", "已发送给工作人员，回复会显示在这里。", "留下邮箱，关闭窗口后也能收到回复", "保存", "回复时也会邮件通知您。", "通过 WhatsApp 咨询", "发送失败，请重试。", "关闭", "我们在韩国时间（UTC+9）周一至周五 9:00–18:00 回复。其他时间的留言将在下一个工作日回复。"],
    "zh-TW": ["諮詢", "直接與專人對話", "由 LEESSI LAB 專人親自回覆，不是 AI。", "輸入訊息", "傳送", "已傳送給專人，回覆會顯示在這裡。", "留下電子郵件，關閉視窗後也能收到回覆", "儲存", "回覆時也會以電子郵件通知您。", "透過 WhatsApp 諮詢", "傳送失敗，請再試一次。", "關閉", "我們在韓國時間（UTC+9）週一至週五 9:00–18:00 回覆。其他時間的留言將於下一個工作日回覆。"],
    vi: ["Hỗ trợ", "Trò chuyện với nhân viên", "Nhân viên LEESSI LAB trả lời trực tiếp, không phải AI.", "Nhập tin nhắn", "Gửi", "Đã gửi cho nhân viên. Câu trả lời sẽ hiện ở đây.", "Để lại email để nhận trả lời kể cả khi đóng cửa sổ", "Lưu", "Chúng tôi cũng sẽ báo qua email khi trả lời.", "Trò chuyện qua WhatsApp", "Không gửi được. Vui lòng thử lại.", "Đóng", "Chúng tôi trả lời từ thứ Hai đến thứ Sáu, 9:00–18:00 giờ Hàn Quốc (UTC+9). Tin nhắn ngoài giờ sẽ được trả lời vào ngày làm việc kế tiếp."],
    th: ["สอบถาม", "คุยกับเจ้าหน้าที่โดยตรง", "เจ้าหน้าที่ LEESSI LAB ตอบเอง ไม่ใช่ AI", "พิมพ์ข้อความ", "ส่ง", "ส่งถึงเจ้าหน้าที่แล้ว คำตอบจะแสดงที่นี่", "ฝากอีเมลไว้เพื่อรับคำตอบแม้ปิดหน้าต่างนี้", "บันทึก", "เราจะแจ้งทางอีเมลด้วยเมื่อตอบกลับ", "คุยผ่าน WhatsApp", "ส่งไม่สำเร็จ โปรดลองอีกครั้ง", "ปิด", "เราตอบกลับวันจันทร์–ศุกร์ 9:00–18:00 น. ตามเวลาเกาหลี (UTC+9) ข้อความนอกเวลาจะตอบในวันทำการถัดไป"],
    id: ["Chat", "Bicara dengan tim kami", "Dijawab langsung oleh staf LEESSI LAB, bukan AI.", "Ketik pesan Anda", "Kirim", "Terkirim ke tim kami. Balasan muncul di sini.", "Tinggalkan email agar tetap menerima balasan walau jendela ditutup", "Simpan", "Kami juga akan memberi tahu lewat email.", "Chat lewat WhatsApp", "Gagal mengirim. Coba lagi.", "Tutup"]
  };
  function lang() {
    var a = typeof window.leessiSupportLang === "function" ? window.leessiSupportLang() : "";   // 앱: 지금 화면 언어
    var h = a || (document.documentElement.lang || "").trim(), n = (navigator.language || "en");
    var c = h || n; if (L[c]) return c;
    if (/^zh/i.test(c)) return /TW|HK|Hant/i.test(c) ? "zh-TW" : "zh-CN";
    c = c.slice(0, 2).toLowerCase(); return L[c] ? c : "en";
  }
  function S(i) { return (L[lang()] || L.en)[i]; }
  function store() { try { return JSON.parse(localStorage.getItem(K) || "{}"); } catch (e) { return {}; } }
  function save(x) { try { localStorage.setItem(K, JSON.stringify(x)); } catch (e) { /* 저장 불가 */ } }
  var st = store();
  if (!st.t) { var a = new Uint8Array(24); crypto.getRandomValues(a); st.t = Array.from(a, function (b) { return ("0" + b.toString(16)).slice(-2); }).join(""); save(st); }
  function call(body) {
    var h = { "Content-Type": "application/json" };
    var tok = typeof window.leessiSupportToken === "function" ? window.leessiSupportToken() : null;
    return Promise.resolve(tok).then(function (t) { if (t) h.Authorization = "Bearer " + t;
      return fetch(FN, { method: "POST", headers: h, body: JSON.stringify(body) }).then(function (r) { return r.json().then(function (j) { if (!r.ok) throw j; return j; }); }); });
  }

  var host = document.createElement("div"); host.id = "leessi-support";
  var root = host.attachShadow({ mode: "open" });
  root.innerHTML = '<style>' +
    ':host{all:initial}*{box-sizing:border-box;font-family:"Pretendard","Inter Tight",system-ui,-apple-system,"Segoe UI",sans-serif}' +
    '.fab{position:fixed;bottom:16px;right:16px;z-index:2147483000;display:flex;align-items:center;gap:8px;height:48px;padding:0 18px 0 14px;border:0;border-radius:999px;background:#0A0A0A;color:#fff;font-size:15px;font-weight:500;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.18)}' +
    '.fab:active{transform:scale(.97)}.dot{width:9px;height:9px;border-radius:50%;background:#0050FF;display:none}.fab.un .dot{display:block}' +
    '.pn{position:fixed;bottom:76px;right:16px;z-index:2147483001;width:360px;max-width:calc(100vw - 24px);height:520px;max-height:calc(100vh - 100px);background:#fff;color:#0A0A0A;border:1px solid #E5E5E5;border-radius:14px;display:none;flex-direction:column;overflow:hidden;box-shadow:0 8px 30px rgba(0,0,0,.12)}' +
    '.pn.on{display:flex}.hd{padding:14px 16px 12px;border-bottom:1px solid #EFEFEF;display:flex;gap:10px;align-items:flex-start}.hd b{font-size:16px;font-weight:500;display:block}.hd small{font-size:12.5px;color:#666;display:block;margin-top:2px;line-height:1.45}' +
    '.x{margin-left:auto;border:0;background:none;font-size:22px;line-height:1;color:#666;cursor:pointer;padding:2px 4px}' +
    '.ls{flex:1;overflow-y:auto;padding:12px 14px;display:flex;flex-direction:column;gap:8px;font-size:14.5px;line-height:1.5}' +
    '.m{max-width:82%;padding:8px 12px;border-radius:14px;white-space:pre-wrap;word-break:break-word}.m.v{align-self:flex-end;background:#0050FF;color:#fff;border-bottom-right-radius:4px}.m.a{align-self:flex-start;background:#F2F2F2;border-bottom-left-radius:4px}' +
    '.nt{font-size:12.5px;color:#666;text-align:center;margin:4px 0}.em{display:flex;gap:6px;margin-top:4px}.em input{flex:1;min-width:0;height:34px;border:1px solid #DDD;border-radius:8px;padding:0 10px;font-size:14px}.em button{height:34px;border:1px solid #0A0A0A;background:#fff;border-radius:999px;padding:0 12px;font-size:13px;cursor:pointer}' +
    '.ft{border-top:1px solid #EFEFEF;padding:10px;display:flex;gap:8px;align-items:flex-end}.ft textarea{flex:1;min-width:0;resize:none;height:42px;max-height:110px;border:1px solid #DDD;border-radius:10px;padding:10px 12px;font-size:15px;line-height:1.35}' +
    '.ft button{height:42px;border:0;border-radius:999px;background:#0A0A0A;color:#fff;padding:0 16px;font-size:14.5px;cursor:pointer}.ft button:disabled{opacity:.5}' +
    '.wa{display:flex;align-items:center;justify-content:center;gap:6px;margin:10px 14px 0;height:40px;border-radius:999px;background:#25D366;color:#fff;font-size:14.5px;font-weight:500;text-decoration:none}.wa[hidden]{display:none}' +
    '.wfab{position:fixed;bottom:74px;right:16px;z-index:2147483000;width:48px;height:48px;border-radius:50%;background:#25D366;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 10px rgba(0,0,0,.18);text-decoration:none}.wfab[hidden]{display:none}' +
    ':host(.rtl) .wfab{right:auto;left:16px}@media(max-width:560px){.wfab{bottom:12px;right:60px;width:40px;height:40px}:host(.rtl) .wfab{right:auto;left:60px}}' +
    ':host(.rtl) .fab{right:auto;left:16px}:host(.rtl) .pn{right:auto;left:16px}' +
    '@media(max-width:560px){.pn{inset:0;width:100%;max-width:none;height:100%;max-height:none;border-radius:0;border:0}.fab{bottom:12px;right:12px;width:40px;height:40px;padding:0;justify-content:center;font-size:14px}.fab .lb{display:none}.fab .dot{position:absolute;top:6px;right:6px;width:10px;height:10px;border:2px solid #0A0A0A}:host(.rtl) .fab{right:auto;left:12px}:host(.rtl) .pn{left:0}}' +
    '.fab,.wfab{transition:transform .25s ease,opacity .25s ease}.away .fab,.away .wfab{transform:translateY(90px);opacity:0;pointer-events:none}' +
    '.cover .fab,.cover .wfab{display:none}' +   /* 앱의 입력 창(시트·대화 상자)이 열려 있으면 가리지 않게 숨김 (2026-12-06 휴대폰 점검) */
    '</style>' +
    '<div class="fw"><a class="wfab" target="_blank" rel="noopener" hidden><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path d="M9 8.2c-.4 0-.9.5-.9 1.2 0 2.6 3 5.6 5.6 5.6.7 0 1.2-.5 1.2-.9l-.1-.8-1.6-.7-.8.8c-1-.4-1.9-1.3-2.3-2.3l.8-.8-.7-1.6z"/></svg></a>' +
    '<button class="fab" type="button" aria-haspopup="dialog"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H8l-4 4z"/></svg><span class="lb"></span><span class="dot"></span></button></div>' +
    '<div class="pn" role="dialog" aria-modal="false"><div class="hd"><div><b class="t1"></b><small class="t2"></small></div><button class="x" type="button">&times;</button></div>' +
    '<a class="wa" target="_blank" rel="noopener" hidden><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path d="M9 8.2c-.4 0-.9.5-.9 1.2 0 2.6 3 5.6 5.6 5.6.7 0 1.2-.5 1.2-.9l-.1-.8-1.6-.7-.8.8c-1-.4-1.9-1.3-2.3-2.3l.8-.8-.7-1.6z"/></svg><span></span></a><div class="ls" aria-live="polite"></div>' +
    '<div class="ft"><textarea rows="1" maxlength="2000"></textarea><button type="button" class="sd"></button></div></div>';
  var $ = function (s) { return root.querySelector(s); };
  var fab = $(".fab"), pn = $(".pn"), ls = $(".ls"), ta = $("textarea"), sd = $(".sd"), wa = $(".wa"), wfab = $(".wfab"), wrapEl = $(".fw");
  var msgs = [, "Kami membalas Senin–Jumat pukul 9.00–18.00 waktu Korea (UTC+9). Pesan di luar jam itu dibalas pada hari kerja berikutnya."], last = 0, open = false, hidden = !!window.leessiSupportOff, timer = null, waNo = null, hasEmail = false, busy = false;

  function texts() {
    var l = lang(); host.dir = l === "ar" ? "rtl" : "ltr"; pn.setAttribute("lang", l);
    host.classList.toggle("rtl", l === "ar");
    $(".lb").textContent = S(0); $(".t1").textContent = S(1); $(".t2").textContent = S(2) + " " + S(12); ta.placeholder = S(3); sd.textContent = S(4);
    $(".x").setAttribute("aria-label", S(11)); pn.setAttribute("aria-label", S(1));
    // WhatsApp 바로 연결 (카카오톡 채널 버튼처럼): 누르면 바이어 WhatsApp 에서 우리 번호와 대화창이 열림. 번호는 운영자 화면 → 상담
    if (waNo) { var u = "https://wa.me/" + waNo + "?text=" + encodeURIComponent("Hello LEESSI LAB " + location.href.split("?")[0]);
      wa.hidden = false; wa.querySelector("span").textContent = S(9); wa.href = u; wfab.hidden = false; wfab.href = u; wfab.setAttribute("aria-label", S(9)); wfab.title = S(9); }
    else { wa.hidden = true; wfab.hidden = true; }
  }
  function render() {
    var typed = ls.querySelector(".em input"); typed = typed ? typed.value : "";   // 답이 와서 다시 그려도 적던 이메일은 그대로
    ls.innerHTML = "";
    msgs.forEach(function (m) { var d = document.createElement("div"); d.className = "m " + (m.sender === "visitor" ? "v" : "a"); d.textContent = m.body; ls.appendChild(d); });
    if (msgs.some(function (m) { return m.sender === "visitor"; })) {
      var n = document.createElement("div"); n.className = "nt"; n.textContent = S(5); ls.appendChild(n);
      if (!hasEmail) {
        var f = document.createElement("div"); f.className = "nt"; f.textContent = S(6); ls.appendChild(f);
        var e = document.createElement("div"); e.className = "em"; e.innerHTML = '<input type="email" autocomplete="email" placeholder="name@company.com"><button type="button"></button>';
        e.querySelector("button").textContent = S(7);
        e.querySelector("input").value = typed;
        e.querySelector("button").onclick = function () { var v = e.querySelector("input").value.trim(); if (!v) return;
          call({ a: "contact", t: st.t, email: v }).then(function (r) { if (r.email) { hasEmail = true; render(); } }).catch(function () {}); };
        ls.appendChild(e);
      } else { var g = document.createElement("div"); g.className = "nt"; g.textContent = S(8); ls.appendChild(g); }
    }
    ls.scrollTop = ls.scrollHeight;
  }
  function poll() {
    if (!st.s && !open) return;   // 한 번도 보낸 적 없으면 닫혀 있을 때 묻지 않음
    call({ a: "poll", t: st.t, after: last, open: open }).then(function (r) {
      var was = hasEmail;
      if (typeof r.email === "boolean") hasEmail = r.email;
      var add = (r.msgs || []).filter(function (m) { return m.id > last && !msgs.some(function (x) { return x.id === m.id; }); });
      if (add.length) { msgs = msgs.concat(add).sort(function (a, b) { return a.id - b.id; }); last = msgs[msgs.length - 1].id;
        if (!open && add.some(function (m) { return m.sender === "agent" && m.id > (st.r || 0); })) fab.classList.add("un"); }
      if (open) markRead();
      // 새 글이나 이메일 상태가 바뀔 때만 다시 그림: 4초마다 그리면 적던 이메일이 지워지고 위로 올려 읽을 수 없었음
      if (open && (add.length || was !== hasEmail)) render();
    }).catch(function () {});
  }
  // 읽은 답장 번호를 저장: 새로고침할 때마다 이미 읽은 답에 "새 글" 점이 다시 켜지던 것
  function markRead() { if (last > (st.r || 0)) { st.r = last; save(st); } }
  function schedule() { clearTimeout(timer); timer = setTimeout(function () { poll(); schedule(); }, open ? 4000 : 45000); }
  function lift() {   // 앱 화면 아래 고정 버튼 막대가 있으면 그 위로 (휴대폰: 아래 탭 위에 붙은 '견적 요청하기' 막대도, 2026-12-06)
    var b = 0;   // 화면 아래에 붙은 메뉴 막대(휴대폰 아래 탭)·버튼 막대가 있으면 그 위로
    document.querySelectorAll(".ws-tabs, .ws-cta-bar").forEach(function (bar) { var r = bar.getBoundingClientRect();
      if (r.height && r.top < innerHeight && r.bottom >= innerHeight - 100 && getComputedStyle(bar).display !== "none") b = Math.max(b, Math.round(innerHeight - r.top) + 10); });
    fab.style.bottom = b ? b + "px" : ""; wfab.style.bottom = b ? (b + (innerWidth <= 560 ? 0 : 58)) + "px" : ""; if (innerWidth > 560) pn.style.bottom = b ? (b + 60) + "px" : "";
  }
  function setOpen(v) { open = v; pn.classList.toggle("on", v); fab.style.display = v && innerWidth <= 560 ? "none" : ""; wfab.style.display = v ? "none" : ""; fab.setAttribute("aria-expanded", v ? "true" : "false");
    if (v) { fab.classList.remove("un"); markRead(); cfg(); texts(); render(); poll(); setTimeout(function () { ta.focus(); }, 50); } schedule(); }
  function sendNow() {
    var v = ta.value.trim(); if (!v || busy) return; busy = true; sd.disabled = true;
    call({ a: "send", t: st.t, body: v, lang: lang(), page: location.href.slice(0, 500) }).then(function (r) {
      ta.value = ""; st.s = 1; save(st);
      // last 는 올리지 않음: 그 사이 온 담당자 답(번호가 더 작은 것)을 건너뛰지 않게
      if (r.msg && !msgs.some(function (x) { return x.id === r.msg.id; })) msgs.push(r.msg);
      render();
    }).catch(function () { var n = document.createElement("div"); n.className = "nt"; n.style.color = "#C62828"; n.textContent = S(10); ls.appendChild(n); })
      .then(function () { busy = false; sd.disabled = false; });
  }
  fab.onclick = function () { setOpen(!open); };
  $(".x").onclick = function () { setOpen(false); };
  sd.onclick = sendNow;
  ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); sendNow(); } });
  ta.addEventListener("input", function () { ta.style.height = "42px"; ta.style.height = Math.min(110, ta.scrollHeight) + "px"; });

  var lastY = 0, idle = null;
  addEventListener("scroll", function () {
    if (innerWidth > 560 || open || !wrapEl) return;
    var y = scrollY; if (y > lastY + 6 && y > 80) wrapEl.classList.add("away"); else if (y < lastY - 6) wrapEl.classList.remove("away");
    lastY = y; clearTimeout(idle); idle = setTimeout(function () { wrapEl.classList.remove("away"); }, 900);
  }, { passive: true });
  // 앱이 아래에서 올라오는 창(시트)·대화 상자를 띄우면 버튼이 입력칸을 덮지 않게 그동안 숨김 (상담 창이 열려 있을 때는 그대로)
  function cover() {
    if (!wrapEl) return;
    var m = false;
    document.querySelectorAll('[aria-modal="true"], .ws-sheet-bg.on').forEach(function (el) { if (!host.contains(el) && el.getClientRects().length) m = true; });
    // 메시지 대화 화면: 아래 입력칸의 보내기 버튼을 덮지 않게 (그 화면에서는 상담이 아니라 상대와 대화 중)
    document.querySelectorAll(".mk-send").forEach(function (el) { var r = el.getBoundingClientRect(); if (r.height && r.top < innerHeight && r.bottom > 0) m = true; });
    // 화면의 입력칸(AI 상담 입력칸 등) 위에 버튼이 겹치면 숨김 — 입력칸 오른쪽 '보내기'를 덮던 문제 (2026-12-06 휴대폰 점검)
    // 태블릿·좁은 PC 창(561~1100px)에서도 AI 상담 입력칸의 보내기 버튼을 덮어서 폭 조건을 없앰 (2026-12-07 처음부터 끝까지 시험)
    if (!m) {
      wrapEl.classList.remove("cover");   // 숨긴 채로는 위치를 못 재므로 잠깐 풀고 잼 (같은 순간에 다시 정해져 깜빡이지 않음)
      var fr = [fab, wfab].map(function (x) { return x.getBoundingClientRect(); }).filter(function (r) { return r.height; });
      // (2026-12-09 가상 사용자 점검 45번) 가입 화면의 동의 글·명부 칩·단추도 덮어서 누를 것·읽을 것 전부로 넓힘. 휴대폰에서 입력 중(키보드)이면 숨김
      var ae = document.activeElement; if (innerWidth <= 560 && ae && !host.contains(ae) && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) m = true;
      if (!m) document.querySelectorAll('textarea, input, select, button, a[href], label, .ws-composer, .ws-chip, [role="button"]').forEach(function (el) {
        if (m || host.contains(el)) return; var r = el.getBoundingClientRect(); if (!r.height || r.bottom < 0 || r.top > innerHeight) return;
        fr.forEach(function (q) { if (r.left < q.right && r.right > q.left && r.top < q.bottom && r.bottom > q.top) m = true; });
      });
    }
    wrapEl.classList.toggle("cover", m && !open);
  }
  addEventListener("focusin", function () { cover(); }); addEventListener("focusout", function () { setTimeout(cover, 50); });
  addEventListener("scroll", function () { if (!cover._s) { cover._s = 1; setTimeout(function () { cover._s = 0; cover(); }, 120); } }, { passive: true });
  function mount() { if (!document.body.contains(host)) document.body.appendChild(host); if (hidden) host.style.display = "none"; texts(); lift(); cover();
    try { new MutationObserver(function () { if (!cover._q) { cover._q = 1; setTimeout(function () { cover._q = 0; cover(); }, 60); } }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "aria-modal"] }); } catch (e) { /* 오래된 브라우저: 1.5초마다 확인 */ } }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
  setInterval(function () { if (!hidden) { lift(); cover(); var l = lang(); if (l !== texts._l) { texts._l = l; texts(); if (open) render(); } } }, 1500);
  // WhatsApp 번호: 처음 + 창을 열 때마다 + 10분마다 다시 확인 (운영자가 번호를 바꾸면 새로고침 없이 반영)
  function cfg() { call({ a: "cfg" }).then(function (r) { waNo = r.wa || null; texts(); }).catch(function () {}); }
  cfg(); setInterval(cfg, 600000);
  if (st.s) poll(); schedule();
  window.leessiSupport = {
    hide: function () { hidden = true; host.style.display = "none"; },
    show: function () { hidden = false; host.style.display = ""; },
    open: function () { if (hidden) this.show(); setOpen(true); }
  };
})();
