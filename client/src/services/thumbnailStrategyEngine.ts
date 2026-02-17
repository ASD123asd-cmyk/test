type CategoryKey = 'educational' | 'informational' | 'storytelling' | 'religious' | 'motivational' | 'finance' | 'tech' | 'documentary' | 'warning' | 'comparison' | 'list_based';
type IntentKey = 'transformation' | 'curiosity' | 'authority' | 'fear' | 'reward' | 'urgency' | 'proof' | 'comparison';
type AudienceType = 'seeker' | 'feeler';
type CompetitionLevel = 'low' | 'medium' | 'high';

interface StyleFamily {
  name: string;
  styles: string[];
}

interface StyleSelection {
  detected_category: CategoryKey;
  dominant_intent: IntentKey;
  selected_family: string;
  selected_style: string;
  reason: string;
}

export interface ThumbnailStrategy {
  niche_category: string;
  audience_type: AudienceType;
  competition_level: CompetitionLevel;
  emotional_trigger: string;
  emotional_intensity: number;
  composition_rule: string;
  primary_element: string;
  secondary_element: string;
  text_strategy: string;
  color_strategy: string;
  branding_marker: string;
  visual_hierarchy: string;
  psychological_hook: string;
  style_selection: StyleSelection;
}

export interface CTRDiagnosis {
  action: 'increase_intensity' | 'reduce_exaggeration' | 'maintain';
  adjustments: string[];
}


const MODULE_1_KEYWORDS: Record<CategoryKey, string[]> = {
  educational:   ['tutorial', 'how to', 'learn', 'course', 'explain', 'guide', 'tips', 'lesson', 'teach', 'education', 'school', 'study', 'تعليم', 'درس', 'شرح', 'كيف', 'تعلم', 'دورة'],
  informational: ['facts', 'info', 'news', 'report', 'analysis', 'research', 'data', 'statistics', 'حقائق', 'معلومات', 'أخبار', 'تقرير', 'تحليل', 'بحث', 'إحصائيات'],
  storytelling:  ['story', 'storytime', 'true story', 'experience', 'happened', 'life', 'drama', 'قصة', 'حكاية', 'تجربة', 'حصل', 'رواية'],
  religious:     ['quran', 'bible', 'islam', 'christian', 'faith', 'prayer', 'god', 'allah', 'church', 'mosque', 'spiritual', 'قرآن', 'إسلام', 'دين', 'صلاة', 'الله', 'إيمان', 'مسجد', 'روحاني', 'حديث', 'سنة'],
  motivational:  ['motivation', 'inspire', 'success', 'mindset', 'discipline', 'growth', 'self', 'improve', 'habit', 'تحفيز', 'نجاح', 'إلهام', 'انضباط', 'تطوير', 'عادات', 'ذات', 'بناء الذات', 'عقلية'],
  finance:       ['money', 'finance', 'invest', 'crypto', 'stock', 'income', 'profit', 'business', 'مال', 'استثمار', 'ربح', 'تجارة', 'أموال', 'دخل', 'أسهم'],
  tech:          ['tech', 'review', 'unboxing', 'gadget', 'phone', 'laptop', 'software', 'app', 'device', 'ai', 'تقنية', 'مراجعة', 'جهاز', 'تطبيق', 'ذكاء اصطناعي'],
  documentary:   ['documentary', 'mystery', 'unsolved', 'creepy', 'horror', 'dark', 'secret', 'hidden', 'paranormal', 'history', 'وثائقي', 'غموض', 'رعب', 'سر', 'تاريخ', 'مخيف'],
  warning:       ['warning', 'danger', 'stop', 'avoid', 'mistake', 'scam', 'fraud', 'risk', 'تحذير', 'خطر', 'توقف', 'تجنب', 'خطأ', 'احتيال', 'نصب', 'مخاطر'],
  comparison:    ['vs', 'versus', 'compare', 'comparison', 'better', 'difference', 'which', 'مقارنة', 'ضد', 'أفضل', 'فرق', 'أيهما'],
  list_based:    ['top', 'best', 'worst', 'list', 'reasons', 'ways', 'things', 'أفضل', 'أسوأ', 'قائمة', 'أسباب', 'طرق', 'أشياء'],
};

function module1_classifyCategory(niche: string, idea: string): { key: CategoryKey; confidence: number } {
  const input = `${niche} ${idea}`.toLowerCase();
  let best: CategoryKey = 'informational';
  let bestScore = 0;

  for (const [key, keywords] of Object.entries(MODULE_1_KEYWORDS)) {
    let score = 0;
    for (const kw of keywords) {
      if (input.includes(kw)) score++;
    }
    if (score > bestScore) {
      bestScore = score;
      best = key as CategoryKey;
    }
  }

  return { key: best, confidence: Math.min(1, bestScore / 3) };
}


const MODULE_2_INTENT_KEYWORDS: Record<IntentKey, string[]> = {
  transformation: ['change', 'transform', 'improve', 'grow', 'before', 'after', 'result', 'تغيير', 'تحول', 'تحسين', 'نتيجة', 'قبل', 'بعد'],
  curiosity:      ['secret', 'hidden', 'unknown', 'discover', 'reveal', 'mystery', 'سر', 'مخفي', 'اكتشف', 'كشف', 'غموض'],
  authority:      ['expert', 'proof', 'evidence', 'study', 'research', 'proven', 'science', 'خبير', 'دليل', 'إثبات', 'دراسة', 'علم'],
  fear:           ['danger', 'warning', 'risk', 'threat', 'stop', 'avoid', 'never', 'خطر', 'تحذير', 'تجنب', 'توقف', 'تهديد'],
  reward:         ['free', 'earn', 'win', 'benefit', 'gain', 'profit', 'reward', 'مجاني', 'اربح', 'فائدة', 'مكافأة', 'ربح'],
  urgency:        ['now', 'hurry', 'limited', 'deadline', 'fast', 'urgent', 'last chance', 'الآن', 'سريع', 'عاجل', 'فرصة أخيرة', 'محدود'],
  proof:          ['proof', 'real', 'true', 'tested', 'verified', 'actual', 'honest', 'حقيقي', 'مجرب', 'صادق', 'فعلي', 'مثبت'],
  comparison:     ['vs', 'versus', 'compare', 'better', 'difference', 'which one', 'مقارنة', 'ضد', 'أفضل', 'فرق', 'أيهما'],
};

const MODULE_2_CATEGORY_INTENT_MAP: Record<CategoryKey, IntentKey> = {
  educational: 'transformation',
  informational: 'authority',
  storytelling: 'curiosity',
  religious: 'authority',
  motivational: 'transformation',
  finance: 'reward',
  tech: 'curiosity',
  documentary: 'curiosity',
  warning: 'fear',
  comparison: 'comparison',
  list_based: 'curiosity',
};

function module2_detectIntent(category: CategoryKey, niche: string, idea: string): IntentKey {
  const input = `${niche} ${idea}`.toLowerCase();
  let best: IntentKey = MODULE_2_CATEGORY_INTENT_MAP[category];
  let bestScore = 0;

  for (const [key, keywords] of Object.entries(MODULE_2_INTENT_KEYWORDS)) {
    let score = 0;
    for (const kw of keywords) {
      if (input.includes(kw)) score++;
    }
    if (score > bestScore) {
      bestScore = score;
      best = key as IntentKey;
    }
  }

  return best;
}


const MODULE_3_STYLE_FAMILIES: Record<CategoryKey, StyleFamily[]> = {
  educational: [
    { name: 'Concept + Result', styles: ['Split-screen outcome vs input', 'Clean diagram with result highlight', 'Step-by-step progression visual'] },
    { name: 'Step Highlight', styles: ['Numbered step focus', 'Process arrow chain', 'Single key step zoom'] },
    { name: 'Tool Focus', styles: ['Tool/software screenshot hero', 'Interface close-up with annotation', 'Tool comparison grid'] },
    { name: 'Before / After', styles: ['Side-by-side transformation', 'Timeline progression', 'Overlay transition split'] },
  ],
  informational: [
    { name: 'Data Visual', styles: ['Chart/graph hero with key stat', 'Infographic snapshot', 'Number callout on clean background'] },
    { name: 'Fact Reveal', styles: ['Hidden fact with blur reveal', 'Document/source close-up', 'Magnifying glass detail shot'] },
    { name: 'Expert Frame', styles: ['Authority figure with data overlay', 'Interview-style framing', 'Credibility badge layout'] },
  ],
  storytelling: [
    { name: 'Dramatic Freeze-Frame', styles: ['Emotional close-up at peak tension', 'Cinematic wide with isolated subject', 'Shadow silhouette with backlight'] },
    { name: 'Scene Snapshot', styles: ['Key moment frozen in time', 'Environmental establishing shot', 'Character reaction extreme close-up'] },
    { name: 'Cliffhanger Hook', styles: ['Partial reveal with darkness', 'Door/path leading to unknown', 'Hand reaching toward hidden element'] },
  ],
  religious: [
    { name: 'Faith Visual', styles: ['Sacred text close-up with glow', 'Spiritual landscape with light rays', 'Symbolic element (crescent, cross, star)'] },
    { name: 'Authority Visual', styles: ['Scholar/speaker with text overlay', 'Book/manuscript hero', 'Mosque/church architectural framing'] },
    { name: 'Myth vs Truth', styles: ['Split contrast: misconception vs reality', 'Red X vs green check', 'Two-panel contradiction'] },
    { name: 'Question Hook', styles: ['Large question text on dark background', 'Curious face with question mark', 'Open book with highlighted verse'] },
  ],
  motivational: [
    { name: 'Emotional Symbolism', styles: ['Lone figure on mountaintop', 'Sunrise/dawn breaking through darkness', 'Clenched fist or determined expression'] },
    { name: 'Before / After', styles: ['Weak vs strong split', 'Failure vs success contrast', 'Past self vs future self'] },
    { name: 'Minimal Dramatic', styles: ['Single powerful word on dark background', 'Silhouette with bold text', 'Extreme close-up of eyes with determination'] },
    { name: 'Warning Style', styles: ['Danger zone visual with motivational twist', 'Comfort zone vs growth zone diagram', 'Chain breaking symbolism'] },
  ],
  finance: [
    { name: 'Result Proof', styles: ['Screenshot of earnings/dashboard', 'Bank statement blur with key number visible', 'Portfolio growth chart'] },
    { name: 'Big Number', styles: ['Giant dollar/currency figure dominating frame', 'Stacked money visual', 'Counter/meter showing amount'] },
    { name: 'Reaction + Outcome', styles: ['Shocked face next to money pile', 'Celebration with financial result', 'Worried face next to loss graph'] },
    { name: 'Contrast Reality', styles: ['Rich vs poor split', 'Expectation vs reality', 'Fake guru vs real results'] },
  ],
  tech: [
    { name: 'Object Focus', styles: ['Product hero shot on gradient', 'Extreme macro detail shot', 'Floating device with feature callouts'] },
    { name: 'Feature Highlight', styles: ['Screen capture with annotation arrows', 'Feature comparison grid', 'Single killer feature zoom'] },
    { name: 'Comparison Layout', styles: ['Side-by-side product placement', 'Spec sheet overlay on products', 'Winner/loser visual comparison'] },
    { name: 'Clean Concept', styles: ['Minimal flat illustration', 'Icon-based concept visual', 'Abstract tech pattern with text'] },
  ],
  documentary: [
    { name: 'Big Scale Shock', styles: ['Impossible scale juxtaposition', 'Aerial/satellite dramatic perspective', 'Size comparison visual'] },
    { name: 'Hidden Reveal', styles: ['Partially obscured subject', 'Peeling back layer visual', 'Spotlight in darkness'] },
    { name: 'Obscurity + Scale', styles: ['Tiny figure in vast landscape', 'Fog/mist partially hiding subject', 'Deep ocean/space darkness with subject'] },
    { name: 'Question Visual', styles: ['Large question mark with evidence', 'Crime scene style layout', 'Red string conspiracy board'] },
  ],
  warning: [
    { name: 'Danger Visual', styles: ['Skull/hazard symbol prominent', 'Red glow danger zone', 'Broken/destroyed object'] },
    { name: 'Red Alert Layout', styles: ['Red border frame with warning text', 'Emergency broadcast style', 'Alert badge with exclamation'] },
    { name: 'Countdown Urgency', styles: ['Timer/clock showing urgency', 'Ticking bomb visual', 'Hourglass running out'] },
  ],
  comparison: [
    { name: 'VS Layout', styles: ['Center divider with opponents', 'Battle arena style', 'Lightning bolt separator'] },
    { name: 'Side by Side', styles: ['Clean dual panel comparison', 'Spec overlay on both sides', 'Winner crown on one side'] },
    { name: 'Verdict Visual', styles: ['Podium ranking', 'Score card overlay', 'Thumbs up vs thumbs down'] },
  ],
  list_based: [
    { name: 'Number Power', styles: ['Giant number dominating frame', 'Countdown number with preview', 'Numbered grid layout'] },
    { name: 'Shock Element', styles: ['Most shocking item featured large', 'Unexpected item revealed', 'Extreme close-up of #1 item'] },
    { name: 'Curiosity Hook', styles: ['Blurred items with one revealed', 'Question marks replacing some items', 'Arrow pointing to hidden #1'] },
  ],
};

const MODULE_3_INTENT_STYLE_BIAS: Record<IntentKey, string[]> = {
  transformation: ['Before / After', 'Result Proof', 'Emotional Symbolism'],
  curiosity: ['Hidden Reveal', 'Curiosity Hook', 'Cliffhanger Hook', 'Question Hook'],
  authority: ['Expert Frame', 'Authority Visual', 'Data Visual'],
  fear: ['Danger Visual', 'Red Alert Layout', 'Warning Style'],
  reward: ['Big Number', 'Result Proof', 'Reaction + Outcome'],
  urgency: ['Countdown Urgency', 'Red Alert Layout'],
  proof: ['Result Proof', 'Data Visual', 'Expert Frame'],
  comparison: ['VS Layout', 'Side by Side', 'Comparison Layout'],
};

function module3_selectStyle(category: CategoryKey, intent: IntentKey): StyleSelection {
  const families = MODULE_3_STYLE_FAMILIES[category];
  const biasedNames = MODULE_3_INTENT_STYLE_BIAS[intent] || [];

  let selectedFamily = families[0];
  for (const family of families) {
    if (biasedNames.includes(family.name)) {
      selectedFamily = family;
      break;
    }
  }

  const styles = selectedFamily.styles;
  const selectedStyle = styles[0];

  const reason = `Category "${category}" with intent "${intent}" maps to "${selectedFamily.name}" family. Style "${selectedStyle}" selected as primary match.`;

  return {
    detected_category: category,
    dominant_intent: intent,
    selected_family: selectedFamily.name,
    selected_style: selectedStyle,
    reason,
  };
}


const MODULE_4_AUDIENCE_TABLE: Record<CategoryKey, { type: AudienceType; behavior: 'search' | 'browse'; text_tolerance: 'high' | 'low'; value_driver: 'clarity' | 'emotion' }> = {
  educational:   { type: 'seeker', behavior: 'search', text_tolerance: 'high', value_driver: 'clarity' },
  informational: { type: 'seeker', behavior: 'search', text_tolerance: 'high', value_driver: 'clarity' },
  tech:          { type: 'seeker', behavior: 'search', text_tolerance: 'high', value_driver: 'clarity' },
  finance:       { type: 'seeker', behavior: 'search', text_tolerance: 'high', value_driver: 'clarity' },
  comparison:    { type: 'seeker', behavior: 'search', text_tolerance: 'high', value_driver: 'clarity' },
  list_based:    { type: 'seeker', behavior: 'browse', text_tolerance: 'high', value_driver: 'clarity' },
  religious:     { type: 'feeler', behavior: 'browse', text_tolerance: 'low', value_driver: 'emotion' },
  motivational:  { type: 'feeler', behavior: 'browse', text_tolerance: 'low', value_driver: 'emotion' },
  storytelling:  { type: 'feeler', behavior: 'browse', text_tolerance: 'low', value_driver: 'emotion' },
  documentary:   { type: 'feeler', behavior: 'browse', text_tolerance: 'low', value_driver: 'emotion' },
  warning:       { type: 'feeler', behavior: 'browse', text_tolerance: 'low', value_driver: 'emotion' },
};

function module4_detectAudience(category: CategoryKey): AudienceType {
  return MODULE_4_AUDIENCE_TABLE[category].type;
}


interface TriggerData {
  label: string;
  visual_cues: string[];
  mood: string;
  base_intensity: number;
}

const MODULE_5_TRIGGERS: Record<IntentKey, TriggerData> = {
  transformation: { label: 'Reward / Transformation', visual_cues: ['before vs after', 'split screen', 'progress arrows', 'glow-up effects'], mood: 'hopeful, aspirational', base_intensity: 55 },
  curiosity:      { label: 'Curiosity / Information Gap', visual_cues: ['blur effects', 'partial reveal', 'arrows', 'red circles', 'question marks'], mood: 'intriguing, mysterious', base_intensity: 50 },
  authority:      { label: 'Authority / Proof', visual_cues: ['documents', 'real footage', 'comparison layouts', 'data visualization'], mood: 'trustworthy, credible', base_intensity: 40 },
  fear:           { label: 'Fear / Threat', visual_cues: ['darkness', 'isolation', 'tension', 'shadows', 'red warnings'], mood: 'dark, threatening', base_intensity: 70 },
  reward:         { label: 'Reward / Gain', visual_cues: ['money visuals', 'growth charts', 'celebration', 'abundance'], mood: 'exciting, aspirational', base_intensity: 60 },
  urgency:        { label: 'Urgency / Time Pressure', visual_cues: ['countdown elements', 'time pressure', 'red accents', 'bold warnings'], mood: 'time-sensitive, critical', base_intensity: 65 },
  proof:          { label: 'Social Proof / Evidence', visual_cues: ['screenshots', 'testimonials', 'data charts', 'verified badges'], mood: 'credible, convincing', base_intensity: 45 },
  comparison:     { label: 'Contrast / Comparison', visual_cues: ['split panels', 'vs divider', 'side by side', 'winner highlight'], mood: 'analytical, decisive', base_intensity: 50 },
};

const MODULE_5_COMPETITION_MOD: Record<CompetitionLevel, number> = { low: 0, medium: 10, high: 20 };

function module5_selectTrigger(intent: IntentKey, competition: CompetitionLevel, ctr?: number): { label: string; intensity: number; visual_cues: string[]; mood: string } {
  const data = MODULE_5_TRIGGERS[intent];
  let intensity = data.base_intensity + MODULE_5_COMPETITION_MOD[competition];
  if (ctr !== undefined) {
    if (ctr < 3) intensity += 15;
    if (ctr > 8) intensity -= 20;
  }
  intensity = Math.max(10, Math.min(100, intensity));
  return { label: data.label, intensity, visual_cues: data.visual_cues, mood: data.mood };
}


interface CompositionData {
  layout: string;
  primary: string;
  secondary: string;
}

const MODULE_6_COMPOSITION: Record<CategoryKey, CompositionData> = {
  educational:   { layout: 'Split screen or concept visualization, bright clean background', primary: 'Result or outcome visualization (60%)', secondary: 'Concept diagram or before state (30%)' },
  informational: { layout: 'Clean data-driven layout with clear focal point', primary: 'Key data or fact visualization (60%)', secondary: 'Source reference or context (30%)' },
  storytelling:  { layout: 'Emotional facial close-up, cinematic framing', primary: 'Emotional face or dramatic moment (60%)', secondary: 'Context setting or story element (30%)' },
  religious:     { layout: 'Reverent composition with symbolic elements and soft lighting', primary: 'Sacred symbol or spiritual visual (60%)', secondary: 'Supporting text or context (30%)' },
  motivational:  { layout: 'Dramatic lighting with isolated powerful subject', primary: 'Powerful symbolic figure or moment (60%)', secondary: 'Contrast element or text overlay (30%)' },
  finance:       { layout: 'Human face contrasted with graph, arrow, or number', primary: 'Financial result or big number (60%)', secondary: 'Reaction face or context (30%)' },
  tech:          { layout: 'Extreme close-up with depth-of-field blur', primary: 'Product or device in sharp focus (60%)', secondary: 'Blurred context or comparison (30%)' },
  documentary:   { layout: 'Partial visibility, dark atmospheric tones with depth', primary: 'Obscured or partially revealed subject (60%)', secondary: 'Scale reference or environment (30%)' },
  warning:       { layout: 'High contrast red/dark composition with alert elements', primary: 'Danger symbol or threatened element (60%)', secondary: 'Warning text or alert badge (30%)' },
  comparison:    { layout: 'Balanced dual-panel with center divider', primary: 'Left contender / option A (45%)', secondary: 'Right contender / option B (45%)' },
  list_based:    { layout: 'Number-dominant layout with preview of key items', primary: 'Giant number or count (60%)', secondary: 'Preview of most interesting item (30%)' },
};

function module6_selectComposition(category: CategoryKey, styleSelection: StyleSelection): { name: string; layout: string; primary: string; secondary: string } {
  const data = MODULE_6_COMPOSITION[category];
  return {
    name: styleSelection.selected_family,
    layout: data.layout,
    primary: data.primary,
    secondary: data.secondary,
  };
}


const MODULE_7_TEXT: Record<AudienceType, { max_words: number; placement: string; contrast: string; rule: string }> = {
  seeker: { max_words: 4, placement: 'BOTTOM', contrast: 'high', rule: 'Use 2-4 words max. Bold high-contrast text. Clarify value or result. Position without covering main subject. Never repeat the video title.' },
  feeler: { max_words: 3, placement: 'OVERLAY', contrast: 'high', rule: 'Minimal or no text. Only if creating curiosity gap or time context. Maximum 3 words. Bold and high contrast. Never repeat the video title.' },
};

function module7_decideText(audience: AudienceType): string {
  const t = MODULE_7_TEXT[audience];
  return `[${t.placement}] max ${t.max_words} words | contrast: ${t.contrast} — ${t.rule}`;
}


interface ColorData { dominant: string; accent: string; background: string; rule: string }

const MODULE_8_COLORS: Record<CategoryKey, ColorData> = {
  educational:   { dominant: 'bright blue, clean white', accent: 'high saturation accent', background: 'white, light blue, soft yellow', rule: 'Bright neutral background. Clean and readable. High saturation accents.' },
  informational: { dominant: 'deep blue, dark teal', accent: 'white, light gold', background: 'dark navy or clean white', rule: 'Professional tones. Clean and authoritative.' },
  storytelling:  { dominant: 'warm or cool cinematic', accent: 'contrasting highlight', background: 'cinematic grade', rule: 'Cinematic color grading. Strong contrast between subject and background.' },
  religious:     { dominant: 'deep gold, emerald green', accent: 'soft white, cream', background: 'dark midnight or warm parchment', rule: 'Sacred tones. Respectful and reverent. Warm or cool gold accents.' },
  motivational:  { dominant: 'dark charcoal, deep black', accent: 'fiery orange, gold', background: 'dark dramatic gradient', rule: 'Dark and powerful base. Fire/gold accents for energy. Dramatic lighting.' },
  finance:       { dominant: 'green, gold', accent: 'white, silver', background: 'black', rule: 'Green/gold primary on black. High contrast numbers. Opposite color pairing.' },
  tech:          { dominant: 'dark charcoal, silver', accent: 'product brand color', background: 'dark gradient', rule: 'Clean modern palette. Premium metallic feel. Subtle gradients.' },
  documentary:   { dominant: 'deep blue, dark purple', accent: 'orange, red', background: 'dark gradient', rule: 'Cool dominant, warm accent. High luminance contrast.' },
  warning:       { dominant: 'red, dark crimson', accent: 'yellow, white', background: 'black or dark red', rule: 'Danger red dominant. High contrast yellow/white for alerts. Maximum urgency.' },
  comparison:    { dominant: 'dual-tone split (blue vs red)', accent: 'white divider', background: 'contrasting halves', rule: 'Two distinct color zones separated by divider. Each side has own identity.' },
  list_based:    { dominant: 'bold primary colors', accent: 'contrasting number color', background: 'vibrant gradient', rule: 'High saturation. Giant number in contrasting color. Maximum visual pop.' },
};

function module8_selectColor(category: CategoryKey, competition: CompetitionLevel): string {
  const c = MODULE_8_COLORS[category];
  const boost = competition === 'high' ? 20 : competition === 'medium' ? 10 : 0;
  let rule = `[${c.dominant}] + [${c.accent}] on [${c.background}] | boost: +${boost}%`;
  if (boost > 0) {
    rule += ` — ${c.rule} Increase contrast by ${boost}%. Bolder opposite pairings.`;
  } else {
    rule += ` — ${c.rule}`;
  }
  return rule;
}


const MODULE_9_MARKERS: Record<CategoryKey, string> = {
  educational: 'corner badge with topic icon',
  informational: 'subtle data watermark',
  storytelling: 'cinematic letterbox bars',
  religious: 'ornamental border accent',
  motivational: 'dramatic vignette edge',
  finance: 'green money accent line',
  tech: 'product silhouette watermark',
  documentary: 'dark vignette border',
  warning: 'red alert corner badge',
  comparison: 'VS badge center marker',
  list_based: 'number badge corner element',
};

function module9_branding(category: CategoryKey): string {
  return `${MODULE_9_MARKERS[category]} | font_lock: true | color_grade_lock: true | consistent subject position`;
}


const MODULE_10_HOOKS: Record<CategoryKey, { mechanism: string; description: string }> = {
  educational:   { mechanism: 'information_gap', description: 'Show gap between not knowing and knowing. Hidden information dynamic.' },
  informational: { mechanism: 'authority_reveal', description: 'Imply access to exclusive data or expert insight. Credibility hook.' },
  storytelling:  { mechanism: 'micro_story', description: 'Micro-story moment frozen at peak tension. Must know what happens next.' },
  religious:     { mechanism: 'spiritual_question', description: 'Pose a deep spiritual question visually. Invite reflection and discovery.' },
  motivational:  { mechanism: 'transformation_promise', description: 'Show the gap between current self and potential self. Aspirational pull.' },
  finance:       { mechanism: 'threat_reward', description: 'Threat vs reward dynamic. Show potential gain or loss. Implied transformation.' },
  tech:          { mechanism: 'reveal', description: 'Pattern interruption through unexpected scale or angle. Hidden capability.' },
  documentary:   { mechanism: 'pattern_interrupt', description: 'Pattern interruption + hidden information. Something unrevealed.' },
  warning:       { mechanism: 'fear_trigger', description: 'Immediate danger signal. Viewer must learn to protect themselves.' },
  comparison:    { mechanism: 'verdict_anticipation', description: 'Two options presented. Viewer needs to see who wins.' },
  list_based:    { mechanism: 'rank_curiosity', description: 'What is #1? Viewer must scroll through to find out.' },
};

function module10_hook(category: CategoryKey): string {
  const h = MODULE_10_HOOKS[category];
  return `[${h.mechanism}] ${h.description}`;
}


const CTR_RULES: { condition: (ctr: number) => boolean; action: CTRDiagnosis['action']; adjustments: string[] }[] = [
  {
    condition: (ctr) => ctr < 3,
    action: 'increase_intensity',
    adjustments: ['Increase emotional intensity', 'Improve luminance contrast', 'Strengthen curiosity gap', 'Add pattern interruption element', 'Make primary element more dominant'],
  },
  {
    condition: (ctr) => ctr > 8,
    action: 'reduce_exaggeration',
    adjustments: ['Reduce exaggeration to match content', 'Align thumbnail with actual video', 'Maintain click appeal with more authenticity'],
  },
];

export function diagnoseCTR(ctr: number): CTRDiagnosis {
  for (const rule of CTR_RULES) {
    if (rule.condition(ctr)) return { action: rule.action, adjustments: rule.adjustments };
  }
  return { action: 'maintain', adjustments: ['Current strategy performing well. Maintain consistency.'] };
}


export function generateStrategy(
  niche: string,
  idea: string,
  competitionLevel: CompetitionLevel = 'medium',
  ctr?: number
): ThumbnailStrategy {
  const categoryResult = module1_classifyCategory(niche, idea);
  const intent = module2_detectIntent(categoryResult.key, niche, idea);
  const styleSelection = module3_selectStyle(categoryResult.key, intent);
  const audienceType = module4_detectAudience(categoryResult.key);
  const trigger = module5_selectTrigger(intent, competitionLevel, ctr);
  const composition = module6_selectComposition(categoryResult.key, styleSelection);
  const textStrategy = module7_decideText(audienceType);
  const colorStrategy = module8_selectColor(categoryResult.key, competitionLevel);
  const branding = module9_branding(categoryResult.key);
  const hook = module10_hook(categoryResult.key);

  return {
    niche_category: categoryResult.key,
    audience_type: audienceType,
    competition_level: competitionLevel,
    emotional_trigger: trigger.label,
    emotional_intensity: trigger.intensity,
    composition_rule: composition.name,
    primary_element: composition.primary,
    secondary_element: composition.secondary,
    text_strategy: textStrategy,
    color_strategy: colorStrategy,
    branding_marker: branding,
    visual_hierarchy: `60% primary (highest contrast) → 30% context (lower contrast) → 10% accent | 20% negative space | Z-pattern eye flow`,
    psychological_hook: hook,
    style_selection: styleSelection,
  };
}


export function strategyToPromptContext(strategy: ThumbnailStrategy): string {
  const ss = strategy.style_selection;
  return `THUMBNAIL STRATEGY DIRECTIVES:

[MODULE 1] CATEGORY: ${ss.detected_category}
[MODULE 2] INTENT: ${ss.dominant_intent}
[MODULE 3] STYLE SELECTION:
  - Family: ${ss.selected_family}
  - Style: ${ss.selected_style}
  - Reason: ${ss.reason}

[MODULE 4] AUDIENCE: ${strategy.audience_type} (${strategy.audience_type === 'seeker' ? 'search-driven, values clarity' : 'browse-driven, values emotion'})
[CONFIG] COMPETITION: ${strategy.competition_level}

[MODULE 5] EMOTIONAL TRIGGER: ${strategy.emotional_trigger} | INTENSITY: ${strategy.emotional_intensity}/100

[MODULE 6] COMPOSITION: ${strategy.composition_rule}
- Primary Element: ${strategy.primary_element}
- Secondary Element: ${strategy.secondary_element}
- Visual Hierarchy: ${strategy.visual_hierarchy}

[MODULE 7] TEXT RULES: ${strategy.text_strategy}

[MODULE 8] COLOR STRATEGY: ${strategy.color_strategy}

[MODULE 9] BRANDING: ${strategy.branding_marker}

[MODULE 10] PSYCHOLOGICAL HOOK: ${strategy.psychological_hook}`;
}
