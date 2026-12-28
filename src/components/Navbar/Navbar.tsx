import { NavLink } from "react-router-dom";
import { useAppTranslation } from "@PokeI18n";
import { isAppLocale, SUPPORTED_LOCALES } from "@PokeI18n/constants";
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

        <button
          type="button"
          css={S.menuBtn}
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
