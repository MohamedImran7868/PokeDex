import { Navigate, Route, Routes } from "react-router-dom";
import { useAppTranslation } from "@PokeI18n";
import GlobalLoading from "@PokeComponent/GlobalLoading";
import Navbar from "@PokeComponent/Navbar";
import ScrollToTop from "@PokeComponent/ScrollToTop";
import Home from "@PokeFeature/Home";
import PokemonDetail from "@PokeFeature/PokemonDetail";
import Collections from "@PokeFeature/Collections";
import Favorites from "@PokeFeature/Favorites";
import { GlobalStyles } from "@PokeTheme/globalStyles";
import * as S from "./App.styles";

export default function App() {
  const { t } = useAppTranslation();

  return (
    <>
      <GlobalStyles />
      <GlobalLoading />
      <div css={S.appRoot}>
        <Navbar />
        <main css={S.main}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pokemon/:name" element={<PokemonDetail />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <ScrollToTop />
        <footer css={S.footer}>
          <div css={S.footerInner}>
            {t("LblFooterBuiltWith")}{" "}
            <a
              href="https://pokeapi.co/"
              target="_blank"
              rel="noreferrer"
              css={S.footerLink}
            >
              {t("LblFooterPokeApi")}
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}
