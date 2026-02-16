import { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { STAGE_DEFINITIONS } from './constants';
import { useYouTubeWorkflow } from './hooks/autotube/useYouTubeWorkflow';
import { useSettings, SettingsProvider } from './contexts/SettingsContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ProjectData } from './types';
import StageSidebar from './components/autotube/StageSidebar';
import NicheSelection from './components/autotube/stages/NicheSelection';
import IdeaGeneration from './components/autotube/stages/IdeaGeneration';
import ScriptWriting from './components/autotube/stages/ScriptWriting';
import VoiceGeneration from './components/autotube/stages/VoiceGeneration';
import ScriptToScenes from './components/autotube/stages/ScriptToScenes';
import AutoMontage from './components/autotube/stages/AutoMontage';
import SeoOptimization from './components/autotube/stages/SeoOptimization';
import ThumbnailGeneration from './components/autotube/stages/ThumbnailGeneration';
import ProjectManagement from './components/autotube/stages/ProjectManagement';
import SettingsPopover from './components/autotube/SettingsPopover';
import { LogoIcon } from './components/autotube/icons/LogoIcon';
import LandingPage from './components/autotube/LandingPage';
import ProjectList from './components/autotube/ProjectList';
import Spinner from './components/autotube/ui/Spinner';
import IslamicBanner from './components/autotube/IslamicBanner';
import LanguageSwitcher from './components/autotube/LanguageSwitcher';
import ThemeSwitcher from './components/autotube/ThemeSwitcher';
import { VideoLibrary } from './components/autotube/VideoLibrary';
import YouTubeChannelGrowthAgent from './components/autotube/YouTubeChannelGrowthAgent';
import AuthPage from './components/autotube/AuthPage';

type View = 'loading' | 'auth' | 'landing' | 'list' | 'workflow' | 'video-library' | 'growth-agent';

const AutoTubeApp = () => {
  const [view, setView] = useState<View>('loading');
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [activeProject, setActiveProject] = useState<ProjectData | null>(null);
  const [userId, setUserId] = useState<string>('');
  const { t } = useSettings();
  const [isBannerVisible, setIsBannerVisible] = useState(true);
  const { user, loading: authLoading, isConfigured: supabaseConfigured, signOut, saveSettings, loadSettings, saveProjects, loadProjects } = useAuth();
  const [skippedAuth, setSkippedAuth] = useState(false);
  const syncDoneRef = useRef(false);
  
  const workflow = useYouTubeWorkflow(activeProject);

  const syncFromServer = useCallback(async () => {
    if (!user || syncDoneRef.current) return;
    syncDoneRef.current = true;

    try {
      const serverSettings = await loadSettings();
      const allKeys = [
        'gemini_api_key', 'pexels_api_key', 'elevenlabs_api_key',
        'gemini_tts_api_key', 'openrouter_api_key', 'custom_api_url',
        'custom_api_key', 'custom_model_name', 'nano_banana_api_key',
        'youtube_api_key', 'google_analytics_key', 'selected_ai_provider'
      ];

      const localHasKeys = allKeys.some(k => localStorage.getItem(k));

      if (serverSettings && Object.keys(serverSettings).length > 0) {
        const settings = serverSettings as Record<string, string>;
        allKeys.forEach(key => {
          if (settings[key]) {
            localStorage.setItem(key, settings[key]);
          }
        });
      } else if (localHasKeys) {
        const localSettings: Record<string, string> = {};
        allKeys.forEach(key => {
          const val = localStorage.getItem(key);
          if (val) localSettings[key] = val;
        });
        if (Object.keys(localSettings).length > 0) {
          await saveSettings(localSettings);
        }
      }

      const serverProjects = await loadProjects();
      let localProjects: any[] = [];
      try {
        localProjects = JSON.parse(localStorage.getItem('autotube_projects') || '[]');
      } catch {}

      if (serverProjects.length > 0 && localProjects.length === 0) {
        localStorage.setItem('autotube_projects', JSON.stringify(serverProjects));
      } else if (serverProjects.length === 0 && localProjects.length > 0) {
        await saveProjects(localProjects);
      } else if (serverProjects.length > 0 && localProjects.length > 0) {
        const mergedMap = new Map<string, any>();
        serverProjects.forEach((p: any) => mergedMap.set(p.id, p));
        localProjects.forEach((p: any) => mergedMap.set(p.id, p));
        const merged = Array.from(mergedMap.values());
        localStorage.setItem('autotube_projects', JSON.stringify(merged));
        await saveProjects(merged);
      }
    } catch (err) {
      console.error('Sync error:', err);
    }
  }, [user, loadSettings, loadProjects, saveSettings, saveProjects]);

  const syncToServer = useCallback(async () => {
    if (!user) return;

    const keys = [
      'gemini_api_key', 'pexels_api_key', 'elevenlabs_api_key',
      'gemini_tts_api_key', 'openrouter_api_key', 'custom_api_url',
      'custom_api_key', 'custom_model_name', 'nano_banana_api_key',
      'youtube_api_key', 'google_analytics_key', 'selected_ai_provider'
    ];
    const settings: Record<string, string> = {};
    keys.forEach(key => {
      const val = localStorage.getItem(key);
      if (val) settings[key] = val;
    });
    if (Object.keys(settings).length > 0) {
      await saveSettings(settings);
    }

    try {
      const localProjects = JSON.parse(localStorage.getItem('autotube_projects') || '[]');
      if (localProjects.length > 0) {
        await saveProjects(localProjects);
      }
    } catch {}
  }, [user, saveSettings, saveProjects]);

  useEffect(() => {
    if (authLoading) return;

    if (supabaseConfigured && !user && !skippedAuth) {
      setView('auth');
      return;
    }

    const initApp = async () => {
      if (user) {
        setUserId(user.id);
        localStorage.setItem('autotube_user_id', user.id);
        await syncFromServer();
      } else {
        let storedUserId = localStorage.getItem('autotube_user_id');
        if (!storedUserId) {
          storedUserId = crypto.randomUUID();
          localStorage.setItem('autotube_user_id', storedUserId);
        }
        setUserId(storedUserId);
      }

      const geminiKey = localStorage.getItem('gemini_api_key');
      const openrouterKey = localStorage.getItem('openrouter_api_key');
      const pexelsKey = localStorage.getItem('pexels_api_key');
      const hasAiKey = geminiKey || openrouterKey;
      const hasRequiredKeys = hasAiKey && pexelsKey;

      if (!hasRequiredKeys) {
        setView('landing');
        return;
      }

      try {
        const savedProjects = JSON.parse(localStorage.getItem('autotube_projects') || '[]') as ProjectData[];
        setProjects(savedProjects);
        if (savedProjects.length > 0) {
          setView('list');
        } else {
          handleStartNewProject();
        }
      } catch (error) {
        console.error("Failed to parse projects from localStorage", error);
        localStorage.removeItem('autotube_projects');
        handleStartNewProject();
      }
    };

    initApp();
  }, [authLoading, user, skippedAuth, supabaseConfigured]);

  const saveActiveProject = useCallback((updatedData: ProjectData) => {
    setProjects(currentProjects => {
        const projectExists = currentProjects.some(p => p.id === updatedData.id);
        let newProjects;
        if (projectExists) {
            newProjects = currentProjects.map(p => p.id === updatedData.id ? updatedData : p);
        } else {
            newProjects = [...currentProjects, updatedData];
        }
        localStorage.setItem('autotube_projects', JSON.stringify(newProjects));
        if (user) {
          saveProjects(newProjects).catch(err => console.error('Project sync error:', err));
        }
        return newProjects;
    });
  }, [user, saveProjects]);

  useEffect(() => {
    if (workflow.projectData && workflow.projectData.id && workflow.projectData.name) {
      saveActiveProject(workflow.projectData);
      setActiveProject(workflow.projectData);
    }
  }, [workflow.projectData, saveActiveProject]);

  const handleKeysSaved = () => {
    if (user) {
      syncToServer();
    }
    window.location.reload();
  };

  const handleSelectProject = (project: ProjectData) => {
    setActiveProject(project);
    workflow.loadProject(project, 1);
    setView('workflow');
  };

  const handleStartNewProject = () => {
    const newProject: ProjectData = {
        id: crypto.randomUUID(),
        name: '', 
    };
    setActiveProject(newProject);
    workflow.loadProject(newProject, 0);
    setView('workflow');
  };
  
  const handleDeleteProject = useCallback((projectId: string) => {
    setProjects(currentProjects => {
      const newProjects = currentProjects.filter(p => p.id !== projectId);
      localStorage.setItem('autotube_projects', JSON.stringify(newProjects));
      if (user) {
        saveProjects(newProjects).catch(err => console.error('Project sync error:', err));
      }
      return newProjects;
    });
  }, [user, saveProjects]);

  const handleReturnToList = () => {
    setActiveProject(null);
    setView('list');
  };

  const handleOpenGrowthAgent = () => {
    setView('growth-agent');
  };

  const handleReturnFromGrowthAgent = () => {
    setView('list');
  };

  const handleLogout = async () => {
    await signOut();
    syncDoneRef.current = false;
    setSkippedAuth(false);
    setView('auth');
  };

  const handleSkipAuth = () => {
    setSkippedAuth(true);
  };

  const STAGES = useMemo(() => STAGE_DEFINITIONS.map(s => ({
    stage_name: t(s.name_key),
    description: t(s.description_key),
  })), [t]);

  const renderCurrentStage = () => {
    const baseProps = { 
        projectData: workflow.projectData, 
        updateProjectData: workflow.updateProjectData, 
        goToNextStage: workflow.goToNextStage 
    };
    const stagePropsWithNav = { ...baseProps, goToStage: workflow.goToStage };

    switch (workflow.currentStageIndex) {
      case 0: return <NicheSelection {...baseProps} skipToStage={workflow.skipToStage} />;
      case 1: return <IdeaGeneration {...stagePropsWithNav} />;
      case 2: return <SeoOptimization {...stagePropsWithNav} />;
      case 3: return <ThumbnailGeneration {...stagePropsWithNav} />;
      case 4: return <ScriptWriting {...stagePropsWithNav} />;
      case 5: return <VoiceGeneration {...stagePropsWithNav} />;
      case 6: return <ScriptToScenes {...stagePropsWithNav} />;
      case 7: return <AutoMontage {...stagePropsWithNav} />;
      case 8: return <YouTubeChannelGrowthAgent {...baseProps} />;
      case 9: return <ProjectManagement {...baseProps} resetWorkflow={workflow.resetWorkflow} onReturnToList={handleReturnToList} />;
      default: return <div>{t('unknown_stage')}</div>;
    }
  };

  const LogoutButton = () => {
    if (!user) return null;
    return (
      <button
        onClick={handleLogout}
        className="px-3 py-1.5 text-xs font-bold rounded-lg bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 transition-all"
        data-testid="button-logout"
      >
        {t('auth_logout')}
      </button>
    );
  };
  
  if (view === 'loading' || authLoading) {
    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
            <Spinner />
        </div>
    );
  }

  if (view === 'auth') {
    return <AuthPage onSkip={handleSkipAuth} />;
  }
  
  if (view === 'landing') {
    return <LandingPage onStart={handleKeysSaved} onOpenGrowthAgent={handleOpenGrowthAgent} />;
  }
  
  if (view === 'list' || view === 'workflow' || view === 'video-library' || view === 'growth-agent') {
      return (
        <>
            {view === 'list' && (
                <ProjectList projects={projects} onSelectProject={handleSelectProject} onNewProject={handleStartNewProject} onDeleteProject={handleDeleteProject} onOpenGrowthAgent={handleOpenGrowthAgent} logoutButton={<LogoutButton />} />
            )}

            {view === 'growth-agent' && (
                <YouTubeChannelGrowthAgent onBack={handleReturnFromGrowthAgent} />
            )}

            {view === 'video-library' && userId && (
                <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
                    <header className="relative z-10 w-full flex items-center justify-between px-6 py-3.5 bg-white/85 dark:bg-gray-800/85 border-b-2 border-gray-200 dark:border-gray-700/50 shrink-0 backdrop-blur-xl shadow-md">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setView('list')}
                                className="px-4 py-2 text-sm font-bold rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600 transition-all"
                            >
                                {t('back_to_projects')}
                            </button>
                        </div>
                        <div className="flex items-center gap-3">
                            <LogoutButton />
                            <ThemeSwitcher />
                            <LanguageSwitcher />
                        </div>
                    </header>
                    <main className="p-6">
                        <VideoLibrary userId={userId} />
                    </main>
                </div>
            )}
            
            {view === 'workflow' && activeProject && (
                <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-800 dark:text-gray-200 flex flex-col">
                    <header className="relative z-10 w-full flex items-center justify-between px-6 py-3.5 bg-white/85 dark:bg-gray-800/85 border-b-2 border-gray-200 dark:border-gray-700/50 shrink-0 backdrop-blur-xl shadow-md">
                        <div className="flex items-center gap-4">
                            <SettingsPopover />
                        </div>
                        <div className="flex items-center gap-3 justify-start">
                            <h1 className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tight truncate">{activeProject?.name || t('new_project')}</h1>
                            <LogoIcon className="w-8 h-8" />
                            <div className="flex items-center gap-1">
                                <LogoutButton />
                                <ThemeSwitcher />
                                <LanguageSwitcher />
                            </div>
                        </div>
                    </header>
                    
                    <div className="flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-[1fr_18rem]">
                        <>
                                <main className="flex-1 p-3 sm:p-5 md:p-8 flex flex-col overflow-y-auto">
                                    {isBannerVisible && <IslamicBanner onClose={() => setIsBannerVisible(false)} />}
                                    <div className="flex-1 flex flex-col bg-white/80 dark:bg-gray-800/50 rounded-2xl border-2 border-gray-200/50 dark:border-gray-700/30 shadow-2xl shadow-blue-500/5 backdrop-blur-sm overflow-hidden">
                                        <div className="p-6 border-b-2 border-gray-100 dark:border-gray-700/50 bg-gradient-to-r from-gray-100 to-gray-100 dark:from-gray-800/50 dark:to-gray-800/30">
                                            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">{STAGES[workflow.currentStageIndex]?.stage_name}</h2>
                                            <p className="text-gray-600 dark:text-gray-400 mt-2 font-medium">{STAGES[workflow.currentStageIndex]?.description}</p>
                                        </div>
                                        <div className="flex-1 p-6 overflow-y-auto">
                                            <div key={workflow.currentStageIndex} className="animate-fade-in-stage">
                                                {renderCurrentStage()}
                                            </div>
                                        </div>
                                    </div>
                                </main>
                                <StageSidebar
                                    stages={STAGES}
                                    currentStageIndex={workflow.currentStageIndex}
                                    completedStages={workflow.completedStages}
                                    maxStageReached={workflow.maxStageReached}
                                    goToStage={workflow.goToStage}
                                />
                            </>
                    </div>

                    <footer className="w-full p-4 text-center text-xs text-gray-600 dark:text-gray-500 border-t-2 border-gray-200 dark:border-gray-700/50 shrink-0 bg-white/50 dark:bg-gray-800/30 backdrop-blur-sm">
                        <button onClick={handleReturnToList} className="hover:underline hover:text-gray-800 dark:hover:text-gray-300 transition-colors font-medium" data-testid="button-back-projects">{t('back_to_projects')}</button>
                        <span className="mx-2 text-gray-400">|</span>
                        <a href="https://www.instagram.com/autotubex/" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-gray-800 dark:hover:text-gray-300 transition-colors font-medium">{t('contact_us')}</a>
                        <span className="mx-2 text-gray-400">|</span>
                        <span className="text-gray-500 dark:text-gray-600">{t('footer_copyright')}</span>
                    </footer>
                </div>
            )}
        </>
      );
  }
  
  return <LandingPage onStart={handleKeysSaved} onOpenGrowthAgent={handleOpenGrowthAgent} />;
};

function App() {
  return (
    <SettingsProvider>
      <AuthProvider>
        <AutoTubeApp />
      </AuthProvider>
    </SettingsProvider>
  );
}

export default App;
