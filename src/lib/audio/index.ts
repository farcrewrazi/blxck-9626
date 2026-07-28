export { initAudio, playSfx, getAudioSettings, updateAudioSettings, type SfxName } from "@/lib/audio/sfx";
export {
  initMusic,
  startMusic,
  stopMusic,
  setMusicIntensity,
  setMusicVolume,
  setMusicMuted,
  isMusicPlaying,
  getCurrentTrack,
  previewTrack,
  stopPreview,
} from "@/lib/audio/music";
export { loadAudioSettings, saveAudioSettings, type AudioSettings } from "@/lib/audio/settings";
