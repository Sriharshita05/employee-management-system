import { useEffect, useState } from 'react';
import { getSettings, updateSettings, resetSettings, subscribeSettings } from '../utils/settingsStore';

export function useSettings() {
  const [settings, setSettings] = useState(getSettings());

  useEffect(() => subscribeSettings(setSettings), []);

  return { settings, updateSettings, resetSettings };
}
