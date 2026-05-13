import { NavLink } from "react-router-dom";
import { useNavbar } from "./useNavbar";
import * as S from "./Navbar.styles";

export default function Navbar() {
  const { favCount, collectionCount } = useNavbar();

  return (
    <header css={S.header}>
      <div css={S.inner}>
        <NavLink to="/" css={S.brand} end>
          <div css={S.pokeball} className="pokeball-bg pokeball-mark" />
          <div css={{ lineHeight: 1.2 }}>
            <div css={S.brandTitle}>POKÉDEX</div>
            <div css={S.brandSubtitle}>Gotta catch &apos;em all</div>
          </div>
        </NavLink>

        <nav css={S.navRow}>
          <NavLink to="/" end>
            {({ isActive }) => (
              <span css={isActive ? S.navLinkActive : S.navLinkInactive}>
                Pokédex
              </span>
            )}
          </NavLink>
          <NavLink to="/collections">
            {({ isActive }) => (
              <span css={isActive ? S.navLinkActive : S.navLinkInactive}>
                <span>Collections</span>
                <span css={S.countBadge}>{collectionCount}</span>
              </span>
            )}
          </NavLink>
          <NavLink to="/favorites">
            {({ isActive }) => (
              <span css={isActive ? S.navLinkActive : S.navLinkInactive}>
                <span>Favorites</span>
                <span css={S.countBadge}>{favCount}</span>
              </span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
