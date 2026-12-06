export type ModuleType = "CO" | "CE" | "EE" | "EO" | "ANNALES" | "BARÈME" | "ADMIN" | "SCORES";

export type LevelCECRL = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export interface QuestionOption {
  id: "A" | "B" | "C" | "D";
  text: string;
  speakerRole?: string;
  speakerGender?: "female" | "male";
}

export interface COQuestion {
  id: string;
  number: number;
  level: LevelCECRL;
  audioType: "message_vocal" | "annonce_publique" | "dialogue_quotidien" | "emission_radio" | "interview_expert" | "sondage_rue";
  audioScript?: string;
  script?: string;
  questionText: string;
  options: QuestionOption[];
  correctAnswer: "A" | "B" | "C" | "D";
  explanation: string;
  speakers?: { name: string; voice: string }[];
  contextNote?: string;
  context?: string;
  accent?: "Canadien (Québécois)" | "Métropolitain (France)" | "International / Afrique Francophone";
  backgroundAtmosphere?: string;
  timeLimitSeconds?: number;
  imageUrl?: string;
  imageAlt?: string;
  isImageQuestion?: boolean;
}

export interface CEQuestion {
  id: string;
  number: number;
  level: LevelCECRL;
  textCategory?: "annonce" | "courriel" | "article_presse" | "opinion" | "communique_officiel" | "extrait_essai";
  category?: "annonce" | "courriel" | "article_presse" | "opinion" | "communique_officiel" | "extrait_essai";
  textTitle?: string;
  textContent?: string;
  textSnippet?: string;
  questionText: string;
  options: QuestionOption[];
  correctAnswer: "A" | "B" | "C" | "D";
  explanation: string;
  timeLimitSeconds?: number;
}

export interface TcfSeries<T> {
  id: string;
  seriesNumber: number;
  title: string;
  badge: string;
  description: string;
  questionCount: number;
  questions: T[];
}

export interface EETopic {
  id: string;
  year: number; // 2018 to 2026
  session?: string;
  taskNumber: 1 | 2 | 3;
  title: string;
  prompt: string;
  targetLevel: LevelCECRL;
  minWords: number;
  maxWords: number;
  theme: string;
  sampleOutline: string[];
  keyVocabulary: string[];
  examinerTips: string;
}

export interface EOTopic {
  id: string;
  year: number; // 2018 to 2026
  session?: string;
  taskNumber: 1 | 2 | 3;
  title: string;
  prompt: string;
  targetLevel?: LevelCECRL;
  prepTimeSeconds: number;
  speakTimeSeconds: number;
  theme: string;
  roleplayContext?: string;
  keyVocabulary: string[];
  examinerRelances?: string[];
  sampleStructure: string[];
}

export interface RealExamPassCode {
  id: string;
  code: string;
  label: string;
  active: boolean;
  durationDays: number;
  maxUses: number; // 0 = illimité
  usedCount: number;
  usedBy?: string[];
  createdAt: string;
  expiresAt?: string;
  expiresAtLabel?: string;
  lastUsedAt?: string;
  updatedAt?: number;
}

export interface AccessControlConfig {
  isEnabled: boolean;
  isLocked: boolean;
  isPublicRedacted?: boolean;
  masterPin: string;
  candidatePasscode: string;
  allowGeneralPasscode?: boolean; // Default true, can be disabled by admin to force individual keys
  enforceSingleDevice?: boolean;
  configVersion?: number;
  settingsUpdatedAt?: number;
  allowedTimeWindow: {
    enabled: boolean;
    startTime: string; // e.g. "08:00"
    endTime: string; // e.g. "20:00"
  };
  autoLockMinutes: number; // 0 = disabled, 5, 15, 30, 60
  candidateAccessKeys: {
    id: string;
    username?: string;
    password?: string;
    code: string;
    label: string;
    active: boolean;
    isPremium?: boolean; // Accès à la partie Examen Réel Payante
    isOnline?: boolean;
    premiumValidUntil?: string;
    premiumValidUntilLabel?: string;
    premiumActivatedAt?: string;
    lastPaymentMethod?: string;
    lastPaymentReference?: string;
    redeemedPassCodes?: string[];
    createdAt?: string;
    boundDeviceId?: string;
    boundDeviceName?: string;
    boundAt?: string;
    lastUsedDeviceId?: string;
    lastUsedDeviceName?: string;
    lastUsedAt?: string;
    lastSeenAt?: number;
    activeUpdatedAt?: number;
    premiumUpdatedAt?: number;
    statusUpdatedAt?: number;
  }[];
  realExamPassCodes?: RealExamPassCode[];
  paymentRequests?: PaymentRequest[];
  deletedCandidateIds?: string[];
  deletedPassCodeIds?: string[];
}

export interface PaymentRequest {
  id: string;
  candidateId: string;
  username: string;
  candidateLabel: string;
  paymentMethod: "orange_money" | "mtn_momo" | "bank_transfer" | "interac" | "card";
  provider?: "manual" | "saspay";
  saspayId?: string;
  saspayType?: "softpay" | "checkout";
  saspayStatus?: string;
  checkoutUrl?: string;
  senderName: string;
  senderPhone?: string;
  transactionReference: string;
  amount: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  processedAt?: string;
  rejectionReason?: string;
  statusUpdatedAt?: number;
  emailNotified?: boolean;
  emailNotifiedAt?: string;
  emailError?: string;
}


export interface EEEvaluationResult {
  estimatedNCLC: number;
  cecrLevel?: LevelCECRL;
  scoreOutOf20: number;
  wordCount: number;
  wordCountViolation?: boolean;
  respectConsigneScore: number;
  coherenceScore: number;
  vocabulaireScore: number;
  grammaireScore: number;
  pointsForts: string[];
  axesAmelioration: string[];
  correctionsGrammaticales: { faute: string; correction: string; explication: string }[];
  commentaireGlobal: string;
  propositionAmelioree: string;
}

export interface EOEvaluationResult {
  estimatedNCLC: number;
  cecrLevel?: LevelCECRL;
  scoreOutOf20: number;
  pointsForts: string[];
  axesAmelioration: string[];
  phrasesCorrigees: { original: string; suggere: string; raison: string }[];
  conseilsExam: string;
}

export interface UserExamResult {
  date: string;
  coScore?: number; // sur 699
  coNCLC?: number;
  ceScore?: number; // sur 699
  ceNCLC?: number;
  eeScore?: number; // sur 20
  eeNCLC?: number;
  eoScore?: number; // sur 20
  eoNCLC?: number;
  globalNCLC?: number;
}
