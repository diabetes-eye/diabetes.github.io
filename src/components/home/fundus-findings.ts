export type FundusFinding = {
  id: string;
  kind: 'disc' | 'macula' | 'hemorrhage' | 'exudate';
  color: string;
  x: number;
  y: number;
  r: number;
  /** Label pill anchor (viewBox coords). */
  labelX: number;
  labelY: number;
  label: [string, string];
  category: [string, string];
  description: [string, string];
  next: [string, string];
};

/** Positions tuned for public/brand/fundus-referable.jpg (disc left, macula right-center). */
export const fundusFindings: FundusFinding[] = [
  {
    id: 'disc',
    kind: 'disc',
    color: '#7ac5ac',
    x: 28,
    y: 48,
    r: 2.4,
    labelX: 14,
    labelY: 18,
    label: ['Optic disc', 'دیسک بینایی'],
    category: ['Landmark', 'نشانه‌شناسی'],
    description: [
      'Bright optic nerve head in this synthetic left-eye view. A useful orientation landmark, not a disease finding by itself.',
      'سر عصب بینایی روشن در این نمای ساختگی چشم چپ. نقطه جهت‌یابی مفید است، نه به‌تنهایی یک یافته بیماری.',
    ],
    next: [
      'Use as orientation while reviewing surrounding retina.',
      'برای جهت‌یابی هنگام بررسی شبکیه اطراف استفاده کنید.',
    ],
  },
  {
    id: 'h1',
    kind: 'hemorrhage',
    color: '#c2543a',
    x: 48,
    y: 38,
    r: 1.5,
    labelX: 48,
    labelY: 14,
    label: ['Dot hemorrhage', 'خونریزی نقطه‌ای'],
    category: ['Vascular finding', 'یافته عروقی'],
    description: [
      'Illustrative microaneurysm / dot hemorrhage. Referable screening looks for patterns like this across the retina.',
      'میکروآنوریسم / خونریزی نقطه‌ای نمونه. غربالگری ارجاع‌پذیر به‌دنبال چنین الگوهایی در شبکیه است.',
    ],
    next: [
      'Correlate with other hemorrhages before a referral decision.',
      'پیش از تصمیم ارجاع با سایر خونریزی‌ها تطبیق دهید.',
    ],
  },
  {
    id: 'h2',
    kind: 'hemorrhage',
    color: '#c2543a',
    x: 55,
    y: 58,
    r: 1.5,
    labelX: 78,
    labelY: 72,
    label: ['Blot hemorrhage', 'خونریزی لکه‌ای'],
    category: ['Vascular finding', 'یافته عروقی'],
    description: [
      'A second illustrative hemorrhage marker in the inferior field of this synthetic case.',
      'نشانه خونریزی نمونه دوم در میدان تحتانی این مورد ساختگی.',
    ],
    next: [
      'Count and distribute findings; do not grade from a single spot.',
      'یافته‌ها را بشمارید و پخش کنید؛ از یک نقطه درجه ندهید.',
    ],
  },
  {
    id: 'h3',
    kind: 'hemorrhage',
    color: '#c2543a',
    x: 40,
    y: 62,
    r: 1.5,
    labelX: 18,
    labelY: 78,
    label: ['Dot hemorrhage', 'خونریزی نقطه‌ای'],
    category: ['Vascular finding', 'یافته عروقی'],
    description: [
      'Additional illustrative red-dot finding. Density and location matter for human review.',
      'یافته نقطه قرمز نمونه بیشتر. تراکم و محل برای بازبینی انسانی مهم است.',
    ],
    next: [
      'Keep the clinician review card open while inspecting markers.',
      'هنگام بررسی نشانه‌ها کارت بازبینی پزشک را باز نگه دارید.',
    ],
  },
  {
    id: 'macula',
    kind: 'macula',
    color: '#6aa8c9',
    x: 62,
    y: 50,
    r: 2.2,
    labelX: 62,
    labelY: 88,
    label: ['Macula', 'ماکولا'],
    category: ['Landmark', 'نشانه‌شناسی'],
    description: [
      'Central macular region. Nearby exudates in this synthetic example raise concern for vision-threatening disease.',
      'ناحیه مرکزی ماکولا. اگزوداهای نزدیک در این نمونه ساختگی نگرانی بیماری تهدیدکننده بینایی را مطرح می‌کند.',
    ],
    next: [
      'Prioritise macular neighbourhood when deciding referral urgency.',
      'هنگام تصمیم فوریت ارجاع، همسایگی ماکولا را اولویت دهید.',
    ],
  },
  {
    id: 'e1',
    kind: 'exudate',
    color: '#e8c14a',
    x: 68,
    y: 46,
    r: 1.7,
    labelX: 86,
    labelY: 28,
    label: ['Hard exudate', 'اگزودای سخت'],
    category: ['Leakage finding', 'یافته نشت'],
    description: [
      'Yellowish hard exudates near the macula in this educational illustration — a classic referable pattern cue.',
      'اگزودای سخت زردرنگ نزدیک ماکولا در این تصویرسازی آموزشی — نشانه کلاسیک الگوی ارجاع‌پذیر.',
    ],
    next: [
      'Route to clinician review for a referral decision.',
      'برای تصمیم ارجاع به بازبینی پزشک بفرستید.',
    ],
  },
  {
    id: 'e2',
    kind: 'exudate',
    color: '#e8c14a',
    x: 72,
    y: 54,
    r: 1.7,
    labelX: 88,
    labelY: 54,
    label: ['Hard exudate', 'اگزودای سخت'],
    category: ['Leakage finding', 'یافته نشت'],
    description: [
      'Clustered exudates reinforce macular involvement in the synthetic referable sample.',
      'اگزوداهای خوشه‌ای درگیری ماکولا را در نمونه ارجاع‌پذیر ساختگی تقویت می‌کنند.',
    ],
    next: [
      'Document macular involvement in the encounter note.',
      'درگیری ماکولا را در یادداشت ویزیت ثبت کنید.',
    ],
  },
];
