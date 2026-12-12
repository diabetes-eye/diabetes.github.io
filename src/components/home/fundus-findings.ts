export type FundusFinding = {
  id: string;
  kind: 'disc' | 'macula' | 'hemorrhage' | 'exudate';
  color: string;
  x: number;
  y: number;
  r: number;
  /** Callout anchor as % of the fundus stage. */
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
    r: 2.6,
    labelX: 18,
    labelY: 16,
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
    color: '#e36a4e',
    x: 48,
    y: 38,
    r: 1.7,
    labelX: 48,
    labelY: 12,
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
    color: '#e36a4e',
    x: 55,
    y: 58,
    r: 1.7,
    labelX: 78,
    labelY: 78,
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
    color: '#e36a4e',
    x: 40,
    y: 62,
    r: 1.7,
    labelX: 18,
    labelY: 82,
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
    r: 2.4,
    labelX: 62,
    labelY: 90,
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
    color: '#f0c14d',
    x: 68,
    y: 46,
    r: 1.9,
    labelX: 72,
    labelY: 18,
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
    color: '#f0c14d',
    x: 72,
    y: 54,
    r: 1.9,
    labelX: 78,
    labelY: 40,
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
