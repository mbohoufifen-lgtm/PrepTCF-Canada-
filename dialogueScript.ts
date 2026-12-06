export const GEMINI_VOICES = ["Kore", "Puck", "Fenrir", "Zephyr", "Charon"] as const;
export type GeminiVoiceName = (typeof GEMINI_VOICES)[number];

const FEMALE_NAMES_PATTERN =
  "sophie|élodie|elodie|julie|claire|nadia|marie|anne|camille|laure|chloé|chloe|sarah|nathalie|caroline|véronique|veronique|isabelle|catherine|sylvie|valérie|valerie|stéphanie|stephanie|aurélie|aurelie|émilie|emilie|charlotte|léa|lea|manon|jeanne|clémence|clemence|margaux|pauline|lucie|amandine|océane|oceane|céline|celine|sandrine|patricia|monique|christine|hélène|helene|béatrice|beatrice|laurence|mélanie|melanie|audrey|virginie|chantal|brigitte|joséphine|josephine|coralie|vivienne|ariane|éloïse|eloise|charline|agnès|agnes|geneviève|genevieve|françoise|francoise|martine|suzanne|simone|gabrielle|emmanuelle|maëlle|maelle|noémie|noemie|anaïs|anais|inès|ines|zoé|zoe|lina|eva|clara|alice|juliette|élise|elise|mathilde|adèle|adele|diane|fatima|aminata|aïcha|aicha|salma|leïla|leila|yasmine|sabrina|myriam";

const FEMALE_TITLES_PATTERN =
  "madame|mme\\.?|mademoiselle|mlle\\.?|docteure|professeure|animatrice|conseillère|conseillere|commerçante|commercante|conférencière|conferenciere|présentatrice|presentatrice|directrice|vendeuse|cliente|invitée|invitee|passagère|passagere|étudiante|etudiante|voisine|femme|serveuse|boulangère|boulangere|caissière|caissiere|employée|employee|secrétaire|secretaire|infirmière|infirmiere|pharmacienne|bibliothécaire|accueil";

const MALE_NAMES_PATTERN =
  "marc|antoine|thomas|maxime|karim|nicolas|lucas|paul|pierre|jean|david|julien|sébastien|sebastien|guillaume|benjamin|alexandre|vincent|romain|olivier|laurent|stéphane|stephane|philippe|frédéric|frederic|christophe|éric|eric|patrick|bruno|gilles|alain|michel|jacques|bernard|françois|francois|henri|louis|arthur|hugo|léo|leo|nathan|gabriel|raphaël|raphael|samuel|adam|mohamed|ali|youssef|mehdi|omar|amadou|ibrahim|mamadou|moussa|étienne|etienne|rémi|remi|rémy|remy|jérôme|jerome|cédric|cedric|damien|florian|quentin|adrien|bastien|benoît|benoit|théo|theo|enzo|mathieu|matthieu|clément|clement|baptiste|simon|fabrice|gérard|gerard|maurice|roger|marcel|serge|yves|didier|pascal|thierry|xavier|grégoire|gregoire|loïc|loic|yannick|tristan|victor|édouard|edouard|charles|daniel";

const MALE_TITLES_PATTERN =
  "monsieur|mr\\.?|docteur|dr\\.?|professeur|pr\\.?|animateur|conseiller|présentateur|presentateur|directeur|vendeur|client|invité|invite|ingénieur|ingenieur|économiste|economiste|philosophe|bioéthicien|bioethicien|chroniqueur|candidat|homme|garçon|garcon|serveur|boulanger|caissier|employé|employe|infirmier|pharmacien|agent|propriétaire|proprietaire";

const FEMALE_CUES = new RegExp(`\\b(?:${FEMALE_NAMES_PATTERN}|${FEMALE_TITLES_PATTERN})\\b`, "i");
const MALE_CUES = new RegExp(`(?:\\bM\\.\\s+[A-ZÀ-Ÿ]|\\b(?:${MALE_NAMES_PATTERN}|${MALE_TITLES_PATTERN})\\b)`, "i");
const FEMALE_OR_MALE_TOKEN_PATTERN = `(?:${FEMALE_TITLES_PATTERN}|${MALE_TITLES_PATTERN}|${FEMALE_NAMES_PATTERN}|${MALE_NAMES_PATTERN}|M\\.\\s+[A-ZÀ-Ÿ][a-zà-ÿ'’-]+)`;

const NON_SPEAKER_PREFIX_RE =
  /^(attention(?:\s+s'il\s+vous\s+plaît|\s+à\s+toute\s+l'équipe|\s+chers\s+\w+|\s+étudiants)?|rappel(?:\s+à\s+tous|\s+aux\s+citoyens)?|avis(?:\s+aux\s+\w+)?|prochain\s+arrêt|horaire|objet|remarque|note|important|alerte|info|dernière\s+minute|à\s+noter|pour\s+votre\s+sécurité|résultat|dernier\s+appel|urgence|promotion|question(?:\s+numéro\s+\d+)?|option\s+[a-d])$/i;

const KNOWN_SINGLE_ROLE_PREFIX_RE =
  /^(journaliste|reporter|animateur|animatrice|présentateur|presentateur|présentatrice|presentatrice|bioéthicien|bioethicien|architecte|économiste|economiste|juriste|philosophe|linguiste|sociologue|ingénieur|ingenieur|chroniqueur|chroniqueuse|conseiller|conseillère|conseillere|intervenant|intervenante|expert|experte|conférencier|conférencière|conférenciers|géopolitologue|geopolitologue|commerçant|commerçante|commercante|médecin|medecin|docteur|dr\.?\s*\w+|professeur|pr\.?\s*\w+|client|cliente|candidat|candidate|vendeur|vendeuse|agent|voyageur|passager|passagère|étudiant|étudiante|invité|invitée|invité\s*\d+|invitée\s*\d+|interlocuteur\s*\d+|personne\s*\d+)$/i;

export interface SpeakerInput {
  name: string;
  voice?: string;
}

export interface DialogueTurn {
  speaker: string;
  roleIndex: number;
  voice: GeminiVoiceName;
  gender: "female" | "male" | null;
  text: string;
  style: string;
  isExaminer?: boolean;
}

export interface OptionInput {
  id: string;
  text: string;
  speakerRole?: string;
  speakerGender?: "female" | "male";
}

export interface SpeakerProfile {
  name: string;
  voice: GeminiVoiceName;
  gender: "female" | "male" | null;
  roleIndex: number;
  style: string;
}

export interface ParsedDialogueScript {
  isDialogue: boolean;
  speakerCount: number;
  speakers: SpeakerProfile[];
  turns: DialogueTurn[];
  examinerText: string;
  examinerVoice: GeminiVoiceName;
  isImageActorSequence?: boolean;
}

export function sanitizeGeminiVoiceName(input: unknown, fallback: GeminiVoiceName = "Kore"): GeminiVoiceName {
  if (typeof input === "string") {
    const found = GEMINI_VOICES.find((v) => v.toLowerCase() === input.trim().toLowerCase());
    if (found) return found;
  }
  return fallback;
}

function classifyCueGender(cue: string): "female" | "male" | null {
  if (!cue) return null;
  // Test female titles/names first (e.g. "docteure" vs "docteur", "professeure" vs "professeur")
  if (FEMALE_CUES.test(cue)) return "female";
  if (MALE_CUES.test(cue)) return "male";
  return null;
}

function inferSelfGender(name: string, sampleText?: string): "female" | "male" | null {
  const fromName = classifyCueGender(name);
  if (fromName) return fromName;

  if (sampleText) {
    // Explicit self-identification in text ("C'est Sophie", "Je m'appelle Marc", "Ici Julie")
    const selfIdRe = new RegExp(
      `\\b(?:c'est|ici|je\\s+m'appelle|je\\s+suis|moi\\s*,?\\s*c'est)\\s+(?:le\\s+|la\\s+|l')?(${FEMALE_OR_MALE_TOKEN_PATTERN})\\b`,
      "i"
    );
    const selfMatch = sampleText.match(selfIdRe);
    if (selfMatch?.[1]) {
      const g = classifyCueGender(selfMatch[1]);
      if (g) return g;
    }

    // French first-person feminine / masculine adjective agreement
    if (
      /\bje\s+(?:suis|me\s+sens|reste|serai)\s+(?:contente|heureuse|désolée|inquiète|prête|ravie|satisfaite|intéressée|inscrite|partie|arrivée|allée|venue|née|mariée|fatiguée|stressée|nouvelle|certaine|sûre)\b/i.test(
        sampleText
      )
    ) {
      return "female";
    }
    if (
      /\bje\s+(?:suis|me\s+sens|reste|serai)\s+(?:content|heureux|désolé|inquiet|prêt|ravi|satisfait|intéressé|inscrit|parti|arrivé|allé|venu|né|marié|fatigué|stressé|nouveau|certain|sûr)\b/i.test(
        sampleText
      )
    ) {
      return "male";
    }
  }
  return null;
}

/**
 * Infers the gender of the person being directly addressed in a turn
 * (e.g. "Bonjour monsieur" -> "male", "Excusez-moi madame" -> "female", "Salut Marc" -> "male", "Bonjour Julie" -> "female").
 */
function inferAddresseeGender(utteranceText: string): { gender: "female" | "male" | null; addressedName?: string } {
  if (!utteranceText) return { gender: null };
  // Ignore plural mixed audience formula ("Mesdames et messieurs") and strip self-identification ("c'est Sophie")
  const cleaned = utteranceText
    .replace(/\b(?:mesdames\s+et\s+messieurs|messieurs\s+et\s+mesdames)\b/gi, " ")
    .replace(/\b(?:c'est|ici|je\s+m'appelle)\s+[A-ZÀ-Ÿ][a-zà-ÿ'’-]+/gi, " ");

  const patterns = [
    // Greeting, polite opener, or conversational reply followed by title or first name ("Bonjour monsieur", "Voici madame", "Merci Marc")
    new RegExp(
      `\\b(?:bonjour|bonsoir|salut|allô|allo|coucou|merci|pardon|excusez-moi|excuse-moi|s'il\\s+vous\\s+plaît|s'il\\s+te\\s+plaît|dis-moi|dites-moi|écoute|écoutez|cher|chère|bienvenue|au\\s+revoir|à\\s+bientôt|bonne\\s+journée|oui|non|si|voici|voilà|voila|tenez|tiens|bien\\s+sûr|d'accord|entendu|parfait|très\\s+bien|désolé|désolée|de\\s+rien|je\\s+vous\\s+en\\s+prie)\\s+(?:bien\\s+|beaucoup\\s+)?(${FEMALE_OR_MALE_TOKEN_PATTERN})\\b`,
      "i"
    ),
    // Leading vocative before comma / exclamation / question ("Madame Gauthier, ...", "Marc, ...", "Docteur Lemaire, ...")
    new RegExp(
      `(?:^|[.?!;—–]\\s*)(${FEMALE_OR_MALE_TOKEN_PATTERN})(?:\\s+[A-ZÀ-Ÿ][a-zà-ÿ'’-]+)?\\s*[,!?]`,
      "i"
    ),
    // Trailing vocative after comma (", monsieur ?", ", madame.", ", Marc !")
    new RegExp(`,\\s*(${FEMALE_OR_MALE_TOKEN_PATTERN})\\s*(?:[,?!.]|$)`, "i"),
  ];

  for (const re of patterns) {
    const m = cleaned.match(re);
    if (m?.[1]) {
      const g = classifyCueGender(m[1]);
      if (g) {
        return { gender: g, addressedName: m[1].trim() };
      }
    }
  }

  return { gender: null };
}

function inferVoiceGender(voice: GeminiVoiceName): "female" | "male" {
  return voice === "Kore" || voice === "Zephyr" ? "female" : "male";
}

function buildRoleStyle(speakerName: string, roleIndex: number, totalSpeakers: number, contextNote?: string): string {
  const ctx = (contextNote || "").toLowerCase();
  const nm = speakerName.toLowerCase();
  if (totalSpeakers <= 1) {
    return "Voix officielle professionnelle d'examinateur ou d'intervenant du TCF Canada, articulation française claire, naturelle, posée et soignée de studio";
  }
  if (/journaliste|animateur|animatrice|présentat|reporter/.test(nm) || (roleIndex === 0 && /interview|entrevue|entretien|débat|emission|radio/.test(ctx))) {
    return "Journaliste ou animateur francophone professionnel, ton curieux, posé, articulation radio claire et naturelle";
  }
  if (/professeur|docteur|dr|expert|ingénieur|sociologue|économiste|juriste|philosophe/.test(nm) || (roleIndex > 0 && /interview|entrevue|entretien|débat/.test(ctx))) {
    return "Expert francophone posé et expressif, débit naturel et assuré de discussion radio ou conférence";
  }
  return roleIndex % 2 === 0
    ? "Locuteur francophone naturel et expressif, ton conversationnel authentique et fluide"
    : "Deuxième interlocuteur francophone distinct, ton chaleureux, naturel et spontané de la vie quotidienne";
}

function pickDistinctVoice(
  usedVoices: Set<GeminiVoiceName>,
  preferred?: string,
  genderHint?: "female" | "male" | null,
  roleIndex = 0
): GeminiVoiceName {
  if (preferred) {
    const clean = sanitizeGeminiVoiceName(preferred, "Kore");
    const prefGender = inferVoiceGender(clean);
    // Honor configured voice unless it directly contradicts an explicit inferred gender
    if ((!genderHint || prefGender === genderHint) && !usedVoices.has(clean)) {
      usedVoices.add(clean);
      return clean;
    }
  }

  const candidateOrder: GeminiVoiceName[] =
    genderHint === "female"
      ? ["Kore", "Zephyr", "Puck", "Fenrir", "Charon"]
      : genderHint === "male"
      ? ["Fenrir", "Charon", "Puck", "Zephyr", "Kore"]
      : roleIndex % 2 === 0
      ? ["Fenrir", "Kore", "Puck", "Zephyr", "Charon"]
      : ["Kore", "Fenrir", "Zephyr", "Charon", "Puck"];

  for (const v of candidateOrder) {
    if (!usedVoices.has(v)) {
      usedVoices.add(v);
      return v;
    }
  }

  // If >5 speakers or all matching voices used, still respect gender first
  if (genderHint === "male") return roleIndex % 2 === 0 ? "Fenrir" : "Charon";
  if (genderHint === "female") return roleIndex % 2 === 0 ? "Kore" : "Zephyr";
  return GEMINI_VOICES[roleIndex % GEMINI_VOICES.length];
}

function matchConfiguredSpeaker(
  rawName: string,
  configured: SpeakerInput[],
  occurrenceIndex: number
): SpeakerInput | undefined {
  if (!configured || configured.length === 0) return undefined;
  const norm = rawName.trim().toLowerCase();

  const exact = configured.find((s) => s.name.trim().toLowerCase() === norm);
  if (exact) return exact;

  const prefix = configured.find((s) => {
    const cn = s.name.trim().toLowerCase();
    return cn.startsWith(norm) || norm.startsWith(cn);
  });
  if (prefix) return prefix;

  const normWords = norm.split(/\s+/).filter((w) => w.length >= 3);
  const wordMatch = configured.find((s) => {
    const cn = s.name.trim().toLowerCase();
    return normWords.some((w) => cn.includes(w));
  });
  if (wordMatch) return wordMatch;

  return configured[occurrenceIndex];
}

export function buildExaminerQuestionText(
  questionNumber?: number,
  questionText?: string,
  options?: OptionInput[],
  isImageQuestion = false
): string {
  const parts: string[] = [];
  if (isImageQuestion) {
    const qPrefix = questionNumber ? `Question numéro ${questionNumber}.` : "Question.";
    parts.push(`${qPrefix} ${questionText?.trim() || "Regardez l'image attentivement et choisissez la bonne réponse."}`);
    if (options && options.length > 0) {
      const optionsText = options
        .map((opt) =>
          opt.speakerRole
            ? `${opt.id} (${opt.speakerRole}) : « ${opt.text.trim().replace(/[.]+$/, "")} »`
            : `${opt.id} : ${opt.text.trim().replace(/[.]+$/, "")}`
        )
        .join(". ");
      parts.push(`${optionsText}.`);
    }
    return parts.join("\n\n");
  }

  if (questionText && questionText.trim()) {
    const qPrefix = questionNumber ? `Question numéro ${questionNumber}.` : "Question.";
    parts.push(`${qPrefix} ${questionText.trim()}`);
  }
  if (options && options.length > 0) {
    const optionsText = options
      .map((opt) => `Option ${opt.id} : ${opt.text.trim()}`)
      .join(". ");
    parts.push(optionsText);
  }
  if (parts.length > 0) {
    parts.push("Choisissez la bonne réponse.");
  }
  return parts.join("\n\n");
}

/**
 * Builds the official TCF Canada examination audio script while preserving
 * dialogue markers (newlines and — / – turns) so multi-speaker detection works.
 */
export function buildTCFAudioScript(
  audioScript: string,
  questionNumber?: number,
  questionText?: string,
  options?: OptionInput[],
  isImageQuestion = false
): string {
  const parts: string[] = [];
  const cleanDoc = (audioScript || "")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .filter(Boolean)
    .join("\n");

  if (cleanDoc) {
    parts.push(cleanDoc);
  }

  const examinerPart = buildExaminerQuestionText(questionNumber, questionText, options, isImageQuestion);
  if (examinerPart) {
    parts.push(examinerPart);
  }

  return parts.join("\n\n");
}

export function splitDocumentAndQuestionFromFullText(fullText: string): {
  documentText: string;
  examinerText: string;
} {
  const normalized = String(fullText || "").replace(/\r\n?/g, "\n").trim();
  const match = normalized.match(/\n{2,}(Question(?:\s+numéro\s+\d+)?\.[\s\S]*)$/i);
  if (match && match.index !== undefined) {
    return {
      documentText: normalized.slice(0, match.index).trim(),
      examinerText: match[1].trim(),
    };
  }
  return {
    documentText: normalized,
    examinerText: "",
  };
}

function tryExtractNamedTurns(
  docText: string,
  configuredSpeakers: SpeakerInput[]
): { speaker: string; text: string }[] | null {
  const lines = docText
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  // Case 1: Multi-line "Speaker : speech"
  if (lines.length >= 2) {
    const parsed: { speaker: string; text: string }[] = [];
    for (const line of lines) {
      const m = line.match(/^([A-ZÀ-Ÿ][A-Za-zÀ-ÿ0-9'’.\- ]{0,26}?)\s*:\s*(.+)$/);
      if (m) {
        const label = m[1].trim();
        const body = m[2].trim();
        const wordCount = label.split(/\s+/).length;
        if (wordCount <= 3 && !/^\d+$/.test(label) && !NON_SPEAKER_PREFIX_RE.test(label) && body.length > 0) {
          parsed.push({ speaker: label, text: body });
          continue;
        }
      }
      if (parsed.length > 0) {
        parsed[parsed.length - 1].text = `${parsed[parsed.length - 1].text} ${line}`.trim();
      } else {
        // First line had no speaker label -> abort multi-line named speaker parsing
        parsed.length = 0;
        break;
      }
    }

    if (parsed.length >= 2) {
      const uniqueNames = new Set(parsed.map((p) => p.speaker.toLowerCase()));
      if (uniqueNames.size >= 2) {
        return parsed;
      }
    }
  }

  // Case 2: Inline named speakers when configuredSpeakers lists >= 2 names
  if (configuredSpeakers.length >= 2) {
    const escapedNames = configuredSpeakers
      .map((s) => s.name.trim())
      .filter((n) => n.length >= 2)
      .map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    if (escapedNames.length >= 2) {
      const inlineRe = new RegExp(`(?:^|\\s)(${escapedNames.join("|")})\\s*:\\s*`, "gi");
      const matches = [...docText.matchAll(inlineRe)];
      if (matches.length >= 2) {
        const parsed: { speaker: string; text: string }[] = [];
        for (let i = 0; i < matches.length; i++) {
          const m = matches[i];
          const start = (m.index ?? 0) + m[0].length;
          const end = i + 1 < matches.length ? (matches[i + 1].index ?? docText.length) : docText.length;
          const body = docText.slice(start, end).trim();
          if (body) {
            parsed.push({ speaker: m[1].trim(), text: body });
          }
        }
        const unique = new Set(parsed.map((p) => p.speaker.toLowerCase()));
        if (parsed.length >= 2 && unique.size >= 2) {
          return parsed;
        }
      }
    }
  }

  return null;
}

function tryExtractDashTurns(docText: string): string[] | null {
  const hasLeadingOrLineDash = /(?:^|\n)\s*(?:—|–|-)\s+/.test(docText);
  if (!hasLeadingOrLineDash) return null;

  const segments = docText
    .split(/(?:^|\n|\s+)(?:—|–)\s+|(?:^|\n)\s*-\s+/)
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  return segments.length >= 2 ? segments : null;
}

/**
 * Parses a TCF CO document + optional examiner question into role-assigned speaker turns.
 * Supports:
 * - Monologues (1 speaker)
 * - 2-speaker dialogues/interviews (explicit `Name:` or `—`/`–` dashes)
 * - 3+ speaker roundtables/interviews (explicit `Name:` or `speakers` metadata with >=3 roles)
 * - Distinct Official Examiner role for reading Question + Options A/B/C/D
 */
export function parseDialogueScript(params: {
  documentText: string;
  questionNumber?: number;
  questionText?: string;
  options?: OptionInput[];
  examinerTextOverride?: string;
  speakers?: SpeakerInput[];
  preferredVoice?: string;
  contextNote?: string;
  audioType?: string;
  isImageQuestion?: boolean;
}): ParsedDialogueScript {
  const rawDoc = String(params.documentText || "").replace(/\r\n?/g, "\n").trim();
  const configuredSpeakers = Array.isArray(params.speakers) ? params.speakers.filter((s) => s && s.name) : [];

  // 0. Special Actor Mode for Visual (Photo) Questions:
  // Examiner announces question & option letter (A/B/C/D), and the characters visible in the photo act out their spoken line!
  if (
    params.isImageQuestion &&
    Array.isArray(params.options) &&
    params.options.length > 0 &&
    params.options.some((o) => Boolean(o.speakerRole || o.speakerGender))
  ) {
    const examinerVoice: GeminiVoiceName = "Charon";
    const usedActorVoices = new Set<GeminiVoiceName>([examinerVoice]);
    const actorsMap = new Map<string, SpeakerProfile>();
    const actorsList: SpeakerProfile[] = [];

    for (const opt of params.options) {
      const inferredGender =
        opt.speakerGender ||
        inferSelfGender(opt.speakerRole || "", opt.text) ||
        (inferAddresseeGender(opt.text).gender === "female"
          ? "male"
          : inferAddresseeGender(opt.text).gender === "male"
          ? "female"
          : null) ||
        "female";
      const roleLabel = (opt.speakerRole || (inferredGender === "female" ? "Femme" : "Homme")).trim();
      const key = `${roleLabel.toLowerCase()}::${inferredGender}`;
      if (!actorsMap.has(key)) {
        const actorIdx = actorsList.length;
        const actorVoice = pickDistinctVoice(usedActorVoices, undefined, inferredGender, actorIdx);
        const profile: SpeakerProfile = {
          name: roleLabel,
          voice: actorVoice,
          gender: inferredGender,
          roleIndex: actorIdx,
          style:
            "Acteur francophone naturel et expressif jouant une scène du quotidien sur le vif, ton spontané et authentique",
        };
        actorsMap.set(key, profile);
        actorsList.push(profile);
      }
    }

    const qPrefix = params.questionNumber ? `Question numéro ${params.questionNumber}.` : "Question.";
    const introPrompt = params.questionText?.trim() || "Regardez l'image attentivement et choisissez la bonne réponse.";
    const turns: DialogueTurn[] = [
      {
        speaker: "Examinateur",
        roleIndex: -1,
        voice: examinerVoice,
        gender: "male",
        text: `${qPrefix} ${introPrompt}`,
        style: "Voix officielle d'examinateur du TCF Canada, articulation française claire, posée et neutre",
        isExaminer: true,
      },
    ];

    for (const opt of params.options) {
      const inferredGender =
        opt.speakerGender ||
        inferSelfGender(opt.speakerRole || "", opt.text) ||
        "female";
      const roleLabel = (opt.speakerRole || (inferredGender === "female" ? "Femme" : "Homme")).trim();
      const key = `${roleLabel.toLowerCase()}::${inferredGender}`;
      const actor = actorsMap.get(key) || actorsList[0];

      turns.push({
        speaker: "Examinateur",
        roleIndex: -1,
        voice: examinerVoice,
        gender: "male",
        text: `Proposition ${opt.id}.`,
        style: "Voix officielle d'examinateur du TCF Canada, articulation claire et neutre",
        isExaminer: true,
      });

      turns.push({
        speaker: actor.name,
        roleIndex: actor.roleIndex,
        voice: actor.voice,
        gender: actor.gender,
        text: opt.text.trim(),
        style: actor.style,
        isExaminer: false,
      });
    }

    return {
      isDialogue: actorsList.length >= 2,
      speakerCount: actorsList.length,
      speakers: actorsList,
      turns,
      examinerText: "",
      examinerVoice,
      isImageActorSequence: true,
    };
  }

  const examinerText =
    params.examinerTextOverride !== undefined
      ? params.examinerTextOverride.trim()
      : buildExaminerQuestionText(
          params.questionNumber,
          params.questionText,
          params.options,
          Boolean(params.isImageQuestion)
        );

  const fallbackVoice = sanitizeGeminiVoiceName(
    configuredSpeakers[0]?.voice || params.preferredVoice,
    "Kore"
  );

  // 1. Try named speaker dialogue/interview (2, 3, or more speakers)
  const namedTurns = tryExtractNamedTurns(rawDoc, configuredSpeakers);
  if (namedTurns && namedTurns.length >= 2) {
    const speakerEntries: { canonicalName: string; cfg?: SpeakerInput; roleIndex: number; texts: string[] }[] = [];
    const speakerIndexByKey = new Map<string, number>();

    for (const turn of namedTurns) {
      const matchedCfg = matchConfiguredSpeaker(turn.speaker, configuredSpeakers, speakerEntries.length);
      const canonicalName = matchedCfg?.name?.trim() || turn.speaker;
      const mapKey = canonicalName.toLowerCase();
      let idx = speakerIndexByKey.get(mapKey);
      if (idx === undefined) {
        idx = speakerEntries.length;
        speakerIndexByKey.set(mapKey, idx);
        speakerEntries.push({ canonicalName, cfg: matchedCfg, roleIndex: idx, texts: [turn.text] });
      } else {
        speakerEntries[idx].texts.push(turn.text);
      }
    }

    const inferredGenders: Array<"female" | "male" | null> = speakerEntries.map((entry) =>
      inferSelfGender(entry.canonicalName, entry.texts.join(" "))
    );

    // Also inspect addressee cues across turns ("Bonjour monsieur...", "Dr. Roy, ...", "Bonjour Marc...")
    for (let k = 0; k < namedTurns.length; k++) {
      const curr = namedTurns[k];
      const currMatched = matchConfiguredSpeaker(curr.speaker, configuredSpeakers, 0);
      const currKey = (currMatched?.name?.trim() || curr.speaker).toLowerCase();
      const currRoleIdx = speakerIndexByKey.get(currKey) ?? 0;

      const addr = inferAddresseeGender(curr.text);
      if (addr.gender) {
        if (speakerEntries.length === 2) {
          const targetIdx = (currRoleIdx + 1) % 2;
          if (!inferredGenders[targetIdx]) {
            inferredGenders[targetIdx] = addr.gender;
          }
        } else if (k + 1 < namedTurns.length) {
          const next = namedTurns[k + 1];
          const nextMatched = matchConfiguredSpeaker(next.speaker, configuredSpeakers, 0);
          const nextKey = (nextMatched?.name?.trim() || next.speaker).toLowerCase();
          const nextRoleIdx = speakerIndexByKey.get(nextKey);
          if (nextRoleIdx !== undefined && nextRoleIdx !== currRoleIdx && !inferredGenders[nextRoleIdx]) {
            inferredGenders[nextRoleIdx] = addr.gender;
          }
        }
      }
    }

    // Contrast gender in 2-speaker dialogues if only one speaker's gender was determined
    if (speakerEntries.length === 2) {
      if (inferredGenders[0] && !inferredGenders[1]) {
        inferredGenders[1] = inferredGenders[0] === "female" ? "male" : "female";
      } else if (inferredGenders[1] && !inferredGenders[0]) {
        inferredGenders[0] = inferredGenders[1] === "female" ? "male" : "female";
      }
    }

    const usedVoices = new Set<GeminiVoiceName>();
    const speakersList: SpeakerProfile[] = speakerEntries.map((entry, idx) => {
      const gender = inferredGenders[idx];
      const voice = pickDistinctVoice(usedVoices, entry.cfg?.voice, gender, idx);
      const finalGender = gender || inferVoiceGender(voice);
      return {
        name: entry.canonicalName,
        voice,
        gender: finalGender,
        roleIndex: idx,
        style: buildRoleStyle(entry.canonicalName, idx, speakerEntries.length, params.contextNote),
      };
    });

    const turns: DialogueTurn[] = namedTurns.map((t) => {
      const matchedCfg = matchConfiguredSpeaker(t.speaker, configuredSpeakers, 0);
      const key = (matchedCfg?.name?.trim() || t.speaker).toLowerCase();
      const idx = speakerIndexByKey.get(key) ?? 0;
      const prof = speakersList[idx] || speakersList[0];
      return {
        speaker: prof.name,
        roleIndex: prof.roleIndex,
        voice: prof.voice,
        gender: prof.gender,
        text: t.text,
        style: prof.style,
      };
    });

    const examinerVoice = pickDistinctVoice(new Set(speakersList.map((s) => s.voice)), "Charon", "male", 99);

    return {
      isDialogue: speakersList.length >= 2,
      speakerCount: speakersList.length,
      speakers: speakersList,
      turns,
      examinerText,
      examinerVoice,
    };
  }

  // 2. Try dash-separated turns ("— ... \n — ..." or "– ... – ...")
  const dashTurns = tryExtractDashTurns(rawDoc);
  if (dashTurns && dashTurns.length >= 2) {
    const ctx = (params.contextNote || "").toLowerCase();
    const mentionsThree = /\b(trois|3)\s+(personnes|collègues|amis|intervenants|participants|invités|voyageurs)\b/i.test(ctx);
    const numSpeakers =
      configuredSpeakers.length >= 2
        ? Math.min(configuredSpeakers.length, dashTurns.length)
        : mentionsThree && dashTurns.length >= 3
        ? 3
        : 2;

    const inferredGenders: Array<"female" | "male" | null> = new Array(numSpeakers).fill(null);

    // Step 2a: Self-identification & configured name/title hints per speaker slot
    for (let i = 0; i < numSpeakers; i++) {
      const cfg = configuredSpeakers[i];
      const ownTurnsText = dashTurns.filter((_, tIdx) => tIdx % numSpeakers === i).join(" ");
      inferredGenders[i] = inferSelfGender(cfg?.name || "", ownTurnsText);
    }

    // Step 2b: Addressee cues across ALL turns ("Bonjour monsieur..." -> next/other speaker is male; "Excusez-moi madame" -> female; "Bonjour Marc" -> male)
    for (let tIdx = 0; tIdx < dashTurns.length; tIdx++) {
      const speakerSlot = tIdx % numSpeakers;
      const addr = inferAddresseeGender(dashTurns[tIdx]);
      if (addr.gender) {
        const targetSlot = numSpeakers === 2 ? (speakerSlot + 1) % 2 : (tIdx + 1) % numSpeakers;
        if (!inferredGenders[targetSlot]) {
          inferredGenders[targetSlot] = addr.gender;
        }
      }
    }

    // Step 2c: Apply contrast if one of two speakers is determined and the other is unknown, or clear default contrast
    if (numSpeakers === 2) {
      if (inferredGenders[0] && !inferredGenders[1]) {
        inferredGenders[1] = inferredGenders[0] === "female" ? "male" : "female";
      } else if (inferredGenders[1] && !inferredGenders[0]) {
        inferredGenders[0] = inferredGenders[1] === "female" ? "male" : "female";
      } else if (!inferredGenders[0] && !inferredGenders[1]) {
        inferredGenders[0] = "female";
        inferredGenders[1] = "male";
      }
    }

    const isInterviewCtx =
      params.audioType === "interview_expert" ||
      /\b(interview|entrevue|entretien|débat|journaliste|animateur|animatrice)\b/i.test(ctx);

    const usedVoices = new Set<GeminiVoiceName>();
    const speakersList: SpeakerProfile[] = [];

    for (let i = 0; i < numSpeakers; i++) {
      const cfg = configuredSpeakers[i];
      const defaultName = isInterviewCtx
        ? i === 0
          ? "Journaliste"
          : numSpeakers > 2
          ? `Invité ${i}`
          : "Invité"
        : `Interlocuteur ${i + 1}`;
      const name = cfg?.name?.trim() || defaultName;
      const gHint = inferredGenders[i];
      const voice = pickDistinctVoice(usedVoices, cfg?.voice, gHint, i);
      speakersList.push({
        name,
        voice,
        gender: gHint || inferVoiceGender(voice),
        roleIndex: i,
        style: buildRoleStyle(name, i, numSpeakers, params.contextNote),
      });
    }

    const turns: DialogueTurn[] = dashTurns.map((text, idx) => {
      const prof = speakersList[idx % numSpeakers];
      return {
        speaker: prof.name,
        roleIndex: prof.roleIndex,
        voice: prof.voice,
        gender: prof.gender,
        text,
        style: prof.style,
      };
    });

    const examinerVoice = pickDistinctVoice(new Set(speakersList.map((s) => s.voice)), "Charon", "male", 99);

    return {
      isDialogue: true,
      speakerCount: numSpeakers,
      speakers: speakersList,
      turns,
      examinerText,
      examinerVoice,
    };
  }

  // 3. Monologue / Single speaker (strip leading role tag like "Journaliste : " if it's a known role label)
  let cleanSingleText = rawDoc.replace(/^\s*(?:—|–)\s+/, "").trim();
  let singleName = configuredSpeakers[0]?.name?.trim() || "Examinateur";

  const singleColonMatch = cleanSingleText.match(/^([A-ZÀ-Ÿ][A-Za-zÀ-ÿ0-9'’.\- ]{0,26}?)\s*:\s*(.+)$/s);
  if (singleColonMatch) {
    const prefix = singleColonMatch[1].trim();
    const rest = singleColonMatch[2].trim();
    const matchesConfigured = configuredSpeakers.some(
      (s) =>
        s.name.trim().toLowerCase() === prefix.toLowerCase() ||
        s.name.trim().toLowerCase().startsWith(prefix.toLowerCase()) ||
        prefix.toLowerCase().startsWith(s.name.trim().toLowerCase())
    );
    if (
      !NON_SPEAKER_PREFIX_RE.test(prefix) &&
      (matchesConfigured || KNOWN_SINGLE_ROLE_PREFIX_RE.test(prefix))
    ) {
      singleName = configuredSpeakers[0]?.name?.trim() || prefix;
      cleanSingleText = rest;
    }
  }

  const singleSelfGender = inferSelfGender(singleName, cleanSingleText);
  const singleVoice = pickDistinctVoice(new Set(), configuredSpeakers[0]?.voice || fallbackVoice, singleSelfGender, 0);

  const singleProfile: SpeakerProfile = {
    name: singleName,
    voice: singleVoice,
    gender: singleSelfGender || inferVoiceGender(singleVoice),
    roleIndex: 0,
    style: buildRoleStyle(singleName, 0, 1, params.contextNote),
  };

  return {
    isDialogue: false,
    speakerCount: 1,
    speakers: [singleProfile],
    turns: cleanSingleText
      ? [
          {
            speaker: singleProfile.name,
            roleIndex: 0,
            voice: singleProfile.voice,
            gender: singleProfile.gender,
            text: cleanSingleText,
            style: singleProfile.style,
          },
        ]
      : [],
    examinerText,
    examinerVoice: singleVoice,
  };
}
