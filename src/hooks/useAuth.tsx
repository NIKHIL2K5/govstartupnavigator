
import { useState, useEffect, createContext, useContext } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface Profile {
  id: string;
  email: string;
  name: string | null;
  role: 'student' | 'startup' | 'official';
  organization: string | null;
  created_at: string;
  updated_at: string;
}

interface AuthState {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  loading: boolean;
}

interface AuthContextType extends AuthState {
  signUp: (email: string, password: string, name?: string, role?: 'student' | 'startup' | 'official') => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  isRole: (role: string) => boolean;
  canAccessStartupDashboard: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    session: null,
    profile: null,
    loading: true,
  });

  useEffect(() => {
    let mounted = true;

    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('Auth state changed:', event, session);
        
        if (!mounted) return;

        if (session?.user) {
          // Create a minimal profile if one doesn't exist
          setTimeout(async () => {
            try {
              // Try to get existing profile first
              const { data: existingProfile } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', session.user.id)
                .single();

              let profile = existingProfile;

              // If no profile exists, create one
              if (!existingProfile) {
                const email = session.user.email || '';
                let role: 'student' | 'startup' | 'official' = 'student';
                
                // Determine role based on email
                if (email.endsWith('org.in')) {
                  role = 'startup';
                } else if (email.includes('gov.') || email.includes('official')) {
                  role = 'official';
                }

                const { data: newProfile } = await supabase
                  .from('profiles')
                  .insert({
                    id: session.user.id,
                    email: email,
                    name: session.user.user_metadata?.name || email.split('@')[0],
                    role: role,
                    organization: role === 'startup' ? 'Partner Organization' : null
                  })
                  .select()
                  .single();

                profile = newProfile;
              }

              if (mounted && profile) {
                setAuthState({
                  user: session.user,
                  session,
                  profile: profile as Profile,
                  loading: false,
                });
              }
            } catch (error) {
              console.error('Error handling profile:', error);
              if (mounted) {
                setAuthState({
                  user: session.user,
                  session,
                  profile: null,
                  loading: false,
                });
              }
            }
          }, 0);
        } else {
          if (mounted) {
            setAuthState({
              user: null,
              session: null,
              profile: null,
              loading: false,
            });
          }
        }
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session && mounted) {
        // The auth state change listener will handle the session
        console.log('Found existing session');
      } else if (mounted) {
        setAuthState(prev => ({ ...prev, loading: false }));
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signUp = async (email: string, password: string, name?: string, role?: 'student' | 'startup' | 'official') => {
    try {
      const redirectUrl = `${window.location.origin}/`;
      
      // Determine role if not provided
      let userRole = role;
      if (!userRole) {
        if (email.endsWith('org.in')) {
          userRole = 'startup';
        } else if (email.includes('gov.') || email.includes('official')) {
          userRole = 'official';
        } else {
          userRole = 'student';
        }
      }

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: redirectUrl,
          data: {
            name: name || email.split('@')[0],
            role: userRole
          }
        }
      });

      if (error) {
        console.error('Sign up error:', error);
        return { error };
      }

      // If signup was successful and user is confirmed immediately
      if (data.user && !data.user.email_confirmed_at) {
        toast.success('Please check your email to confirm your account!');
      } else if (data.user) {
        toast.success('Account created successfully!');
      }

      return { error: null };
    } catch (error) {
      console.error('Sign up error:', error);
      return { error };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.error('Sign in error:', error);
        return { error };
      }

      return { error: null };
    } catch (error) {
      console.error('Sign in error:', error);
      return { error };
    }
  };

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error('Sign out error:', error);
        toast.error('Error signing out');
      } else {
        toast.success('Signed out successfully');
      }
    } catch (error) {
      console.error('Sign out error:', error);
      toast.error('Error signing out');
    }
  };

  const isRole = (role: string) => {
    return authState.profile?.role === role;
  };

  const canAccessStartupDashboard = () => {
    return authState.profile?.email?.endsWith('org.in') || authState.profile?.role === 'startup';
  };

  return (
    <AuthContext.Provider value={{
      ...authState,
      signUp,
      signIn,
      signOut,
      isRole,
      canAccessStartupDashboard,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
