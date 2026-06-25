import { redirect } from 'next/navigation';

export default function RootPage() {
  // Automatically redirects the user to the login screen
  redirect('/auth/login');
}