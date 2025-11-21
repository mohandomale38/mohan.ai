export enum Sender {
  User = 'user',
  Bot = 'bot'
}

export interface Message {
  id: string;
  text: string;
  sender: Sender;
  timestamp: Date;
  isError?: boolean;
}

export interface Suggestion {
  label: string;
  prompt: string;
  icon?: string;
}

export enum AppState {
  Idle = 'idle',
  Loading = 'loading',
  Streaming = 'streaming',
  Error = 'error'
}