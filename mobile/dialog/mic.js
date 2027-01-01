import {requestRecordingPermissionsAsync,setAudioModeAsync,useAudioStream} from 'expo-audio';
export const allowed=async()=>(await requestRecordingPermissionsAsync()).granted;
export const mode=rec=>setAudioModeAsync({allowsRecording:rec,playsInSilentMode:true});
export const useMic=onBuffer=>useAudioStream({sampleRate:16000,channels:1,encoding:'float32',onBuffer}).stream;
