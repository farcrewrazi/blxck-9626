export { initAudio, playSfx, getAudioSettings, updateAudioSettings, type SfxName } from "@/lib/audio/sfx";
export {
  initMusic,
  startMusic,
  stopMusic,
  setMusicIntensity,
  setMusicVolume,
  setMusicMuted,
  syncMusicSettings,
  unlockMusic,
  isMusicPlaying,
  getCurrentTrack,
  previewTrack,
  stopPreview,
} from "@/lib/audio/music";
export { getSettings, patchSettings, type AudioSettings } from "@/lib/audio/settings";
