import type { Metadata } from 'next';
import { LoginPageView } from '../../components/PageViews';

export const metadata: Metadata = {
  title: 'Sign In | Propily',
  description:
    'Sign in to your Propily UK estate and letting agency workspace.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginRoute() {
  return <LoginPageView />;
}
