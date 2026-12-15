import { router } from 'expo-router';
import { Onboarding } from '@/screens/Onboarding';

export default function Setup() {
  return <Onboarding onDone={() => router.back()} />;
}
