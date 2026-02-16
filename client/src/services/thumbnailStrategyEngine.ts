export interface ThumbnailStrategy {
  niche_category: string;
  audience_type: 'seeker' | 'feeler';
  competition_level: 'low' | 'medium' | 'high';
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
  action: string;
  adjustments: string[];
}

const NICHE_CATEGORIES: Record<string, string[]> = {
  educational: ['tutorial', 'how to', 'learn', 'course', 'explain', 'guide', 'tips', 'lesson', 'teach', 'education', 'school', 'study', 'تعليم', 'درس', 'شرح', 'كيف'],
  mystery: ['mystery', 'unsolved', 'creepy', 'horror', 'dark', 'secret', 'hidden', 'paranormal', 'ghost', 'غموض', 'رعب', 'مخيف', 'سر'],
  storytelling: ['story', 'storytime', 'true story', 'experience', 'happened', 'life', 'drama', 'قصة', 'حكاية', 'تجربة', 'حصل'],
  tech: ['tech', 'review', 'unboxing', 'gadget', 'phone', 'laptop', 'software', 'app', 'device', 'تقنية', 'مراجعة', 'جهاز'],
  finance: ['money', 'finance', 'invest', 'crypto', 'stock', 'income', 'profit', 'business', 'مال', 'استثمار', 'ربح', 'تجارة', 'أموال'],
  entertainment: ['funny', 'comedy', 'prank', 'challenge', 'react', 'vlog', 'entertainment', 'fun', 'مضحك', 'تحدي', 'ترفيه', 'فلوق'],
  health: ['health', 'fitness', 'diet', 'workout', 'weight', 'nutrition', 'medical', 'صحة', 'رياضة', 'تمارين', 'وزن'],
  cooking: ['recipe', 'cook', 'food', 'kitchen', 'meal', 'baking', 'وصفة', 'طبخ', 'أكل', 'مطبخ'],
};

const SEEKER_NICHES = ['educational', 'tech', 'health', 'finance', 'cooking'];
const FEELER_NICHES = ['mystery', 'storytelling', 'entertainment'];

interface EmotionalTrigger {
  name: string;
  visual_cues: string;
  mood: string;
}

const EMOTIONAL_TRIGGERS: Record<string, EmotionalTrigger> = {
  fear: {
    name: 'Fear / Threat',
    visual_cues: 'darkness, isolation, tension, shadows, ominous lighting',
    mood: 'dark, threatening, unsettling'
  },
  curiosity: {
    name: 'Curiosity / Information Gap',
    visual_cues: 'blur effects, partial reveal, arrows, red circles, question marks, obscured elements',
    mood: 'intriguing, mysterious, incomplete'
  },
  shock: {
    name: 'Shock / Disbelief',
    visual_cues: 'impossible scale, contradiction, exaggerated expressions, dramatic juxtaposition',
    mood: 'unbelievable, jaw-dropping, extreme'
  },
  authority: {
    name: 'Authority / Proof',
    visual_cues: 'documents, real footage look, comparison layouts, data visualization, credentials',
    mood: 'trustworthy, credible, evidence-based'
  },
  transformation: {
    name: 'Reward / Transformation',
    visual_cues: 'before vs after contrast, split screen, progress arrows, glow-up effects',
    mood: 'hopeful, aspirational, dramatic change'
  },
  urgency: {
    name: 'Urgency',
    visual_cues: 'countdown elements, time pressure cues, red accents, bold warnings',
    mood: 'time-sensitive, critical, act-now'
  }
};

interface CompositionRule {
  name: string;
  layout: string;
  primary: string;
  secondary: string;
}

const COMPOSITION_RULES: Record<string, CompositionRule> = {
  educational: {
    name: 'Concept + Result',
    layout: 'Clear split screen or concept visualization with bright clean background',
    primary: 'Result or outcome visualization (60% frame)',
    secondary: 'Concept diagram or before state (30% frame)'
  },
  mystery: {
    name: 'Obscurity + Scale',
    layout: 'Partial visibility with dark atmospheric tones and depth',
    primary: 'Obscured or partially revealed subject (60% frame)',
    secondary: 'Scale reference or environmental context (30% frame)'
  },
  storytelling: {
    name: 'Dramatic Freeze-Frame',
    layout: 'Emotional facial close-up with cinematic framing',
    primary: 'Emotional face or dramatic moment (60% frame)',
    secondary: 'Context setting or story element (30% frame)'
  },
  tech: {
    name: 'Object Focus',
    layout: 'Extreme close-up with depth-of-field blur background',
    primary: 'Product or device in sharp focus (60% frame)',
    secondary: 'Blurred context or comparison element (30% frame)'
  },
  finance: {
    name: 'Reaction + Outcome',
    layout: 'Human face contrasted with graph, arrow, or number',
    primary: 'Expressive human face or reaction (60% frame)',
    secondary: 'Financial graph, arrow, or monetary figure (30% frame)'
  },
  entertainment: {
    name: 'Energy + Action',
    layout: 'High-energy action shot with saturated colors',
    primary: 'Peak action moment or expressive face (60% frame)',
    secondary: 'Context or reaction element (30% frame)'
  },
  health: {
    name: 'Transformation + Proof',
    layout: 'Before/after or body transformation with clean background',
    primary: 'Result or transformation visual (60% frame)',
    secondary: 'Starting point or method visual (30% frame)'
  },
  cooking: {
    name: 'Appetizing Focus',
    layout: 'Close-up food shot with warm lighting and vibrant colors',
    primary: 'Finished dish in appetizing presentation (60% frame)',
    secondary: 'Key ingredient or process hint (30% frame)'
  }
};

const COLOR_STRATEGIES: Record<string, string> = {
  mystery: 'Cool dominant tones (deep blue, dark purple) with warm accent (orange, red). High luminance contrast. Avoid flat lighting.',
  finance: 'Green and gold primary with black background. High contrast number overlays. Opposite color pairing for emphasis.',
  educational: 'Bright neutral background (white, light blue, soft yellow). Clean and readable. High saturation accent colors for key elements.',
  entertainment: 'High saturation across the board. Bold primary colors. Energetic and vibrant palette. Maximum visual pop.',
  tech: 'Clean modern palette. Dark background with product-colored accents. Subtle gradients. Premium feel with metallic hints.',
  storytelling: 'Cinematic color grading. Warm or cool depending on mood. Strong color contrast between subject and background.',
  health: 'Fresh greens, clean whites, energetic oranges. Natural and healthy feel. Bright and optimistic tones.',
  cooking: 'Warm tones (golden, amber, rich red). Appetizing color palette. Natural warm lighting feel.'
};

const NICHE_TRIGGER_MAP: Record<string, string> = {
  educational: 'transformation',
  mystery: 'curiosity',
  storytelling: 'shock',
  tech: 'curiosity',
  finance: 'transformation',
  entertainment: 'shock',
  health: 'transformation',
  cooking: 'curiosity'
};

export function classifyNiche(niche: string, idea: string): string {
  const combined = `${niche} ${idea}`.toLowerCase();
  let bestMatch = 'entertainment';
  let bestScore = 0;

  for (const [category, keywords] of Object.entries(NICHE_CATEGORIES)) {
    let score = 0;
    for (const keyword of keywords) {
      if (combined.includes(keyword)) score++;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = category;
    }
  }
  return bestMatch;
}

export function detectAudienceType(nicheCategory: string): 'seeker' | 'feeler' {
  return SEEKER_NICHES.includes(nicheCategory) ? 'seeker' : 'feeler';
}

export function selectEmotionalTrigger(nicheCategory: string, competitionLevel: string): EmotionalTrigger {
  const triggerKey = NICHE_TRIGGER_MAP[nicheCategory] || 'curiosity';
  return EMOTIONAL_TRIGGERS[triggerKey];
}

export function selectComposition(nicheCategory: string): CompositionRule {
  return COMPOSITION_RULES[nicheCategory] || COMPOSITION_RULES['entertainment'];
}

export function decideTextStrategy(audienceType: 'seeker' | 'feeler'): string {
  if (audienceType === 'seeker') {
    return 'Use 2-4 words max. Bold high-contrast text. Clarify value or result. Position without covering main subject. Never repeat the video title.';
  }
  return 'Minimal or no text. Use only if creating curiosity gap or adding scale/time context. Maximum 3 words. Bold and high contrast. Never repeat the video title.';
}

export function selectColorStrategy(nicheCategory: string, competitionLevel: string): string {
  let strategy = COLOR_STRATEGIES[nicheCategory] || COLOR_STRATEGIES['entertainment'];
  if (competitionLevel === 'high') {
    strategy += ' Increase contrast by 20%. Use bolder opposite color pairings for pattern interruption.';
  }
  return strategy;
}

export function getBrandingMarker(): string {
  return 'Consistent font family. Same color grading preset. Recurring visual marker (corner badge, consistent face position, or subtle border). Recognition without reading channel name.';
}

export function getVisualHierarchy(): string {
  return '60-30-10 rule: 60% primary element (highest contrast), 30% context background (lower contrast), 10% text or hook graphic. Leave 20% negative space. Guide eye in Z-pattern.';
}

export function getPsychologicalHook(nicheCategory: string): string {
  const hooks: Record<string, string> = {
    educational: 'Imply transformation: show the gap between not knowing and knowing. Hidden information dynamic.',
    mystery: 'Pattern interruption + hidden information. Thumbnail must imply something unrevealed.',
    storytelling: 'Micro-story moment frozen in time. Tension at peak. Viewer must know what happens next.',
    tech: 'Pattern interruption through unexpected scale or angle. Imply hidden capability or revelation.',
    finance: 'Threat vs reward dynamic. Show potential gain or loss. Implied transformation.',
    entertainment: 'Pattern interruption + micro-story moment. Peak emotion or absurd contrast.',
    health: 'Before/after transformation dynamic. Implied reward for watching.',
    cooking: 'Appetizing reveal. Hidden recipe or technique. Reward anticipation.'
  };
  return hooks[nicheCategory] || hooks['entertainment'];
}

export function calculateEmotionalIntensity(competitionLevel: string, ctr?: number): number {
  let intensity = 50;
  if (competitionLevel === 'high') intensity += 20;
  if (competitionLevel === 'medium') intensity += 10;
  if (ctr !== undefined && ctr < 3) intensity += 15;
  if (ctr !== undefined && ctr > 8) intensity -= 20;
  return Math.max(10, Math.min(100, intensity));
}

export function diagnoseCTR(ctr: number): CTRDiagnosis {
  if (ctr < 3) {
    return {
      action: 'increase_intensity',
      adjustments: [
        'Increase emotional intensity',
        'Improve luminance contrast',
        'Strengthen curiosity gap',
        'Add pattern interruption element',
        'Make primary element more dominant'
      ]
    };
  }
  if (ctr > 8) {
    return {
      action: 'reduce_exaggeration',
      adjustments: [
        'Reduce exaggeration to match content',
        'Align thumbnail more closely with actual video',
        'Maintain click appeal but increase authenticity'
      ]
    };
  }
  return {
    action: 'maintain',
    adjustments: ['Current strategy is performing well. Maintain consistency.']
  };
}

export function generateStrategy(
  niche: string,
  idea: string,
  competitionLevel: 'low' | 'medium' | 'high' = 'medium',
  ctr?: number
): ThumbnailStrategy {
  const nicheCategory = classifyNiche(niche, idea);
  const audienceType = detectAudienceType(nicheCategory);
  const trigger = selectEmotionalTrigger(nicheCategory, competitionLevel);
  const composition = selectComposition(nicheCategory);
  const textStrategy = decideTextStrategy(audienceType);
  const colorStrategy = selectColorStrategy(nicheCategory, competitionLevel);
  const emotionalIntensity = calculateEmotionalIntensity(competitionLevel, ctr);

  return {
    niche_category: nicheCategory,
    audience_type: audienceType,
    competition_level: competitionLevel,
    emotional_trigger: trigger.name,
    emotional_intensity: emotionalIntensity,
    composition_rule: composition.name,
    primary_element: composition.primary,
    secondary_element: composition.secondary,
    text_strategy: textStrategy,
    color_strategy: colorStrategy,
    branding_marker: getBrandingMarker(),
    visual_hierarchy: getVisualHierarchy(),
    psychological_hook: getPsychologicalHook(nicheCategory)
  };
}

export function strategyToPromptContext(strategy: ThumbnailStrategy): string {
  return `THUMBNAIL STRATEGY DIRECTIVES:

NICHE: ${strategy.niche_category}
AUDIENCE: ${strategy.audience_type} (${strategy.audience_type === 'seeker' ? 'search-driven, values clarity' : 'browse-driven, values emotion'})
COMPETITION: ${strategy.competition_level}
EMOTIONAL INTENSITY: ${strategy.emotional_intensity}/100

EMOTIONAL TRIGGER: ${strategy.emotional_trigger}
COMPOSITION: ${strategy.composition_rule}
- Primary Element (60%): ${strategy.primary_element}
- Secondary Element (30%): ${strategy.secondary_element}
- Remaining 10%: Text or hook graphic

VISUAL HIERARCHY: ${strategy.visual_hierarchy}

TEXT RULES: ${strategy.text_strategy}

COLOR STRATEGY: ${strategy.color_strategy}

PSYCHOLOGICAL HOOK: ${strategy.psychological_hook}

BRANDING: ${strategy.branding_marker}`;
}

export function formatStrategyDisplay(strategy: ThumbnailStrategy): string {
  return JSON.stringify({
    niche_category: strategy.niche_category,
    audience_type: strategy.audience_type,
    competition_level: strategy.competition_level,
    emotional_trigger: strategy.emotional_trigger,
    emotional_intensity: `${strategy.emotional_intensity}/100`,
    composition_rule: strategy.composition_rule,
    primary_element: strategy.primary_element,
    secondary_element: strategy.secondary_element,
    text_strategy: strategy.text_strategy.substring(0, 80) + '...',
    color_strategy: strategy.color_strategy.substring(0, 80) + '...',
    branding_marker: 'Consistent font + color grading + visual marker',
    psychological_hook: strategy.psychological_hook.substring(0, 80) + '...'
  }, null, 2);
}
