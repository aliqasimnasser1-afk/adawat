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
  { slug: 'clean-text', cat: 'text', mark: 'نص', name: 'تنظيف النص', desc: 'إزالة المسافات الزائدة والأسطر الفارغة والرموز المخفية.', keys: 'مسافات فراغات روابط ايموجي clean' },
  { slug: 'arabic-digits', cat: 'text', mark: '٣ 3', name: 'تحويل الأرقام', desc: 'التبديل بين الأرقام ٠١٢٣ و0123 داخل أي نص.', keys: 'هندية عربية انجليزية فارسية digits' },
  { slug: 'sort-lines', cat: 'text', mark: 'أ ي', name: 'ترتيب الأسطر', desc: 'ترتيب القوائم أبجديًا وحذف الأسطر المكررة.', keys: 'فرز تكرار قائمة sort duplicate' },
  { slug: 'text-diff', cat: 'text', mark: 'أ ≠ ب', name: 'مقارنة نصين', desc: 'إظهار الكلمات المضافة والمحذوفة بين نسختين.', keys: 'فرق اختلاف diff compare' },
  { slug: 'number-to-words', cat: 'text', mark: 'مئة', name: 'تفقيط الأرقام', desc: 'كتابة المبالغ بالحروف للشيكات والفواتير.', keys: 'كتابة رقم حروف شيك ريال tafqit' },
  { slug: 'vat', cat: 'calc', mark: '15%', name: 'ضريبة القيمة المضافة', desc: 'إضافة الضريبة إلى السعر أو استخراجها منه.', keys: 'فاتورة vat tax زكاة' },
  { slug: 'percentage', cat: 'calc', mark: '%', name: 'النسبة المئوية', desc: 'حساب نسبة من رقم، أو نسبة التغير بين رقمين.', keys: 'بالمئة زيادة نقص percent' },
  { slug: 'discount', cat: 'calc', mark: '−30%', name: 'حاسبة الخصم', desc: 'السعر بعد الخصم وبعد الخصم الإضافي.', keys: 'تخفيض عرض كوبون discount sale' },
  { slug: 'installments', cat: 'calc', mark: '12×', name: 'حاسبة الأقساط', desc: 'القسط الشهري وإجمالي التكلفة لأي تمويل.', keys: 'قرض تمويل ربح قسط loan' },
  { slug: 'age', cat: 'calc', mark: 'عمر', name: 'حساب العمر', desc: 'عمرك بالميلادي والهجري وموعد ميلادك القادم.', keys: 'ميلاد سن age birthday' },
  { slug: 'date-diff', cat: 'calc', mark: '7 أيام', name: 'الفرق بين تاريخين', desc: 'عدد الأيام والأسابيع وأيام العمل بين تاريخين.', keys: 'مدة ايام عمل days between' },
  { slug: 'hijri', cat: 'calc', mark: 'هـ م', name: 'تحويل هجري وميلادي', desc: 'تحويل التاريخ في الاتجاهين حسب تقويم أم القرى.', keys: 'تقويم ام القرى hijri gregorian' },
  { slug: 'unit-converter', cat: 'calc', mark: 'كم', name: 'تحويل الوحدات', desc: 'الطول والوزن والحرارة والمساحة والحجم والسرعة والبيانات.', keys: 'متر قدم كيلو رطل ميل units' },
  { slug: 'bmi', cat: 'calc', mark: 'كجم', name: 'مؤشر كتلة الجسم', desc: 'المؤشر ونطاق الوزن المناسب لطولك.', keys: 'وزن طول سمنة bmi' },
  { slug: 'image-compress', cat: 'image', mark: 'KB', name: 'ضغط الصور', desc: 'تصغير حجم عدة صور مع اختيار الجودة.', keys: 'تقليل حجم compress jpg' },
  { slug: 'image-resize', cat: 'image', mark: 'px', name: 'تغيير مقاس الصور', desc: 'تغيير العرض والارتفاع مع الحفاظ على التناسب.', keys: 'ابعاد تصغير تكبير resize' },
  { slug: 'image-convert', cat: 'image', mark: 'JPG', name: 'تحويل صيغة الصور', desc: 'التحويل بين JPG وPNG وWebP.', keys: 'صيغة convert png webp' },
  { slug: 'image-crop', cat: 'image', mark: '1:1', name: 'قص الصور', desc: 'قص حر أو بنسب جاهزة للستوري والمنشورات.', keys: 'اقتصاص انستقرام crop' },
  { slug: 'images-to-pdf', cat: 'pdf', mark: 'صور', name: 'الصور إلى PDF', desc: 'جمع عدة صور في ملف PDF واحد.', keys: 'تحويل مسح مستند jpg to pdf' },
  { slug: 'pdf-merge', cat: 'pdf', mark: '1+1', name: 'دمج PDF', desc: 'جمع عدة ملفات في ملف واحد بالترتيب الذي تختاره.', keys: 'توحيد ضم merge' },
  { slug: 'pdf-extract', cat: 'pdf', mark: '1-3', name: 'استخراج صفحات PDF', desc: 'حفظ صفحات محددة في ملف جديد.', keys: 'تقسيم فصل حذف split extract' },
];
