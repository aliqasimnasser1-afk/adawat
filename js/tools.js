// سجل الأدوات: كل أداة لها سطر هنا ومجلد في tools/. بعد أي تعديل شغّل: npm run build
export const CATEGORIES = [
  { id: 'text', name: 'النصوص' },
  { id: 'calc', name: 'الحاسبات والتواريخ' },
  { id: 'image', name: 'الصور' },
  { id: 'pdf', name: 'ملفات PDF' },
  { id: 'misc', name: 'أدوات تقنية' },
];

export const TOOLS = [
  { slug: 'word-counter', cat: 'text', mark: 'كلمة', name: 'عداد الكلمات', desc: 'عدد الكلمات والحروف والجمل ووقت القراءة.', keys: 'حساب احرف word count' },
  { slug: 'remove-tashkeel', cat: 'text', mark: 'عَ ع', name: 'إزالة التشكيل', desc: 'حذف الحركات والتطويل من النص العربي.', keys: 'حركات فتحة ضمة كسرة تنوين diacritics' },
];
