export const WHATSAPP_NUMBER = "966566530299";
export const PHONE = "0566530299";
export const EMAIL = "info@bawazirsteel.com";
export const waLink = (text?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const img = (file: string) => `${import.meta.env.BASE_URL}images/${file}`;

export type CategoryId = "structural" | "tubes" | "angles" | "sheets" | "hangar" | "machines";

export interface Category {
  id: CategoryId;
  name: string;
  en: string;
  code: string;
  image: string;
  blurb: string;
}

export interface SpecVariant {
  size: string;
  thickness: string;
  length: string;
  weight: string;
}

export interface Product {
  slug: string;
  name: string;
  en: string;
  category: CategoryId;
  image: string;
  summary: string;
  description: string;
  standard: string;
  grade: string;
  highlights: string[];
  applications: string[];
  variants: SpecVariant[];
  variantLabel: string;
}

export const categories: Category[] = [
  { id: "structural", name: "الكمرات والحديد الهيكلي", en: "Structural Steel", code: "S-01", image: "ibeam.jpg", blurb: "كمرات I و H وقنوات U للهياكل الإنشائية والجسور والمستودعات." },
  { id: "tubes", name: "التيوبات والمواسير", en: "Tubes & Pipes", code: "T-02", image: "tube.jpg", blurb: "تيوبات مربعة ومستطيلة ومواسير دائرية بسماكات دقيقة." },
  { id: "angles", name: "الزوايا والمبسطات", en: "Angles & Flats", code: "A-03", image: "angle.jpg", blurb: "زوايا متساوية ومبسطات للتدعيم والإطارات والتثبيت." },
  { id: "sheets", name: "الصاج والكويلات", en: "Sheets & Coils", code: "C-04", image: "coil-galv.jpg", blurb: "صاج مجلفن وكويلات مجلفنة ومدهونة وشينكو مضلع." },
  { id: "hangar", name: "ديكورات ومستلزمات الهناجر", en: "Hangar Trims", code: "H-05", image: "hangar.jpg", blurb: "ديكورات وزوايا إنهاء ومزاريب مصنّعة حسب المقاس." },
  { id: "machines", name: "الآلات والمكائن الصناعية", en: "Machinery", code: "M-06", image: "shear.jpg", blurb: "مكائن قص وثني ولحام ولف لورش التصنيع المعدني." },
];

export const products: Product[] = [
  {
    slug: "i-beam", name: "كمرة حديد I-Beam", en: "I-Beam (IPE)", category: "structural", image: "ibeam.jpg",
    summary: "كمرات IPE بمقاطع أوروبية للأسقف والجسور والهياكل الخفيفة.",
    description: "كمرة حديد بمقطع على شكل حرف I بأجنحة متوازية ونسبة مثالية بين الوزن والقوة، مناسبة للأحمال الانحنائية في الأسقف والبحور المتوسطة.",
    standard: "EN 10025 / DIN 1025-5", grade: "S275JR",
    highlights: ["مقاطع من 100 حتى 400 مم", "طول قياسي 12 متر", "قص حسب الطلب"],
    applications: ["أسقف المستودعات", "الميزانين", "الجسور الخفيفة", "إطارات المكائن"],
    variantLabel: "مقاس المقطع",
    variants: [
      { size: "IPE 100", thickness: "4.1 / 5.7 مم", length: "12 م", weight: "8.1 كجم/م" },
      { size: "IPE 160", thickness: "5.0 / 7.4 مم", length: "12 م", weight: "15.8 كجم/م" },
      { size: "IPE 200", thickness: "5.6 / 8.5 مم", length: "12 م", weight: "22.4 كجم/م" },
      { size: "IPE 300", thickness: "7.1 / 10.7 مم", length: "12 م", weight: "42.2 كجم/م" },
      { size: "IPE 400", thickness: "8.6 / 13.5 مم", length: "12 م", weight: "66.3 كجم/م" },
    ],
  },
  {
    slug: "h-beam", name: "كمرة حديد H-Beam", en: "H-Beam (HEA/HEB)", category: "structural", image: "hbeam.jpg",
    summary: "كمرات عريضة الأجنحة للأعمدة والأحمال الثقيلة.",
    description: "مقطع H بأجنحة عريضة يمنح مقاومة عالية للضغط والانبعاج، الخيار الأول للأعمدة الرئيسية والهياكل الصناعية الثقيلة.",
    standard: "EN 10025 / DIN 1025-2", grade: "S355JR",
    highlights: ["HEA و HEB", "أحمال محورية عالية", "شهادات مصنع مرفقة"],
    applications: ["أعمدة المصانع", "الرافعات العلوية", "المباني متعددة الطوابق", "قواعد المعدات"],
    variantLabel: "مقاس المقطع",
    variants: [
      { size: "HEA 120", thickness: "5.0 / 8.0 مم", length: "12 م", weight: "19.9 كجم/م" },
      { size: "HEA 200", thickness: "6.5 / 10.0 مم", length: "12 م", weight: "42.3 كجم/م" },
      { size: "HEB 200", thickness: "9.0 / 15.0 مم", length: "12 م", weight: "61.3 كجم/م" },
      { size: "HEB 300", thickness: "11.0 / 19.0 مم", length: "12 م", weight: "117 كجم/م" },
    ],
  },
  {
    slug: "u-channel", name: "قناة حديد U-Channel", en: "U-Channel (UPN)", category: "structural", image: "channel.jpg",
    summary: "قنوات UPN للمدادات والإطارات والشاسيهات.",
    description: "مقطع على شكل حرف U بظهر مستوٍ يسهل تثبيته ولحامه، يستخدم في المدادات الثانوية وإطارات الأبواب الصناعية وشاسيهات المقطورات.",
    standard: "DIN 1026-1", grade: "S235JR",
    highlights: ["من 80 حتى 300 مم", "ظهر مستوٍ للتثبيت", "تخريم حسب المخطط"],
    applications: ["المدادات الثانوية", "شاسيهات المقطورات", "إطارات الأبواب", "السلالم المعدنية"],
    variantLabel: "مقاس المقطع",
    variants: [
      { size: "UPN 80", thickness: "6.0 / 8.0 مم", length: "12 م", weight: "8.6 كجم/م" },
      { size: "UPN 120", thickness: "7.0 / 9.0 مم", length: "12 م", weight: "13.4 كجم/م" },
      { size: "UPN 160", thickness: "7.5 / 10.5 مم", length: "12 م", weight: "18.8 كجم/م" },
      { size: "UPN 200", thickness: "8.5 / 11.5 مم", length: "12 م", weight: "25.3 كجم/م" },
    ],
  },
  {
    slug: "steel-tube", name: "تيوبات مربعة ومستطيلة", en: "Steel Tube (SHS/RHS)", category: "tubes", image: "tube.jpg",
    summary: "تيوبات أسود ومجلفن للمظلات والأسوار والهياكل الخفيفة.",
    description: "قطاعات مجوفة مربعة ومستطيلة ملحومة طوليًا، توفر صلابة عالية بوزن منخفض وتشطيب نظيف مناسب للأعمال الظاهرة.",
    standard: "ASTM A500 / EN 10219", grade: "Grade B",
    highlights: ["أسود ومجلفن", "سماكات 1.2 – 6 مم", "طول 6 م"],
    applications: ["المظلات والسواتر", "الأسوار والبوابات", "الأثاث المعدني", "هياكل اللوحات"],
    variantLabel: "المقاس",
    variants: [
      { size: "20×20", thickness: "1.5 مم", length: "6 م", weight: "0.85 كجم/م" },
      { size: "40×40", thickness: "2.0 مم", length: "6 م", weight: "2.31 كجم/م" },
      { size: "50×100", thickness: "3.0 مم", length: "6 م", weight: "6.71 كجم/م" },
      { size: "100×100", thickness: "4.0 مم", length: "6 م", weight: "11.73 كجم/م" },
      { size: "100×200", thickness: "6.0 مم", length: "6 م", weight: "26.39 كجم/م" },
    ],
  },
  {
    slug: "steel-pipe", name: "مواسير حديد دائرية", en: "Steel Pipe", category: "tubes", image: "pipe.jpg",
    summary: "مواسير سوداء ومجلفنة للتمديدات والسقالات والأعمدة.",
    description: "مواسير دائرية ملحومة بأقطار من نصف بوصة حتى 8 بوصة، مناسبة لخطوط المياه غير الصالحة للشرب والسقالات والأعمدة الإنشائية الخفيفة.",
    standard: "ASTM A53 / BS 1387", grade: "Grade A",
    highlights: ["من 1/2 حتى 8 بوصة", "أطراف سادة أو مسننة", "مجلفن بالغمس الساخن"],
    applications: ["السقالات", "خطوط الحريق", "أعمدة الإنارة", "الدرابزين"],
    variantLabel: "القطر",
    variants: [
      { size: "1/2 بوصة", thickness: "2.65 مم", length: "6 م", weight: "1.22 كجم/م" },
      { size: "1 بوصة", thickness: "3.25 مم", length: "6 م", weight: "2.41 كجم/م" },
      { size: "2 بوصة", thickness: "3.65 مم", length: "6 م", weight: "5.10 كجم/م" },
      { size: "4 بوصة", thickness: "4.85 مم", length: "6 م", weight: "13.4 كجم/م" },
      { size: "6 بوصة", thickness: "5.40 مم", length: "6 م", weight: "22.6 كجم/م" },
    ],
  },
  {
    slug: "steel-angle", name: "زوايا حديد متساوية", en: "Equal Steel Angle", category: "angles", image: "angle.jpg",
    summary: "زوايا L متساوية الأضلاع للتدعيم والإطارات والأبراج.",
    description: "زوايا مدرفلة على الساخن بأضلاع متساوية وحواف حادة، تستخدم للتدعيم القطري والإطارات وأبراج الاتصالات ورفوف التخزين.",
    standard: "EN 10056-1", grade: "S275JR",
    highlights: ["من 25 حتى 150 مم", "مدرفلة على الساخن", "تخريم وقص بالمقاس"],
    applications: ["التدعيم القطري", "أبراج الاتصالات", "رفوف التخزين", "حلوق الأبواب"],
    variantLabel: "المقاس",
    variants: [
      { size: "25×25", thickness: "3 مم", length: "6 م", weight: "1.12 كجم/م" },
      { size: "40×40", thickness: "4 مم", length: "6 م", weight: "2.42 كجم/م" },
      { size: "50×50", thickness: "5 مم", length: "6 م", weight: "3.77 كجم/م" },
      { size: "75×75", thickness: "6 مم", length: "6 م", weight: "6.85 كجم/م" },
      { size: "100×100", thickness: "10 مم", length: "6 م", weight: "15.0 كجم/م" },
    ],
  },
  {
    slug: "flat-bar", name: "مبسطات حديد", en: "Flat Bar", category: "angles", image: "angle.jpg",
    summary: "مبسطات حديد بعروض وسماكات متعددة للتثبيت والتصنيع.",
    description: "قضبان مسطحة مدرفلة بحواف مربعة، أساسية لأعمال الكانات وقواعد التثبيت والأعمال الحرفية والدرابزين.",
    standard: "EN 10058", grade: "S235JR",
    highlights: ["عرض 20 – 150 مم", "سماكة 3 – 20 مم", "تشريح من الألواح"],
    applications: ["قواعد التثبيت", "الدرابزين", "الكانات والأقواس", "أعمال الحدادة الفنية"],
    variantLabel: "العرض × السماكة",
    variants: [
      { size: "25×3", thickness: "3 مم", length: "6 م", weight: "0.59 كجم/م" },
      { size: "40×5", thickness: "5 مم", length: "6 م", weight: "1.57 كجم/م" },
      { size: "50×6", thickness: "6 مم", length: "6 م", weight: "2.36 كجم/م" },
      { size: "100×10", thickness: "10 مم", length: "6 م", weight: "7.85 كجم/م" },
    ],
  },
  {
    slug: "galvanized-sheet", name: "صاج مجلفن", en: "Galvanized Sheet", category: "sheets", image: "galv-sheet.jpg",
    summary: "ألواح صاج مجلفنة مقاومة للصدأ للتكييف والتغليف.",
    description: "ألواح فولاذية مطلية بطبقة زنك بالغمس الساخن لحماية طويلة الأمد في مناخ جدة الساحلي الرطب، مثالية لمجاري التكييف والتغليف.",
    standard: "ASTM A653 / EN 10346", grade: "DX51D + Z120",
    highlights: ["طلاء زنك Z120 – Z275", "سماكة 0.4 – 3 مم", "قص بالمقاس"],
    applications: ["مجاري التكييف", "تغليف الجدران", "الصناديق الكهربائية", "الأبواب المعدنية"],
    variantLabel: "السماكة",
    variants: [
      { size: "1000×2000", thickness: "0.5 مم", length: "2 م", weight: "7.85 كجم/لوح" },
      { size: "1220×2440", thickness: "0.8 مم", length: "2.44 م", weight: "18.7 كجم/لوح" },
      { size: "1220×2440", thickness: "1.2 مم", length: "2.44 م", weight: "28.0 كجم/لوح" },
      { size: "1250×2500", thickness: "2.0 مم", length: "2.5 م", weight: "49.1 كجم/لوح" },
    ],
  },
  {
    slug: "galvanized-coil", name: "كويلات مجلفنة", en: "Galvanized Coil (GI)", category: "sheets", image: "coil-galv.jpg",
    summary: "كويلات GI لمصانع التشكيل وخطوط الإنتاج.",
    description: "لفائف صاج مجلفن بأوزان قياسية تغذي خطوط التضليع والتشكيل، مع إمكانية التشريح إلى شرائح بعروض مخصصة في ورشتنا.",
    standard: "JIS G3302 / ASTM A653", grade: "SGCC",
    highlights: ["وزن 3 – 8 طن", "عرض 914 – 1250 مم", "تشريح لشرائح"],
    applications: ["خطوط التضليع", "تصنيع البروفيلات", "الأنابيب الملحومة", "القنوات الكهربائية"],
    variantLabel: "السماكة / الجيج",
    variants: [
      { size: "عرض 1000 مم", thickness: "0.40 مم (جيج 28)", length: "لفة", weight: "3 – 5 طن" },
      { size: "عرض 1220 مم", thickness: "0.60 مم (جيج 24)", length: "لفة", weight: "4 – 6 طن" },
      { size: "عرض 1220 مم", thickness: "0.90 مم (جيج 20)", length: "لفة", weight: "5 – 7 طن" },
      { size: "عرض 1250 مم", thickness: "1.50 مم (جيج 16)", length: "لفة", weight: "6 – 8 طن" },
    ],
  },
  {
    slug: "painted-coil", name: "كويلات مدهونة", en: "Pre-Painted Coil (PPGI)", category: "sheets", image: "coil-painted.jpg",
    summary: "كويلات مدهونة مسبقًا بألوان RAL للأسقف والواجهات.",
    description: "صاج مجلفن مطلي بطبقات بوليستر مقاومة للأشعة فوق البنفسجية، بألوان RAL القياسية لواجهات الهناجر والأسقف.",
    standard: "EN 10169 / ASTM A755", grade: "PPGI – PE 25µm",
    highlights: ["ألوان RAL متعددة", "مقاومة UV", "ضمان لون"],
    applications: ["أسقف الهناجر", "الواجهات", "الأبواب الجرارة", "الكرفانات"],
    variantLabel: "السماكة واللون",
    variants: [
      { size: "RAL 9002 أبيض", thickness: "0.40 مم", length: "لفة", weight: "3 – 5 طن" },
      { size: "RAL 3009 أحمر أكسيد", thickness: "0.50 مم", length: "لفة", weight: "4 – 6 طن" },
      { size: "RAL 5012 أزرق", thickness: "0.50 مم", length: "لفة", weight: "4 – 6 طن" },
      { size: "RAL 1015 بيج", thickness: "0.60 مم", length: "لفة", weight: "5 – 7 طن" },
    ],
  },
  {
    slug: "corrugated-sheet", name: "صاج شينكو مضلع", en: "Corrugated Roofing Sheet", category: "sheets", image: "corrugated.jpg",
    summary: "صاج مضلع شبه منحرف للأسقف والأسوار المؤقتة.",
    description: "ألواح مضلعة بتضليع شبه منحرف تُنتج في ورشتنا بأطوال مخصصة حتى 12 متر، لأسقف المستودعات والسواتر والأسوار المؤقتة.",
    standard: "EN 14782", grade: "G550 AZ150",
    highlights: ["أطوال حسب الطلب", "مجلفن أو مدهون", "تضليع في الورشة"],
    applications: ["أسقف المستودعات", "أسوار المشاريع", "المظلات", "الملاحق الإنشائية"],
    variantLabel: "السماكة",
    variants: [
      { size: "عرض فعّال 1000 مم", thickness: "0.35 مم", length: "حتى 12 م", weight: "3.2 كجم/م" },
      { size: "عرض فعّال 1000 مم", thickness: "0.45 مم", length: "حتى 12 م", weight: "4.1 كجم/م" },
      { size: "عرض فعّال 1000 مم", thickness: "0.50 مم", length: "حتى 12 م", weight: "4.6 كجم/م" },
    ],
  },
  {
    slug: "hangar-decoration", name: "ديكورات ومزاريب الهناجر", en: "Hangar Trims & Gutters", category: "hangar", image: "hangar.jpg",
    summary: "زوايا إنهاء وفلاشنج ومزاريب مثنية بالمقاس.",
    description: "قطع إنهاء معدنية تُثنى على مكائن CNC حسب مخطط المشروع: زوايا أركان، كابات سقف، فلاشنج نوافذ، ومزاريب لتصريف الأمطار.",
    standard: "تصنيع حسب المخطط", grade: "GI / PPGI",
    highlights: ["ثني CNC دقيق", "مطابقة لون الواجهة", "أطوال حتى 6 م"],
    applications: ["كابات الأسقف", "زوايا الأركان", "المزاريب", "فلاشنج الأبواب"],
    variantLabel: "نوع القطعة",
    variants: [
      { size: "زاوية ركن 100×100", thickness: "0.5 مم", length: "3 م", weight: "1.6 كجم/قطعة" },
      { size: "كاب سقف 400 مم", thickness: "0.5 مم", length: "3 م", weight: "4.7 كجم/قطعة" },
      { size: "مزراب 150 مم", thickness: "0.7 مم", length: "6 م", weight: "14.8 كجم/قطعة" },
    ],
  },
  {
    slug: "shearing-machine", name: "مكينة القص الهيدروليكية", en: "Hydraulic Shearing Machine", category: "machines", image: "shear.jpg",
    summary: "مقص مقصلة هيدروليكي لقص الصاج بدقة عالية.",
    description: "مكينة قص مقصلة بتحكم رقمي وعمق خلفي آلي، لقص الألواح حتى 13 مم بخط نظيف بدون تشوه.",
    standard: "CE / ISO 9001", grade: "QC11K",
    highlights: ["تحكم رقمي NC", "زاوية قص متغيرة", "ضمان وصيانة"],
    applications: ["ورش الحدادة", "مصانع التكييف", "خطوط التصنيع", "مراكز الخدمة"],
    variantLabel: "سعة القص",
    variants: [
      { size: "6×2500", thickness: "حتى 6 مم", length: "2.5 م", weight: "5.8 طن" },
      { size: "8×3200", thickness: "حتى 8 مم", length: "3.2 م", weight: "8.4 طن" },
      { size: "13×3200", thickness: "حتى 13 مم", length: "3.2 م", weight: "13.5 طن" },
    ],
  },
  {
    slug: "press-brake", name: "مكينة الثني CNC", en: "CNC Press Brake", category: "machines", image: "bending.jpg",
    summary: "مكبس ثني هيدروليكي بمحاور CNC للثني المتكرر.",
    description: "مكينة ثني بمحاور تحكم متعددة لإنتاج زوايا دقيقة ومتكررة، مثالية لديكورات الهناجر والصناديق والقطع المعمارية.",
    standard: "CE / ISO 9001", grade: "WE67K",
    highlights: ["محاور Y1/Y2/X", "مكتبة قوالب", "دقة ±0.1 مم"],
    applications: ["ديكورات الهناجر", "الكبائن الكهربائية", "الأثاث المعدني", "قطع السيارات"],
    variantLabel: "القوة × الطول",
    variants: [
      { size: "63 طن × 2500", thickness: "حتى 4 مم", length: "2.5 م", weight: "4.6 طن" },
      { size: "100 طن × 3200", thickness: "حتى 6 مم", length: "3.2 م", weight: "7.2 طن" },
      { size: "160 طن × 4000", thickness: "حتى 8 مم", length: "4 م", weight: "11.0 طن" },
    ],
  },
  {
    slug: "welding-machine", name: "مكينة اللحام", en: "Welding Machine", category: "machines", image: "welding.jpg",
    summary: "مكائن لحام MIG و ARC إنفرتر للورش والمواقع.",
    description: "مكائن لحام إنفرتر صناعية بدورة تشغيل عالية تتحمل حرارة الصيف السعودي، لأعمال الهياكل والتصنيع اليومي.",
    standard: "IEC 60974-1", grade: "Inverter IGBT",
    highlights: ["MIG / MMA", "دورة تشغيل 60%", "قطع غيار متوفرة"],
    applications: ["لحام الهياكل", "ورش الحدادة", "الصيانة الميدانية", "خطوط الإنتاج"],
    variantLabel: "التيار",
    variants: [
      { size: "ARC 250A", thickness: "حتى 6 مم", length: "—", weight: "11 كجم" },
      { size: "MIG 350A", thickness: "حتى 12 مم", length: "—", weight: "38 كجم" },
      { size: "MIG 500A", thickness: "حتى 20 مم", length: "—", weight: "62 كجم" },
    ],
  },
  {
    slug: "rolling-machine", name: "مكينة اللف", en: "Plate Rolling Machine", category: "machines", image: "rolling.jpg",
    summary: "مكينة لف ثلاثية الدرافيل لتقويس الألواح.",
    description: "مكينة لف بثلاث درافيل هيدروليكية لتشكيل الألواح إلى أسطوانات ومخاريط للخزانات والمداخن والقنوات الدائرية.",
    standard: "CE", grade: "W11",
    highlights: ["3 درافيل", "تقويس مسبق", "تحكم هيدروليكي"],
    applications: ["الخزانات", "المداخن", "مجاري الهواء الدائرية", "الأعمدة المقوسة"],
    variantLabel: "السعة",
    variants: [
      { size: "6×2000", thickness: "حتى 6 مم", length: "2 م", weight: "3.9 طن" },
      { size: "12×2500", thickness: "حتى 12 مم", length: "2.5 م", weight: "8.7 طن" },
    ],
  },
];

export const workshopServices = [
  { name: "القص", en: "Cutting", desc: "قص الألواح والكمرات بالمقصلة والمنشار بأطوال دقيقة." },
  { name: "الثني", en: "Bending", desc: "ثني CNC للزوايا والديكورات والقطع المعمارية." },
  { name: "التضليع", en: "Corrugating", desc: "تضليع الصاج بأطوال مخصصة حتى 12 متر." },
  { name: "التخريم", en: "Punching", desc: "تخريم الكمرات والزوايا وفق المخططات الإنشائية." },
  { name: "التشريح", en: "Slitting", desc: "تشريح الكويلات إلى شرائح بعروض محددة." },
  { name: "اللف", en: "Rolling", desc: "لف الألواح إلى أسطوانات ومقاطع مقوسة." },
];

export const HOURS = [
  { day: "الأحد – الخميس", time: "8:00 ص – 5:00 م", open: true },
  { day: "الجمعة والسبت", time: "مغلق", open: false },
];

export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id)!;
