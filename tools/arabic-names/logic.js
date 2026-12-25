const KNOWN = Object.fromEntries(`محمد Mohammed|أحمد Ahmed|محمود Mahmoud|حمد Hamad|حامد Hamed|علي Ali|عمر Omar|عمرو Amr|عثمان Othman|خالد Khalid|وليد Waleed|سعد Saad|سعود Saud|سعيد Saeed|سعيده Saeeda|فهد Fahad|فيصل Faisal|فارس Faris|ناصر Nasser|نصر Nasr|سلمان Salman|سليمان Sulaiman|سلطان Sultan|سالم Salem|سامي Sami|سامر Samer|تركي Turki|بندر Bandar|بدر Bader|ماجد Majed|مشعل Mishal|متعب Mutaib|مساعد Musaed|منصور Mansour|طلال Talal|طارق Tariq|زياد Ziyad|زيد Zaid|زكريا Zakaria|يوسف Yousef|ياسر Yasser|يزيد Yazeed|يحيي Yahya|يونس Younes|ابراهيم Ibrahim|اسماعيل Ismail|اسحاق Ishaq|ادم Adam|انس Anas|امين Amin|ايمن Ayman|اياد Eyad|بلال Bilal|باسم Basem|بسام Bassam|جابر Jaber|جمال Jamal|حسن Hassan|حسين Hussein|حمزه Hamza|حاتم Hatem|داود Dawood|راشد Rashid|رائد Raed|ريان Rayan|صالح Saleh|صلاح Salah|ضاري Dhari|عادل Adel|عامر Amer|عبدالله Abdullah|عبدالرحمن Abdulrahman|عبدالعزيز Abdulaziz|عبدالملك Abdulmalik|عبدالكريم Abdulkarim|عبدالرحيم Abdulrahim|عبدالمجيد Abdulmajeed|عبدالاله Abdulelah|عبداللطيف Abdullatif|عيسي Essa|عمار Ammar|غازي Ghazi|قاسم Qasim|كريم Karim|كمال Kamal|ليث Laith|مازن Mazen|مالك Malik|مروان Marwan|مصطفي Mustafa|معاذ Muath|موسي Mousa|مهند Muhannad|نايف Naif|نواف Nawaf|نبيل Nabil|هاشم Hashim|هاني Hani|هشام Hisham|هيثم Haitham|نوره Noura|ساره Sarah|فاطمه Fatimah|عائشه Aisha|خديجه Khadijah|مريم Maryam|هند Hind|هدي Huda|ريم Reem|رنا Rana|رهف Rahaf|لينا Lina|لمي Lama|ليلي Layla|لطيفه Latifa|جواهر Jawaher|منيره Munira|مها Maha|مني Mona|سميه Sumayyah|شهد Shahad|دانه Dana|دلال Dalal|امل Amal|اسماء Asma|ايمان Eman|امنه Amna|العنود Alanoud|غاده Ghada|نجلاء Najla|نوف Nouf|وفاء Wafa|يارا Yara|زينب Zainab|رقيه Ruqayyah|بشري Bushra|بن bin|بنت bint|ابو Abu|ام Umm|ال Al`.split('|').map((p) => { const i = p.lastIndexOf(' '); return [p.slice(0, i), p.slice(i + 1)]; }));
const LETTERS = { ا: 'a', ب: 'b', ت: 't', ث: 'th', ج: 'j', ح: 'h', خ: 'kh', د: 'd', ذ: 'dh', ر: 'r', ز: 'z', س: 's', ش: 'sh', ص: 's', ض: 'd', ط: 't', ظ: 'dh', ع: 'a', غ: 'gh', ف: 'f', ق: 'q', ك: 'k', ل: 'l', م: 'm', ن: 'n', ه: 'h', و: 'w', ي: 'y', ء: '', ئ: 'e', ؤ: 'o' };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const plain = (w) => w.replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة$/, 'ه');
const KEYS = new Map(Object.entries(KNOWN).map(([k, v]) => [plain(k), v]));

function spell(word) {
  const w = [...word];
  const consonant = (c) => c && !'اويى'.includes(c);
  return w.map((c, i) => {
    const last = i === w.length - 1;
    if (c === 'ه' && last && i > 1) return 'ah';
    if (c === 'ي' && i > 0) return last || consonant(w[i + 1]) ? 'i' : 'y';
    if (c === 'و' && i > 0 && consonant(w[i + 1])) return 'ou';
    const letter = LETTERS[c] ?? c;
    // العربية لا تكتب الحركات، فنضيف a بين كل حرفين ساكنين في البداية
    return i === 0 && consonant(c) && consonant(w[1]) && c !== 'ع' ? `${letter}a` : letter;
  }).join('').replace(/aa+/g, 'a');
}

/** يرجع { text, guessed } حيث guessed الأسماء التي كُتبت بالتقريب */
export function nameToLatin(input) {
  const guessed = [];
  const text = input.replace(/عبد\s+(?=ال)/g, 'عبد').replace(/[\u0621-\u065F\u0670\u0671\u0640]+/g, (word) => {
    const w = plain(word);
    if (KEYS.has(w)) return KEYS.get(w);
    guessed.push(word);
    if (w.startsWith('عبدال') && w.length > 6) return `Abdul${spell(w.slice(5))}`;
    if (w.startsWith('ال') && w.length > 3) { const rest = w.slice(2); return `Al${KEYS.get(rest)?.toLowerCase() ?? spell(rest)}`; }
    return cap(spell(w));
  });
  return { text, guessed };
}
