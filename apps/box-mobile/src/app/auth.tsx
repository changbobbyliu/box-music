import { AuthPage } from '@boobareth/ui';
import { useSession } from '~mobile/session';

export default function AuthRoute() {
  const { signIn } = useSession();
  return <AuthPage onSignIn={signIn} onSignUp={signIn} />;
}
