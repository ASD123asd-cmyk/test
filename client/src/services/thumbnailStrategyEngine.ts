type NicheKey = 'educational' | 'mystery' | 'storytelling' | 'tech' | 'finance' | 'entertainment' | 'health' | 'cooking';
type AudienceType = 'seeker' | 'feeler';
type CompetitionLevel = 'low' | 'medium' | 'high';
type TriggerKey = 'fear' | 'curiosity' | 'shock' | 'authority' | 'transformation' | 'urgency';

export interface ThumbnailStrategy {
  niche_category: NicheKey;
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
}

export interface CTRDiagnosis {
  action: 'increase_intensity' | 'reduce_exaggeration' | 'maintain';
  adjustments: string[];
}


interface ModuleInput {
  niche: string;
  idea: string;
  competition: CompetitionLevel;
  ctr?: number;
}

interface NicheProfile {
  key: NicheKey;
  confidence: number;
}

interface AudienceProfile {
  type: AudienceType;
  behavior: 'search' | 'browse';
  text_tolerance: 'high' | 'low';
  value_driver: 'clarity' | 'emotion';
}

interface TriggerProfile {
  key: TriggerKey;
  label: string;
  visual_cues: string[];
  mood: string;
  base_intensity: number;
}

interface CompositionProfile {
  name: string;
  layout: string;
  primary: { element: string; weight: 60 };
  secondary: { element: string; weight: 30 };
  accent: { element: string; weight: 10 };
}

interface TextProfile {
  max_words: number;
  placement: 'top' | 'bottom' | 'overlay' | 'none';
  contrast: 'high' | 'medium';
  rule: string;
}

interface ColorProfile {
  dominant: string;
  accent: string;
  background: string;
  contrast_boost: number;
  rule: string;
}

interface BrandingProfile {
  font_consistency: boolean;
  color_grading: boolean;
  recurring_marker: string;
  position_lock: string;
}

interface HookProfile {
  mechanism: string;
  description: string;
}


const MODULE_1_NICHE_KEYWORDS: Record<NicheKey, string[]> = {
  educational: ['tutorial', 'how to', 'learn', 'course', 'explain', 'guide', 'tips', 'lesson', 'teach', 'education', 'school', 'study', 'تعليم', 'درس', 'شرح', 'كيف'],
  mystery: ['mystery', 'unsolved', 'creepy', 'horror', 'dark', 'secret', 'hidden', 'paranormal', 'ghost', 'غموض', 'رعب', 'مخيف', 'سر'],
  storytelling: ['story', 'storytime', 'true story', 'experience', 'happened', 'life', 'drama', 'قصة', 'حكاية', 'تجربة', 'حصل'],
  tech: ['tech', 'review', 'unboxing', 'gadget', 'phone', 'laptop', 'software', 'app', 'device', 'تقنية', 'مراجعة', 'جهاز'],
  finance: ['money', 'finance', 'invest', 'crypto', 'stock', 'income', 'profit', 'business', 'مال', 'استثمار', 'ربح', 'تجارة', 'أموال'],
  entertainment: ['funny', 'comedy', 'prank', 'challenge', 'react', 'vlog', 'entertainment', 'fun', 'مضحك', 'تحدي', 'ترفيه', 'فلوق'],
  health: ['health', 'fitness', 'diet', 'workout', 'weight', 'nutrition', 'medical', 'صحة', 'رياضة', 'تمارين', 'وزن'],
  cooking: ['recipe', 'cook', 'food', 'kitchen', 'meal', 'baking', 'وصفة', 'طبخ', 'أكل', 'مطبخ'],
};

function module1_classifyNiche(niche: string, idea: string): NicheProfile {
  const input = `${niche} ${idea}`.toLowerCase();
  let best: NicheKey = 'entertainment';
  let bestScore = 0;

  for (const [key, keywords] of Object.entries(MODULE_1_NICHE_KEYWORDS)) {
    let score = 0;
    for (const kw of keywords) {
      if (input.includes(kw)) score++;
    }
    if (score > bestScore) {
      bestScore = score;
      best = key as NicheKey;
    }
  }

  return { key: best, confidence: Math.min(1, bestScore / 3) };
}


const MODULE_2_AUDIENCE_TABLE: Record<NicheKey, AudienceProfile> = {
  educational:   { type: 'seeker', behavior: 'search', text_tolerance: 'high', value_driver: 'clarity' },
  tech:          { type: 'seeker', behavior: 'search', text_tolerance: 'high', value_driver: 'clarity' },
  health:        { type: 'seeker', behavior: 'search', text_tolerance: 'high', value_driver: 'clarity' },
  finance:       { type: 'seeker', behavior: 'search', text_tolerance: 'high', value_driver: 'clarity' },
  cooking:       { type: 'seeker', behavior: 'search', text_tolerance: 'high', value_driver: 'clarity' },
  mystery:       { type: 'feeler', behavior: 'browse', text_tolerance: 'low', value_driver: 'emotion' },
  storytelling:  { type: 'feeler', behavior: 'browse', text_tolerance: 'low', value_driver: 'emotion' },
  entertainment: { type: 'feeler', behavior: 'browse', text_tolerance: 'low', value_driver: 'emotion' },
};

function module2_detectAudience(niche: NicheProfile): AudienceProfile {
  return MODULE_2_AUDIENCE_TABLE[niche.key];
}


const MODULE_3_TRIGGER_TABLE: Record<TriggerKey, Omit<TriggerProfile, 'key'>> = {
  fear:           { label: 'Fear / Threat', visual_cues: ['darkness', 'isolation', 'tension', 'shadows', 'ominous lighting'], mood: 'dark, threatening', base_intensity: 70 },
  curiosity:      { label: 'Curiosity / Information Gap', visual_cues: ['blur effects', 'partial reveal', 'arrows', 'red circles', 'question marks'], mood: 'intriguing, mysterious', base_intensity: 50 },
  shock:          { label: 'Shock / Disbelief', visual_cues: ['impossible scale', 'contradiction', 'exaggerated expressions', 'dramatic juxtaposition'], mood: 'unbelievable, extreme', base_intensity: 75 },
  authority:      { label: 'Authority / Proof', visual_cues: ['documents', 'real footage', 'comparison layouts', 'data visualization'], mood: 'trustworthy, credible', base_intensity: 40 },
  transformation: { label: 'Reward / Transformation', visual_cues: ['before vs after', 'split screen', 'progress arrows', 'glow-up effects'], mood: 'hopeful, aspirational', base_intensity: 55 },
  urgency:        { label: 'Urgency', visual_cues: ['countdown elements', 'time pressure', 'red accents', 'bold warnings'], mood: 'time-sensitive, critical', base_intensity: 65 },
};

const MODULE_3_NICHE_TRIGGER_MAP: Record<NicheKey, TriggerKey> = {
  educational: 'transformation',
  mystery: 'curiosity',
  storytelling: 'shock',
  tech: 'curiosity',
  finance: 'transformation',
  entertainment: 'shock',
  health: 'transformation',
  cooking: 'curiosity',
};

const MODULE_3_COMPETITION_MODIFIER: Record<CompetitionLevel, number> = {
  low: 0,
  medium: 10,
  high: 20,
};

function module3_selectTrigger(niche: NicheProfile, competition: CompetitionLevel, ctr?: number): TriggerProfile {
  const triggerKey = MODULE_3_NICHE_TRIGGER_MAP[niche.key];
  const data = MODULE_3_TRIGGER_TABLE[triggerKey];
  let intensity = data.base_intensity + MODULE_3_COMPETITION_MODIFIER[competition];

  if (ctr !== undefined) {
    if (ctr < 3) intensity += 15;
    if (ctr > 8) intensity -= 20;
  }

  intensity = Math.max(10, Math.min(100, intensity));

  return { key: triggerKey, ...data, base_intensity: intensity };
}


const MODULE_4_COMPOSITION_TABLE: Record<NicheKey, Omit<CompositionProfile, 'accent'>> = {
  educational:   { name: 'Concept + Result', layout: 'Split screen or concept visualization, bright clean background', primary: { element: 'Result or outcome visualization', weight: 60 }, secondary: { element: 'Concept diagram or before state', weight: 30 } },
  mystery:       { name: 'Obscurity + Scale', layout: 'Partial visibility, dark atmospheric tones with depth', primary: { element: 'Obscured or partially revealed subject', weight: 60 }, secondary: { element: 'Scale reference or environmental context', weight: 30 } },
  storytelling:  { name: 'Dramatic Freeze-Frame', layout: 'Emotional facial close-up, cinematic framing', primary: { element: 'Emotional face or dramatic moment', weight: 60 }, secondary: { element: 'Context setting or story element', weight: 30 } },
  tech:          { name: 'Object Focus', layout: 'Extreme close-up with depth-of-field blur', primary: { element: 'Product or device in sharp focus', weight: 60 }, secondary: { element: 'Blurred context or comparison element', weight: 30 } },
  finance:       { name: 'Reaction + Outcome', layout: 'Human face contrasted with graph, arrow, or number', primary: { element: 'Expressive human face or reaction', weight: 60 }, secondary: { element: 'Financial graph, arrow, or monetary figure', weight: 30 } },
  entertainment: { name: 'Energy + Action', layout: 'High-energy action shot, saturated colors', primary: { element: 'Peak action moment or expressive face', weight: 60 }, secondary: { element: 'Context or reaction element', weight: 30 } },
  health:        { name: 'Transformation + Proof', layout: 'Before/after or body transformation, clean background', primary: { element: 'Result or transformation visual', weight: 60 }, secondary: { element: 'Starting point or method visual', weight: 30 } },
  cooking:       { name: 'Appetizing Focus', layout: 'Close-up food shot, warm lighting, vibrant colors', primary: { element: 'Finished dish in appetizing presentation', weight: 60 }, secondary: { element: 'Key ingredient or process hint', weight: 30 } },
};

function module4_selectComposition(niche: NicheProfile): CompositionProfile {
  const data = MODULE_4_COMPOSITION_TABLE[niche.key];
  return { ...data, accent: { element: 'Text or hook graphic', weight: 10 } };
}


const MODULE_5_TEXT_RULES: Record<AudienceType, TextProfile> = {
  seeker: {
    max_words: 4,
    placement: 'bottom',
    contrast: 'high',
    rule: 'Use 2-4 words max. Bold high-contrast text. Clarify value or result. Position without covering main subject. Never repeat the video title.',
  },
  feeler: {
    max_words: 3,
    placement: 'overlay',
    contrast: 'high',
    rule: 'Minimal or no text. Only if creating curiosity gap or time context. Maximum 3 words. Bold and high contrast. Never repeat the video title.',
  },
};

function module5_decideText(audience: AudienceProfile): TextProfile {
  return MODULE_5_TEXT_RULES[audience.type];
}


interface ColorEntry {
  dominant: string;
  accent: string;
  background: string;
  rule: string;
}

const MODULE_6_COLOR_TABLE: Record<NicheKey, ColorEntry> = {
  mystery:       { dominant: 'deep blue, dark purple', accent: 'orange, red', background: 'dark gradient', rule: 'Cool dominant, warm accent. High luminance contrast. No flat lighting.' },
  finance:       { dominant: 'green, gold', accent: 'white, silver', background: 'black', rule: 'Green/gold primary on black. High contrast number overlays. Opposite color pairing.' },
  educational:   { dominant: 'bright blue, clean white', accent: 'high saturation accent', background: 'white, light blue, soft yellow', rule: 'Bright neutral background. Clean and readable. High saturation accents for key elements.' },
  entertainment: { dominant: 'bold primary colors', accent: 'contrasting secondary', background: 'vibrant gradient', rule: 'High saturation across the board. Bold primary colors. Maximum visual pop.' },
  tech:          { dominant: 'dark charcoal, silver', accent: 'product brand color', background: 'dark gradient', rule: 'Clean modern palette. Dark background with product accents. Subtle gradients. Premium metallic.' },
  storytelling:  { dominant: 'warm or cool cinematic', accent: 'contrasting highlight', background: 'cinematic grade', rule: 'Cinematic color grading. Strong color contrast between subject and background.' },
  health:        { dominant: 'fresh green, clean white', accent: 'energetic orange', background: 'bright natural', rule: 'Fresh greens, clean whites, energetic oranges. Natural and healthy. Bright optimistic tones.' },
  cooking:       { dominant: 'warm golden, amber', accent: 'rich red', background: 'warm natural', rule: 'Warm tones: golden, amber, rich red. Appetizing palette. Natural warm lighting.' },
};

const MODULE_6_CONTRAST_BOOST: Record<CompetitionLevel, number> = {
  low: 0,
  medium: 10,
  high: 20,
};

function module6_selectColor(niche: NicheProfile, competition: CompetitionLevel): ColorProfile {
  const entry = MODULE_6_COLOR_TABLE[niche.key];
  const boost = MODULE_6_CONTRAST_BOOST[competition];
  let rule = entry.rule;
  if (boost > 0) {
    rule += ` Increase contrast by ${boost}%. Use bolder opposite color pairings for pattern interruption.`;
  }
  return {
    dominant: entry.dominant,
    accent: entry.accent,
    background: entry.background,
    contrast_boost: boost,
    rule,
  };
}


const MODULE_7_MARKERS: Record<NicheKey, string> = {
  educational: 'corner badge with topic icon',
  mystery: 'dark vignette border',
  storytelling: 'cinematic letterbox bars',
  tech: 'product silhouette watermark',
  finance: 'green money accent line',
  entertainment: 'neon glow border accent',
  health: 'clean white frame edge',
  cooking: 'warm gradient corner fade',
};

function module7_branding(niche: NicheProfile): BrandingProfile {
  return {
    font_consistency: true,
    color_grading: true,
    recurring_marker: MODULE_7_MARKERS[niche.key],
    position_lock: 'consistent face/subject position across thumbnails',
  };
}


const MODULE_8_HOOKS: Record<NicheKey, HookProfile> = {
  educational:   { mechanism: 'information_gap', description: 'Show gap between not knowing and knowing. Hidden information dynamic.' },
  mystery:       { mechanism: 'pattern_interrupt', description: 'Pattern interruption + hidden information. Imply something unrevealed.' },
  storytelling:  { mechanism: 'micro_story', description: 'Micro-story moment frozen in time. Tension at peak. Must know what happens next.' },
  tech:          { mechanism: 'reveal', description: 'Pattern interruption through unexpected scale or angle. Imply hidden capability.' },
  finance:       { mechanism: 'threat_reward', description: 'Threat vs reward dynamic. Show potential gain or loss. Implied transformation.' },
  entertainment: { mechanism: 'absurd_contrast', description: 'Pattern interruption + micro-story moment. Peak emotion or absurd contrast.' },
  health:        { mechanism: 'transformation', description: 'Before/after transformation dynamic. Implied reward for watching.' },
  cooking:       { mechanism: 'appetizing_reveal', description: 'Appetizing reveal. Hidden recipe or technique. Reward anticipation.' },
};

function module8_hook(niche: NicheProfile): HookProfile {
  return MODULE_8_HOOKS[niche.key];
}


const CTR_RULES: { condition: (ctr: number) => boolean; action: CTRDiagnosis['action']; adjustments: string[] }[] = [
  {
    condition: (ctr) => ctr < 3,
    action: 'increase_intensity',
    adjustments: [
      'Increase emotional intensity',
      'Improve luminance contrast',
      'Strengthen curiosity gap',
      'Add pattern interruption element',
      'Make primary element more dominant',
    ],
  },
  {
    condition: (ctr) => ctr > 8,
    action: 'reduce_exaggeration',
    adjustments: [
      'Reduce exaggeration to match content',
      'Align thumbnail more closely with actual video',
      'Maintain click appeal but increase authenticity',
    ],
  },
];

export function diagnoseCTR(ctr: number): CTRDiagnosis {
  for (const rule of CTR_RULES) {
    if (rule.condition(ctr)) {
      return { action: rule.action, adjustments: rule.adjustments };
    }
  }
  return { action: 'maintain', adjustments: ['Current strategy is performing well. Maintain consistency.'] };
}


export function generateStrategy(
  niche: string,
  idea: string,
  competitionLevel: CompetitionLevel = 'medium',
  ctr?: number
): ThumbnailStrategy {
  const nicheProfile = module1_classifyNiche(niche, idea);
  const audienceProfile = module2_detectAudience(nicheProfile);
  const triggerProfile = module3_selectTrigger(nicheProfile, competitionLevel, ctr);
  const compositionProfile = module4_selectComposition(nicheProfile);
  const textProfile = module5_decideText(audienceProfile);
  const colorProfile = module6_selectColor(nicheProfile, competitionLevel);
  const brandingProfile = module7_branding(nicheProfile);
  const hookProfile = module8_hook(nicheProfile);

  return {
    niche_category: nicheProfile.key,
    audience_type: audienceProfile.type,
    competition_level: competitionLevel,
    emotional_trigger: triggerProfile.label,
    emotional_intensity: triggerProfile.base_intensity,
    composition_rule: compositionProfile.name,
    primary_element: `${compositionProfile.primary.element} (${compositionProfile.primary.weight}%)`,
    secondary_element: `${compositionProfile.secondary.element} (${compositionProfile.secondary.weight}%)`,
    text_strategy: `[${textProfile.placement.toUpperCase()}] max ${textProfile.max_words} words | contrast: ${textProfile.contrast} — ${textProfile.rule}`,
    color_strategy: `[${colorProfile.dominant}] + [${colorProfile.accent}] on [${colorProfile.background}] | boost: +${colorProfile.contrast_boost}% — ${colorProfile.rule}`,
    branding_marker: `${brandingProfile.recurring_marker} | font_lock: ${brandingProfile.font_consistency} | color_grade_lock: ${brandingProfile.color_grading} | ${brandingProfile.position_lock}`,
    visual_hierarchy: `60% primary (highest contrast) → 30% context (lower contrast) → 10% ${compositionProfile.accent.element} | 20% negative space | Z-pattern eye flow`,
    psychological_hook: `[${hookProfile.mechanism}] ${hookProfile.description}`,
  };
}


export function strategyToPromptContext(strategy: ThumbnailStrategy): string {
  return `THUMBNAIL STRATEGY DIRECTIVES:

[MODULE 1] NICHE: ${strategy.niche_category}
[MODULE 2] AUDIENCE: ${strategy.audience_type} (${strategy.audience_type === 'seeker' ? 'search-driven, values clarity' : 'browse-driven, values emotion'})
[CONFIG] COMPETITION: ${strategy.competition_level}
[MODULE 3] EMOTIONAL TRIGGER: ${strategy.emotional_trigger} | INTENSITY: ${strategy.emotional_intensity}/100

[MODULE 4] COMPOSITION: ${strategy.composition_rule}
- Primary Element: ${strategy.primary_element}
- Secondary Element: ${strategy.secondary_element}
- Visual Hierarchy: ${strategy.visual_hierarchy}

[MODULE 5] TEXT RULES: ${strategy.text_strategy}

[MODULE 6] COLOR STRATEGY: ${strategy.color_strategy}

[MODULE 7] BRANDING: ${strategy.branding_marker}

[MODULE 8] PSYCHOLOGICAL HOOK: ${strategy.psychological_hook}`;
}
