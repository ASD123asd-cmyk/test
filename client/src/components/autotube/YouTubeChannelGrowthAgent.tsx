import React, { useState } from 'react';
import { useSettings } from '@/contexts/SettingsContext';
import { ProjectData } from '@/types';
import Button from './ui/Button';
import Card from './ui/Card';
import Input from './ui/Input';
import Select from './ui/Select';
import TextArea from './ui/TextArea';
import { Checkbox } from '../ui/checkbox';
import Spinner from './ui/Spinner';

interface GrowthMetrics {
  weeklyViews?: number;
  weeklySubscribers?: number;
  avgWatchTime?: number;
  ctr?: number;
  avgRetention?: number;
  topPerformingTopic?: string;
  underperformingArea?: string;
  currentSubscribers?: number;
}

interface ChannelSetup {
  channelNiche: string;
  targetAudience: string;
  currentSubscribers: number;
  uploadFrequency: string;
  mainChallenges: string[];
}

interface RescueProblem {
  problemType: 'low_ctr' | 'low_retention' | 'low_views' | 'stagnant_growth' | 'other';
  description: string;
  affectedMetric: number;
  timeframeWeeks: number;
}

type AgentMode = null | 'mode1' | 'mode2' | 'mode3';

interface YouTubeChannelGrowthAgentProps {
  onBack?: () => void;
  projectData?: ProjectData;
  updateProjectData?: (data: ProjectData) => void;
}

const YouTubeChannelGrowthAgent: React.FC<YouTubeChannelGrowthAgentProps> = ({ onBack, projectData, updateProjectData }) => {
  const { t, language } = useSettings();
  const [mode, setMode] = useState<AgentMode>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<string>('');
  const [strategyPlan, setStrategyPlan] = useState<string>('');

  // Initialize with project data if available
  const existingGrowthData = projectData?.growth_agent_data;

  // Mode 1: New Project states
  const [channelSetup, setChannelSetup] = useState<ChannelSetup>(
    existingGrowthData?.mode1_setup || {
      channelNiche: '',
      targetAudience: '',
      currentSubscribers: 0,
      uploadFrequency: 'weekly',
      mainChallenges: []
    }
  );

  // Mode 2: Weekly Review states
  const [metrics, setMetrics] = useState<GrowthMetrics>(
    existingGrowthData?.mode2_metrics || {
      weeklyViews: 0,
      weeklySubscribers: 0,
      avgWatchTime: 0,
      ctr: 0,
      avgRetention: 0
    }
  );

  // Mode 3: Rescue Mode states
  const [rescueProblem, setRescueProblem] = useState<RescueProblem>(
    existingGrowthData?.mode3_problem || {
      problemType: 'low_ctr',
      description: '',
      affectedMetric: 0,
      timeframeWeeks: 4
    }
  );

  const challenges = [
    'low_views',
    'low_ctr',
    'low_retention',
    'audience_engagement',
    'content_consistency',
    'thumbnail_quality',
    'seo_optimization',
    'upload_schedule'
  ];

  // === MODE 1: NEW PROJECT ===
  const handleMode1Analysis = async () => {
    if (!channelSetup.channelNiche || !channelSetup.targetAudience) {
      setAnalysis(t('error_missing_fields'));
      return;
    }

    setIsAnalyzing(true);
    setAnalysis('');
    setStrategyPlan('');

    try {
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 2000));

      const plan = `📊 **STRATEGY PLAN FOR NEW CHANNEL**

🎯 **POSITIONING**
- Niche: ${channelSetup.channelNiche}
- Target Audience: ${channelSetup.targetAudience}
- Upload Frequency: ${t(channelSetup.uploadFrequency)}
- Initial Focus Areas: ${channelSetup.mainChallenges.map(c => t(c)).join(', ')}

📋 **90-DAY LAUNCH ROADMAP**

**WEEKS 1-2: Foundation**
1. Content Calendar: Plan 4+1 pillar content
2. Thumbnail System: Create 3 proven templates
3. SEO Framework: Establish keyword research process
4. Analytics Setup: Install tracking (CTR, retention, engagement)

**WEEKS 3-6: Initial Content Push**
- Publish 2-3 videos/week
- Focus on searchable topics + trending angles
- A/B test thumbnails (minimum 4 variations per video)
- Track: Which topics get 40%+ retention?

**WEEKS 7-12: Optimization & Scale**
- Double down on high-retention topics
- Optimize CTR: Refine thumbnails on top 20% performers
- Build playlist strategy (avg watch time increases 40%)
- Launch weekly series (builds subscription habits)

⚠️ **CRITICAL METRIC TO WATCH FIRST**
→ Average Retention Rate (target: 35%+ first)
→ Then optimize for CTR (target: 5%+)
→ Views will follow naturally afterward`;

      setStrategyPlan(plan);
      setAnalysis(t('mode1_strategy_created'));
    } catch (err: any) {
      setAnalysis(t('error_analysis_failed'));
    } finally {
      setIsAnalyzing(false);
      saveToProject();
    }
  };

  // === MODE 2: WEEKLY REVIEW ===
  const handleMode2Analysis = async () => {
    if (!metrics.weeklyViews && !metrics.weeklySubscribers) {
      setAnalysis(t('error_missing_fields'));
      return;
    }

    setIsAnalyzing(true);
    setAnalysis('');
    setStrategyPlan('');

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));

      let diagnosis = '📈 **WEEKLY PERFORMANCE DIAGNOSIS**\n\n';

      // Analyze CTR
      if ((metrics.ctr || 0) < 3) {
        diagnosis += '🔴 **CTR ALERT** (Current: ${metrics.ctr}%)\n';
        diagnosis += '→ Problem: Your thumbnails aren\'t compelling enough\n';
        diagnosis += '→ Fix: A/B test 3 new thumbnail styles this week\n\n';
      } else if ((metrics.ctr || 0) < 5) {
        diagnosis += '🟡 **CTR WARNING** (Current: ${metrics.ctr}%)\n';
        diagnosis += '→ Close but not optimal. Slight refinement needed\n\n';
      } else {
        diagnosis += '✅ **CTR HEALTHY** (Current: ${metrics.ctr}%)\n';
        diagnosis += '→ Your thumbnails are working. Maintain current approach\n\n';
      }

      // Analyze Retention
      if ((metrics.avgRetention || 0) < 25) {
        diagnosis += '🔴 **RETENTION CRITICAL** (Current: ${metrics.avgRetention}%)\n';
        diagnosis += '→ Problem: Viewers are dropping in first 30 seconds\n';
        diagnosis += '→ Fix: Add hook in first 5 seconds + reorder content\n\n';
      } else if ((metrics.avgRetention || 0) < 35) {
        diagnosis += '🟡 **RETENTION NEEDS WORK** (Current: ${metrics.avgRetention}%)\n';
        diagnosis += '→ Fix: Improve pacing and story structure\n\n';
      } else {
        diagnosis += '✅ **RETENTION STRONG** (Current: ${metrics.avgRetention}%)\n';
        diagnosis += '→ Keep your editing and pacing approach\n\n';
      }

      // Analyze Views vs Subs
      const viewsPerSub = (metrics.currentSubscribers || 1) > 0 
        ? (metrics.weeklyViews || 0) / (metrics.currentSubscribers || 1) 
        : 0;

      if (viewsPerSub < 0.5) {
        diagnosis += '🔴 **VIEW DISTRIBUTION POOR**\n';
        diagnosis += '→ Only ${viewsPerSub.toFixed(1)}x views per subscriber (target: 1.5x)\n';
        diagnosis += '→ Fix: Your existing audience isn\'t clicking new videos\n';
        diagnosis += '→ Action: Improve email/notification strategy\n\n';
      } else {
        diagnosis += '✅ **GOOD AUDIENCE REACH** (${viewsPerSub.toFixed(1)}x views/sub)\n\n';
      }

      diagnosis += '💡 **ONE CRITICAL ACTION THIS WEEK**\n';
      diagnosis += '→ Audit your 3 lowest-retention videos\n';
      diagnosis += '→ Identify: Where do 50% of viewers leave?\n';
      diagnosis += '→ Fix: Reorder, edit, or replace that section';

      setStrategyPlan(diagnosis);
      setAnalysis(t('mode2_analysis_complete'));
    } catch (err: any) {
      setAnalysis(t('error_analysis_failed'));
    } finally {
      setIsAnalyzing(false);
      saveToProject();
    }
  };

  // === MODE 3: RESCUE MODE ===
  const handleMode3Analysis = async () => {
    if (!rescueProblem.description) {
      setAnalysis(t('error_missing_fields'));
      return;
    }

    setIsAnalyzing(true);
    setAnalysis('');
    setStrategyPlan('');

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));

      let rescue = `🆘 **ROOT CAUSE ANALYSIS: ${t(rescueProblem.problemType).toUpperCase()}**\n\n`;

      rescue += `📊 **Problem Details**\n`;
      rescue += `- Issue: ${rescueProblem.description}\n`;
      rescue += `- Affected Metric: ${rescueProblem.affectedMetric}%\n`;
      rescue += `- Duration: ${rescueProblem.timeframeWeeks} weeks\n\n`;

      // Specific fixes based on problem type
      switch (rescueProblem.problemType) {
        case 'low_ctr':
          rescue += `🔍 **ROOT CAUSE: Thumbnails aren't stopping scrolls**\n\n`;
          rescue += `✅ **THE ONE FIX**\n`;
          rescue += `A/B test these 3 thumbnail styles:\n`;
          rescue += `1. High-contrast colors (neon vs dark)\n`;
          rescue += `2. Facial expressions (shocked vs subtle)\n`;
          rescue += `3. Text placement (top vs center)\n`;
          rescue += `→ Measure CTR on each variation\n`;
          rescue += `→ Double down on winner for next 10 videos\n`;
          rescue += `→ Expected improvement: +0.5-1% CTR within 2 weeks\n`;
          break;

        case 'low_retention':
          rescue += `🔍 **ROOT CAUSE: Content structure is losing viewers**\n\n`;
          rescue += `✅ **THE ONE FIX**\n`;
          rescue += `Apply 3-act structure:\n`;
          rescue += `1. Hook (0-5 sec): Problem statement\n`;
          rescue += `2. Body (5-60%): Solution + stories\n`;
          rescue += `3. Close (60-100%): Call-to-action\n`;
          rescue += `→ Cut 20-30% of filler content\n`;
          rescue += `→ Add pattern interrupts every 30-45 seconds\n`;
          rescue += `→ Expected improvement: +5-10% retention within 3 videos\n`;
          break;

        case 'low_views':
          rescue += `🔍 **ROOT CAUSE: Discovery problem - not in recommendations**\n\n`;
          rescue += `✅ **THE ONE FIX**\n`;
          rescue += `Implement 3 discovery levers:\n`;
          rescue += `1. SEO: Target long-tail keywords (less competition)\n`;
          rescue += `2. Playlists: Add recent uploads to 3 themed playlists\n`;
          rescue += `3. External: Share on Reddit/Communities (not ads)\n`;
          rescue += `→ Focus on ONE keyword per video\n`;
          rescue += `→ Expected improvement: +30-50% views within 2 weeks\n`;
          break;

        case 'stagnant_growth':
          rescue += `🔍 **ROOT CAUSE: Audience plateau - need new positioning**\n\n`;
          rescue += `✅ **THE ONE FIX**\n`;
          rescue += `Test a new content angle:\n`;
          rescue += `→ 3 videos on emerging trend in your niche\n`;
          rescue += `→ Use different thumbnail style\n`;
          rescue += `→ Target new keyword cluster\n`;
          rescue += `→ If CTR/retention improve, shift focus here\n`;
          rescue += `→ Expected improvement: +20% new subscribers within 4 weeks\n`;
          break;

        default:
          rescue += `✅ **THE ONE FIX**\n`;
          rescue += `→ Analyze your top 3 performing videos\n`;
          rescue += `→ Identify common elements: topic, format, length\n`;
          rescue += `→ Create 3 new videos using those elements\n`;
          rescue += `→ Measure results and iterate\n`;
      }

      rescue += `\n⏰ **IMPLEMENTATION TIMELINE**\n`;
      rescue += `- Day 1-2: Planning & setup\n`;
      rescue += `- Day 3-5: Execute fix\n`;
      rescue += `- Week 2: Measure & optimize\n`;
      rescue += `- Week 3+: Document what works`;

      setStrategyPlan(rescue);
      setAnalysis(t('mode3_rescue_plan'));
    } catch (err: any) {
      setAnalysis(t('error_analysis_failed'));
    } finally {
      setIsAnalyzing(false);
      saveToProject();
    }
  };

  // Save data to project
  const saveToProject = () => {
    if (!projectData || !updateProjectData) return;
    
    const updatedProject: ProjectData = {
      ...projectData,
      growth_agent_data: {
        ...(projectData.growth_agent_data || {}),
        mode1_setup: channelSetup,
        mode2_metrics: metrics,
        mode3_problem: rescueProblem,
        mode1_strategy: mode === 'mode1' ? strategyPlan : undefined,
        mode2_analysis: mode === 'mode2' ? analysis : undefined,
        mode3_plan: mode === 'mode3' ? analysis : undefined,
        lastUpdated: Date.now()
      }
    };
    
    updateProjectData(updatedProject);
  };

  // Reset function
  const handleReset = () => {
    saveToProject(); // Save before resetting
    setMode(null);
    setAnalysis('');
    setStrategyPlan('');
    setChannelSetup({
      channelNiche: '',
      targetAudience: '',
      currentSubscribers: 0,
      uploadFrequency: 'weekly',
      mainChallenges: []
    });
    setMetrics({
      weeklyViews: 0,
      weeklySubscribers: 0,
      avgWatchTime: 0,
      ctr: 0,
      avgRetention: 0
    });
  };

  if (!mode) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 flex flex-col">
        <header className="w-full flex items-center justify-between p-4 bg-white/80 dark:bg-gray-800/80 border-b border-gray-200 dark:border-gray-700/50 shrink-0 backdrop-blur-sm">
          <div className="flex items-center gap-3 justify-start">
            <h1 className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tight">{t('channel_growth_manager')}</h1>
          </div>
          {onBack && (
            <Button onClick={onBack} variant="secondary">
              ← {t('back')}
            </Button>
          )}
        </header>
        <main className="flex-1 container mx-auto p-4 sm:p-6 md:p-10">
          <div className="space-y-6">
        <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            🚀 {t('channel_growth_manager')}
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6 text-lg">
            {t('growth_agent_description')}
          </p>

          <div className="mb-6 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {t('which_mode_applies')}
            </p>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Mode 1 */}
          <Card className="hover:shadow-lg transition-all cursor-pointer border-green-200 dark:border-green-800/50">
            <div className="flex flex-col h-full">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                📋 {t('mode1_new_project')}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 flex-1">
                {t('mode1_description')}
              </p>
              <Button 
                onClick={() => setMode('mode1')}
                className="w-full"
              >
                {t('select_mode')}
              </Button>
            </div>
          </Card>

          {/* Mode 2 */}
          <Card className="hover:shadow-lg transition-all cursor-pointer border-blue-200 dark:border-blue-800/50">
            <div className="flex flex-col h-full">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                📊 {t('mode2_weekly_review')}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 flex-1">
                {t('mode2_description')}
              </p>
              <Button 
                onClick={() => setMode('mode2')}
                className="w-full"
              >
                {t('select_mode')}
              </Button>
            </div>
          </Card>

          {/* Mode 3 */}
          <Card className="hover:shadow-lg transition-all cursor-pointer border-red-200 dark:border-red-800/50">
            <div className="flex flex-col h-full">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                🆘 {t('mode3_rescue_mode')}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 flex-1">
                {t('mode3_description')}
              </p>
              <Button 
                onClick={() => setMode('mode3')}
                className="w-full"
              >
                {t('select_mode')}
              </Button>
            </div>
          </Card>
        </div>
      </div>
        </main>
      </div>
    );
  }

  // === MODE 1 FORM ===
  if (mode === 'mode1') {
    return (
      <div className="space-y-6">
        <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              📋 {t('mode1_new_project')}
            </h2>
            <Button variant="ghost" onClick={handleReset} size="sm">
              ← {t('back')}
            </Button>
          </div>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            {t('mode1_setup_description')}
          </p>
        </Card>

        <Card>
          <div className="space-y-4">
            <Input
              id="niche"
              label={t('channel_niche')}
              placeholder={t('niche_placeholder')}
              value={channelSetup.channelNiche}
              onChange={(e) => setChannelSetup({...channelSetup, channelNiche: e.target.value})}
            />

            <Input
              id="audience"
              label={t('target_audience')}
              placeholder={t('audience_placeholder')}
              value={channelSetup.targetAudience}
              onChange={(e) => setChannelSetup({...channelSetup, targetAudience: e.target.value})}
            />

            <Input
              id="subscribers"
              label={t('current_subscribers')}
              type="number"
              value={channelSetup.currentSubscribers}
              onChange={(e) => setChannelSetup({...channelSetup, currentSubscribers: parseInt(e.target.value) || 0})}
            />

            <Select
              label={t('upload_frequency')}
              value={channelSetup.uploadFrequency}
              onChange={(e) => setChannelSetup({...channelSetup, uploadFrequency: e.target.value})}
            >
              <option value="weekly">{t('weekly')}</option>
              <option value="biweekly">{t('biweekly')}</option>
              <option value="monthly">{t('monthly')}</option>
              <option value="multiple_per_week">{t('multiple_per_week')}</option>
            </Select>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-900 dark:text-white">
                {t('main_challenges')}
              </label>
              <div className="space-y-2">
                {challenges.map(challenge => (
                  <label key={challenge} className="flex items-center gap-2 cursor-pointer">
                    <Checkbox
                      checked={channelSetup.mainChallenges.includes(challenge)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setChannelSetup({
                            ...channelSetup,
                            mainChallenges: [...channelSetup.mainChallenges, challenge]
                          });
                        } else {
                          setChannelSetup({
                            ...channelSetup,
                            mainChallenges: channelSetup.mainChallenges.filter(c => c !== challenge)
                          });
                        }
                      }}
                    />
                    <span className="text-sm text-gray-700 dark:text-gray-300">
                      {t(challenge)}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <Button 
          onClick={handleMode1Analysis}
          disabled={isAnalyzing}
          className="w-full md:w-auto"
        >
          {isAnalyzing ? (
            <>
              ⏳ {t('analyzing')}
            </>
          ) : (
            t('create_strategy')
          )}
        </Button>

        {analysis && (
          <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
            <p className="text-blue-700 dark:text-blue-300 font-medium">{analysis}</p>
          </Card>
        )}

        {strategyPlan && (
          <Card>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              {t('strategy_plan')}
            </h3>
            <div className="prose prose-invert max-w-none text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
              {strategyPlan}
            </div>
          </Card>
        )}
      </div>
    );
  }

  // === MODE 2 FORM ===
  if (mode === 'mode2') {
    return (
      <div className="space-y-6">
        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              📊 {t('mode2_weekly_review')}
            </h2>
            <Button variant="ghost" onClick={handleReset} size="sm">
              ← {t('back')}
            </Button>
          </div>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            {t('mode2_analysis_description')}
          </p>
        </Card>

        <Card>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              id="views"
              label={t('weekly_views')}
              type="number"
              value={metrics.weeklyViews || ''}
              onChange={(e) => setMetrics({...metrics, weeklyViews: parseInt(e.target.value) || 0})}
            />

            <Input
              id="subscribers"
              label={t('weekly_subscribers')}
              type="number"
              value={metrics.weeklySubscribers || ''}
              onChange={(e) => setMetrics({...metrics, weeklySubscribers: parseInt(e.target.value) || 0})}
            />

            <Input
              id="retention"
              label={t('avg_retention')}
              type="number"
              placeholder="0-100%"
              value={metrics.avgRetention || ''}
              onChange={(e) => setMetrics({...metrics, avgRetention: parseInt(e.target.value) || 0})}
            />

            <Input
              id="ctr"
              label={t('avg_ctr')}
              type="number"
              placeholder="0-100%"
              value={metrics.ctr || ''}
              onChange={(e) => setMetrics({...metrics, ctr: parseInt(e.target.value) || 0})}
            />

            <Input
              id="watchTime"
              label={t('avg_watch_time')}
              type="number"
              placeholder={t('in_minutes')}
              value={metrics.avgWatchTime || ''}
              onChange={(e) => setMetrics({...metrics, avgWatchTime: parseInt(e.target.value) || 0})}
            />

            <Input
              id="topTopic"
              label={t('top_performing_topic')}
              value={metrics.topPerformingTopic || ''}
              onChange={(e) => setMetrics({...metrics, topPerformingTopic: e.target.value})}
            />
          </div>
        </Card>

        <Button 
          onClick={handleMode2Analysis}
          disabled={isAnalyzing}
          className="w-full md:w-auto"
        >
          {isAnalyzing ? (
            <>
              ⏳ {t('analyzing')}
            </>
          ) : (
            t('analyze_performance')
          )}
        </Button>

        {analysis && (
          <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
            <p className="text-blue-700 dark:text-blue-300 font-medium">{analysis}</p>
          </Card>
        )}

        {strategyPlan && (
          <Card>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              {t('diagnosis')}
            </h3>
            <div className="prose prose-invert max-w-none text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
              {strategyPlan}
            </div>
          </Card>
        )}
      </div>
    );
  }

  // === MODE 3 FORM ===
  if (mode === 'mode3') {
    return (
      <div className="space-y-6">
        <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              🆘 {t('mode3_rescue_mode')}
            </h2>
            <Button variant="ghost" onClick={handleReset} size="sm">
              ← {t('back')}
            </Button>
          </div>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            {t('mode3_rescue_description')}
          </p>
        </Card>

        <Card>
          <div className="space-y-4">
            <Select
              label={t('problem_type')}
              value={rescueProblem.problemType}
              onChange={(e) => setRescueProblem({...rescueProblem, problemType: e.target.value as any})}
            >
              <option value="low_ctr">{t('low_ctr')}</option>
              <option value="low_retention">{t('low_retention')}</option>
              <option value="low_views">{t('low_views')}</option>
              <option value="stagnant_growth">{t('stagnant_growth')}</option>
              <option value="other">{t('other')}</option>
            </Select>

            <TextArea
              id="description"
              label={t('problem_description')}
              placeholder={t('describe_problem')}
              value={rescueProblem.description}
              onChange={(e) => setRescueProblem({...rescueProblem, description: e.target.value})}
              rows={4}
            />

            <Input
              id="metric"
              label={t('affected_metric_value')}
              type="number"
              placeholder="0-100%"
              value={rescueProblem.affectedMetric}
              onChange={(e) => setRescueProblem({...rescueProblem, affectedMetric: parseInt(e.target.value) || 0})}
            />

            <Input
              id="timeframe"
              label={t('problem_duration_weeks')}
              type="number"
              value={rescueProblem.timeframeWeeks}
              onChange={(e) => setRescueProblem({...rescueProblem, timeframeWeeks: parseInt(e.target.value) || 4})}
            />
          </div>
        </Card>

        <Button 
          onClick={handleMode3Analysis}
          disabled={isAnalyzing}
          className="w-full md:w-auto"
        >
          {isAnalyzing ? (
            <>
              ⏳ {t('analyzing')}
            </>
          ) : (
            t('get_rescue_plan')
          )}
        </Button>

        {analysis && (
          <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
            <p className="text-red-700 dark:text-red-300 font-medium">{analysis}</p>
          </Card>
        )}

        {strategyPlan && (
          <Card>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              {t('rescue_plan')}
            </h3>
            <div className="prose prose-invert max-w-none text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
              {strategyPlan}
            </div>
          </Card>
        )}
      </div>
    );
  }

  return null;
};

export default YouTubeChannelGrowthAgent;
