import { CEQuestion, TcfSeries } from "../types";
import { CE_SERIES_27_ITEMS, CE_SERIES_28_ITEMS, CE_SERIES_29_ITEMS, RawCEItem } from "./realExamCESeriesPart1";
import { CE_SERIES_30_ITEMS, CE_SERIES_31_ITEMS } from "./realExamCESeriesPart2";

const LETTERS: ["A", "B", "C", "D"] = ["A", "B", "C", "D"];

function buildCESeriesFromItems(
  seriesNumber: number,
  title: string,
  badge: string,
  description: string,
  items: RawCEItem[]
): TcfSeries<CEQuestion> {
  return {
    id: `ce-series-${seriesNumber}`,
    seriesNumber,
    title: `Série ${seriesNumber} - ${title}`,
    badge,
    description,
    questionCount: items.length,
    questions: items.map((item, idx) => {
      const qNum = idx + 1;
      const shift = (seriesNumber * 3 + qNum) % 4;
      const rotated = [0, 1, 2, 3].map((i) => item.options[(i + shift) % 4]);
      const newCorrectIdx = (item.correctIndex - shift + 4) % 4;
      return {
        id: `ce-s${seriesNumber}-${qNum}`,
        number: qNum,
        level: item.level,
        textCategory: item.textCategory,
        textTitle: item.textTitle,
        textContent: item.textContent,
        questionText: item.questionText,
        options: rotated.map((text, oIdx) => ({
          id: LETTERS[oIdx],
          text,
        })),
        correctAnswer: LETTERS[newCorrectIdx],
        explanation: item.explanation,
      };
    }),
  };
}

export const REAL_EXAM_CE_SPECIAL_SERIES: TcfSeries<CEQuestion>[] = [
  buildCESeriesFromItems(
    27,
    "Examen Réel : Vie Pratique, Démarches & Services Canadiens",
    "Thèmes Officiels CE",
    "Série complète inédite de 39 questions (A1 à C2) : logement, banque, transports, consommation et démarches.",
    CE_SERIES_27_ITEMS
  ),
  buildCESeriesFromItems(
    28,
    "Examen Réel : Économie, Emploi & Monde du Travail",
    "Thèmes Officiels CE",
    "Série complète inédite de 39 questions (A1 à C2) : recrutement, CV canadien, droit du travail et économie.",
    CE_SERIES_28_ITEMS
  ),
  buildCESeriesFromItems(
    29,
    "Examen Réel : Éducation, Santé Publique & Environnement",
    "Thèmes Officiels CE",
    "Série complète inédite de 39 questions (A1 à C2) : campus, écologie, climat et santé publique.",
    CE_SERIES_29_ITEMS
  ),
  buildCESeriesFromItems(
    30,
    "Examen Réel : Presse, Culture, Sciences & NCLC 10+",
    "Spécial NCLC 10+",
    "Série complète inédite de 39 questions (A1 à C2) : médias, arts, sciences, technologies et essais.",
    CE_SERIES_30_ITEMS
  ),
  buildCESeriesFromItems(
    31,
    "Examen Réel : Droit, Immigration & Grands Débats",
    "Thèmes Officiels CE",
    "Série complète inédite de 39 questions (A1 à C2) : intégration, NCLC, justice et débats de société.",
    CE_SERIES_31_ITEMS
  ),
];
