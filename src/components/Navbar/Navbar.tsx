import { NavLink } from "react-router-dom";
import { useAppTranslation } from "@PokeI18n";
import { isAppLocale, SUPPORTED_LOCALES } from "@PokeI18n/constants";
import { useAppDispatch, useAppSelector } from "@PokeStore/hooks";
import { themeToggled } from "@PokeStore/slices/themeSlice";
import { useNavbar } from "./useNavbar";
import * as S from "./Navbar.styles";

function NavItems({
  favCount,
  collectionCount,
  teamCount,
  linkStyle,
  onNavigate,
}: {
  favCount: number;
  collectionCount: number;
  teamCount: number;
  linkStyle: (active: boolean) => typeof S.navLinkActive;
  onNavigate?: () => void;
}) {
  const { t } = useAppTranslation();

  return (
    <>
      <NavLink to="/" end onClick={onNavigate}>
        {({ isActive }) => (
          <span css={linkStyle(isActive)}>{t("LblNavPokedex")}</span>
        )}
      </NavLink>
      <NavLink to="/compare" onClick={onNavigate}>
        {({ isActive }) => (
          <span css={linkStyle(isActive)}>{t("LblNavCompare")}</span>
        )}
      </NavLink>
      <NavLink to="/team" onClick={onNavigate}>
        {({ isActive }) => (
          <span css={linkStyle(isActive)}>
            <span>{t("LblNavTeam")}</span>
            <span key={teamCount} css={S.countBadge}>{teamCount}</span>
          </span>
        )}
      </NavLink>
      <NavLink to="/play" onClick={onNavigate}>
        {({ isActive }) => (
          <span css={linkStyle(isActive)}>{t("LblNavPlay")}</span>
        )}
      </NavLink>
      <NavLink to="/collections" onClick={onNavigate}>
        {({ isActive }) => (
          <span css={linkStyle(isActive)}>
            <span>{t("LblNavCollections")}</span>
            <span key={collectionCount} css={S.countBadge}>{collectionCount}</span>
          </span>
        )}
      </NavLink>
      <NavLink to="/favorites" onClick={onNavigate}>
        {({ isActive }) => (
          <span css={linkStyle(isActive)}>
            <span>{t("LblNavFavorites")}</span>
            <span key={favCount} css={S.countBadge}>{favCount}</span>
          </span>
        )}
      </NavLink>
    </>
  );
}

function ThemeToggle() {
  const { t } = useAppTranslation();
  const dispatch = useAppDispatch();
  const isDark = useAppSelector((s) => s.theme.mode === "dark");
  return (
    <button
      type="button"
      css={S.iconBtn}
      aria-pressed={isDark}
      aria-label={t("LblDarkMode")}
      title={t("LblDarkMode")}
      onClick={() => dispatch(themeToggled())}
    >
      <svg
        viewBox="0 0 24 24"
        css={S.themeIcon}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {isDark ? (
          <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
        ) : (
          <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
        )}
      </svg>
    </button>
  );
}

function LanguagePicker() {
  const { t, locale, changeLocale } = useAppTranslation();
  return (
    <select
      css={S.languageSelect}
      aria-label={t("LblLanguage")}
      value={locale}
      onChange={(e) => {
        if (isAppLocale(e.target.value)) void changeLocale(e.target.value);
      }}
    >
      {SUPPORTED_LOCALES.map(({ code, nativeLabel }) => (
        <option key={code} value={code}>
          {nativeLabel}
        </option>
      ))}
    </select>
  );
}

export default function Navbar() {
  const { t } = useAppTranslation();
  const {
    favCount,
    collectionCount,
    teamCount,
    menuId,
    menuOpen,
    menuRef,
    toggleMenu,
    closeMenu,
  } = useNavbar();

  const desktopLink = (active: boolean) =>
    active ? S.navLinkActive : S.navLinkInactive;
  const mobileLink = (active: boolean) =>
    active ? S.mobileLinkActive : S.mobileLinkInactive;

  return (
    <header css={S.header}>
      <div css={S.inner} ref={menuRef}>
        <NavLink to="/" css={S.brand} end onClick={closeMenu}>
          <div css={S.pokeball} className="pokeball-bg pokeball-mark" />
          <div css={{ lineHeight: 1.2 }}>
            <div css={S.brandTitle}>{t("LblPokedexBrandTitle")}</div>
            <div css={S.brandSubtitle}>{t("LblPokedexBrandSubtitle")}</div>
          </div>
        </NavLink>

        <nav css={S.navRow} aria-label={t("LblAriaMainNav")}>
          <NavItems
            favCount={favCount}
            collectionCount={collectionCount}
            teamCount={teamCount}
            linkStyle={desktopLink}
          />
          <LanguagePicker />
        </nav>

        <div css={S.controls}>
          <ThemeToggle />
          <button
            type="button"
            css={[S.iconBtn, S.menuBtn]}
            aria-label={menuOpen ? t("LblAriaCloseMenu") : t("LblAriaOpenMenu")}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={toggleMenu}
          >
            <span css={S.menuIcon} data-open={menuOpen || undefined}>
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>

        {menuOpen && (
          <nav
            id={menuId}
            css={S.mobileDropdown}
            aria-label={t("LblAriaMainNavMobile")}
          >
            <NavItems
              favCount={favCount}
              collectionCount={collectionCount}
              teamCount={teamCount}
              linkStyle={mobileLink}
              onNavigate={closeMenu}
            />
            <LanguagePicker />
          </nav>
        )}
      </div>
    </header>
  );
}
