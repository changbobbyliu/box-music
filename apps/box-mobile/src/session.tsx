import { createContext, type ReactNode, use, useState } from 'react';

type User = { name: string; email: string };

type Session = {
  user: User | null;
  signIn: (values: { email: string; password: string; name?: string }) => Promise<void>;
  signOut: () => void;
};

const SessionContext = createContext<Session | null>(null);

/** This address always fails, so the error state can be seen without a backend. */
const FAILING_EMAIL = 'fail@example.com';

/**
 * Simulated auth: any valid email and password works, nothing is sent anywhere, and the session
 * ends when the app closes. Replace `signIn` with a real call when the backend is ready.
 */
export function SessionProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const signIn: Session['signIn'] = async ({ email, name }) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    if (email.toLowerCase() === FAILING_EMAIL) throw new Error('Invalid email or password');
    setUser({ email, name: name || (email.split('@')[0] ?? email) });
  };

  return (
    <SessionContext value={{ user, signIn, signOut: () => setUser(null) }}>
      {children}
    </SessionContext>
  );
}

export function useSession() {
  const session = use(SessionContext);
  if (!session) throw new Error('useSession must be used inside <SessionProvider>');
  return session;
}
