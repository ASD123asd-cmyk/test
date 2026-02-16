import { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import type { User, Session } from '@supabase/supabase-js';

interface UserSettings {
  gemini_api_key?: string;
  pexels_api_key?: string;
  elevenlabs_api_key?: string;
  gemini_tts_api_key?: string;
  openrouter_api_key?: string;
  custom_api_url?: string;
  custom_api_key?: string;
  custom_model_name?: string;
  nano_banana_api_key?: string;
  youtube_api_key?: string;
  google_analytics_key?: string;
  selected_ai_provider?: string;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isConfigured: boolean;
  signUp: (email: string, password: string) => Promise<{ error: string | null }>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  saveSettings: (settings: UserSettings) => Promise<void>;
  loadSettings: () => Promise<UserSettings | null>;
  saveProjects: (projects: any[]) => Promise<void>;
  loadProjects: () => Promise<any[]>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    if (!supabase || !isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = useCallback(async (email: string, password: string) => {
    if (!supabase) return { error: 'Supabase not configured' };
    try {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) return { error: error.message };
      return { error: null };
    } catch (err: any) {
      if (err.message === 'Failed to fetch') {
        return { error: 'Cannot connect to Supabase. Please check your Project URL is correct.' };
      }
      return { error: err.message || 'Unknown error' };
    }
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) return { error: 'Supabase not configured' };
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { error: error.message };
      return { error: null };
    } catch (err: any) {
      if (err.message === 'Failed to fetch') {
        return { error: 'Cannot connect to Supabase. Please check your Project URL is correct.' };
      }
      return { error: err.message || 'Unknown error' };
    }
  }, []);

  const signOut = useCallback(async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setSession(null);
  }, []);

  const getAuthHeaders = useCallback(async (): Promise<Record<string, string>> => {
    if (!supabase || !session) return { 'Content-Type': 'application/json' };
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token || '';
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    };
  }, [session]);

  const saveSettings = useCallback(async (settings: UserSettings) => {
    if (!user) return;
    try {
      const headers = await getAuthHeaders();
      const response = await fetch('/api/user-settings', {
        method: 'POST',
        headers,
        body: JSON.stringify({ settings }),
      });
      if (!response.ok) throw new Error('Failed to save settings');
    } catch (err) {
      console.error('Error saving settings:', err);
    }
  }, [user, getAuthHeaders]);

  const loadSettings = useCallback(async (): Promise<UserSettings | null> => {
    if (!user) return null;
    try {
      const headers = await getAuthHeaders();
      const response = await fetch(`/api/user-settings/${user.id}`, { headers });
      if (!response.ok) return null;
      const data = await response.json();
      return data.settings || null;
    } catch (err) {
      console.error('Error loading settings:', err);
      return null;
    }
  }, [user, getAuthHeaders]);

  const saveProjects = useCallback(async (projects: any[]) => {
    if (!user) return;
    try {
      const headers = await getAuthHeaders();
      const response = await fetch('/api/user-projects', {
        method: 'POST',
        headers,
        body: JSON.stringify({ projects }),
      });
      if (!response.ok) throw new Error('Failed to save projects');
    } catch (err) {
      console.error('Error saving projects:', err);
    }
  }, [user, getAuthHeaders]);

  const loadProjects = useCallback(async (): Promise<any[]> => {
    if (!user) return [];
    try {
      const headers = await getAuthHeaders();
      const response = await fetch(`/api/user-projects/${user.id}`, { headers });
      if (!response.ok) return [];
      const data = await response.json();
      return data.projects || [];
    } catch (err) {
      console.error('Error loading projects:', err);
      return [];
    }
  }, [user, getAuthHeaders]);

  return (
    <AuthContext.Provider value={{ user, session, loading, isConfigured: isSupabaseConfigured, signUp, signIn, signOut, saveSettings, loadSettings, saveProjects, loadProjects }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
