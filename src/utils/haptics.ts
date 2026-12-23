import { Haptics, ImpactStyle } from '@capacitor/haptics';

export async function hapticLight(): Promise<void> {
  try {
    await Haptics.impact({ style: ImpactStyle.Light });
  } catch {
    try {
      navigator.vibrate?.(10);
    } catch {
      // No-op on unsupported environments
    }
  }
}

export async function hapticMedium(): Promise<void> {
  try {
    await Haptics.impact({ style: ImpactStyle.Medium });
  } catch {
    try {
      navigator.vibrate?.(18);
    } catch {
      // No-op
    }
  }
}
