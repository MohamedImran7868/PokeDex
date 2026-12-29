import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import CryButton from "@PokeComponent/CryButton";
import StatusMessage from "@PokeComponent/StatusMessage";
import { PokeButton, PokeSelect } from "@PokeComponent/ui";
import { useAppTranslation } from "@PokeI18n";
import { GENERATION_LABEL_KEYS } from "@PokeI18n/config";
import * as P from "@PokeTheme/pageHeader";
import { pokemonCry, pokemonOfficialArtwork } from "@PokeUtils/spriteUrls";
import { titleCase } from "@PokeUtils/typeColors";
import { usePageTitle } from "../../hooks/usePageTitle";
import { useQuiz } from "./useQuiz";
import * as S from "./WhosThat.styles";

const DEFAULT_DEX_LIMIT = 151;

/** Guess the Pokémon from its silhouette. */
export default function WhosThat() {
  const { t } = useAppTranslation();
  usePageTitle(t("LblQuizTitle"));
  const quiz = useQuiz(DEFAULT_DEX_LIMIT);
  const { answer, options, pickedId, pick } = quiz;
  const isAnswered = pickedId !== null;
  const answerName = titleCase(answer.species);

  const artwork = pokemonOfficialArtwork(answer.id);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const isLoaded = loadedSrc === artwork;

  const pickRef = useRef(pick);
  pickRef.current = (id) => {
    if (isLoaded) pick(id);
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target instanceof HTMLSelectElement) return;
      const option = options[Number(e.key) - 1];
      if (option) pickRef.current(option.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [options]);

  const optionState = (id: number): S.OptionState => {
    if (!isAnswered) return "open";
    if (id === answer.id) return "correct";
    return id === pickedId ? "wrong" : "dimmed";
  };

  return (
    <div css={P.page}>
      <header css={P.headerRow}>
        <div>
          <h1 css={P.title}>{t("LblQuizTitle")}</h1>
          <p css={P.lead}>{t("LblQuizLead")}</p>
        </div>
        <PokeSelect
          aria-label={t("LblGeneration")}
          value={quiz.dexLimit}
          onChange={(e) => quiz.changeDexLimit(Number(e.target.value))}
        >
          {GENERATION_LABEL_KEYS.map(({ limit, key }) => (
            <option key={limit} value={limit}>
              {t(key)} (1–{limit})
            </option>
          ))}
        </PokeSelect>
      </header>

      {failedSrc === artwork ? (
        <StatusMessage
          tone="error"
          title={t("LblErrorLoadPokemon")}
          action={
            <PokeButton onClick={quiz.next}>{t("LblQuizNext")}</PokeButton>
          }
        />
      ) : (
        <div css={S.layout}>
          <div css={S.stage}>
            {!isLoaded && <div css={S.loading} />}
            <img
              key={artwork}
              src={artwork}
              alt={isAnswered ? answerName : t("LblQuizMystery")}
              draggable={false}
              onLoad={() => setLoadedSrc(artwork)}
              onError={() => setFailedSrc(artwork)}
              css={S.artwork(isAnswered, isLoaded)}
            />
          </div>

          <div css={[P.panel, S.question]}>
            <dl css={S.scores}>
              <div>
                <dt>{t("LblQuizStreak")}</dt>
                <dd>{quiz.streak}</dd>
              </div>
              <div>
                <dt>{t("LblQuizBest")}</dt>
                <dd>{quiz.bestStreak}</dd>
              </div>
            </dl>

            <div css={S.options}>
              {options.map((option, i) => (
                <button
                  key={option.id}
                  type="button"
                  css={S.option(optionState(option.id))}
                  disabled={isAnswered || !isLoaded}
                  onClick={() => pick(option.id)}
                >
                  <span css={S.optionKey} aria-hidden>
                    {i + 1}
                  </span>
                  {titleCase(option.species)}
                </button>
              ))}
            </div>

            <p css={S.verdict} role="status">
              {isAnswered && (
                <>
                  {pickedId === answer.id
                    ? t("LblQuizCorrect")
                    : t("LblQuizWrong")}{" "}
                  <Link to={`/pokemon/${answer.name}`}>{answerName}</Link>
                </>
              )}
            </p>

            <div css={S.actions}>
              <CryButton src={pokemonCry(answer.id)} />
              {isAnswered && (
                <PokeButton size="sm" autoFocus onClick={quiz.next}>
                  {t("LblQuizNext")}
                </PokeButton>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
