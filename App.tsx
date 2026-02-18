import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useStore } from './src/store/useStore';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Check if already hydrated (e.g. synchronous localStorage on web)
    if (useStore.persist.hasHydrated()) {
      setHydrated(true);
      return;
    }
    // Otherwise wait for async hydration (AsyncStorage on mobile)
    const unsub = useStore.persist.onFinishHydration(() => {
      setHydrated(true);
    });
    return unsub;
  }, []);

  // Hydration check is also done inside individual screens via _hasHydrated flag,
  // so we can render the navigator immediately — screens show a spinner until ready.
  return (
    <>
      <StatusBar style="light" />
      <AppNavigator />
    </>
  );
}
