
export enum Level {
  A1 = 'A1 (Inicial)',
  A2 = 'A2 (Básico)',
  B1 = 'B1 (Intermedio)',
  B2 = 'B2 (Intermedio Alto)',
  C1 = 'C1 (Avanzado)',
  C2 = 'C2 (Maestría)'
}

export enum TargetAudience {
  Children = 'Niños',
  Teens = 'Adolescentes',
  Adults = 'Adultos',
  Business = 'Fines Específicos/Negocios'
}

export enum MicrotareaTemplate {
  TikTok = 'Guion de TikTok / Reel',
  Twitter = 'Hilo de Twitter (X)',
  Instagram = 'Carrusel de Instagram',
  WhatsApp = 'Dilema en grupo de WhatsApp',
  Podcast = 'Snippet de Podcast / Nota de voz',
  SocialPost = 'Post para Redes Sociales',
  Dialogue = 'Diálogo corto / Chat',
  Custom = 'Sorpréndeme (Aleatorio)'
}

export interface Microtarea {
  instruction: string;
  activity: string;
  estimatedTime: string;
}

export interface Worksheet {
  title: string;
  level: Level;
  targetAudience: TargetAudience;
  grammarPoints: string[];
  vocabulary: string[];
  microtarea: Microtarea;
  teacherNotes: string;
  culturalNote?: string;
  imageUrl?: string;
}

export interface GenerationState {
  loading: boolean;
  error: string | null;
  worksheet: Worksheet | null;
}
