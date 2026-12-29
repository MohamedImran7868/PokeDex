import { Global, keyframes, css } from "@emotion/react";
import { colors, fonts } from "@PokeTheme/tokens";
import { themeVars } from "@PokeTheme/themeVars";

const spin = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const float = keyframes`
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
`;

const pulseSoft = keyframes`
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
`;

const pulseSkeleton = keyframes`
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
`;

export function GlobalStyles() {
  return (
    <Global
      styles={css`
        ${themeVars}

        *,
        *::before,
        *::after {
          box-sizing: border-box;
        }

        html,
        body,
        #root {
          height: 100%;
        }

        /* Everything is sized in rem, so the whole page grows with windows wider
           than 1440px, including when the browser is zoomed out. */
        html {
          font-size: max(100%, calc(62.5% + 0.4167vw));
        }

        body {
          margin: 0;
          font-family: ${fonts.sans};
          color: ${colors.slate900};
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          background-color: ${colors.page};
        }

        button,
        input,
        select {
          font-family: inherit;
        }

        /* Fixed to the window, so the tint does not repeat down a long page. */
        body::before {
          content: "";
          position: fixed;
          inset: 0;
          z-index: -1;
          background-image:
            radial-gradient(
              circle at 25% 0%,
              rgba(238, 21, 21, 0.08),
              transparent 40%
            ),
            radial-gradient(
              circle at 100% 100%,
              rgba(59, 76, 202, 0.08),
              transparent 40%
            );
        }

        .pokeball-bg {
          background:
            radial-gradient(
              circle at center,
              transparent 18%,
              #fff 18.5%,
              #fff 22%,
              transparent 22.5%
            ),
            linear-gradient(
              to bottom,
              #ee1515 0%,
              #ee1515 49%,
              #111 49%,
              #111 51%,
              #fff 51%,
              #fff 100%
            );
        }

        .animate-spin-slow {
          animation: ${spin} 6s linear infinite;
        }

        .animate-float {
          animation: ${float} 4s ease-in-out infinite;
        }

        .animate-pulse-soft {
          animation: ${pulseSoft} 2.5s ease-in-out infinite;
        }

        .animate-pulse {
          animation: ${pulseSkeleton} 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-delay: 0s !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }

        ::-webkit-scrollbar {
          width: 10px;
          height: 10px;
        }
        ::-webkit-scrollbar-thumb {
          background: ${colors.slate300};
          border-radius: 999px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: ${colors.slate400};
        }
      `}
    />
  );
}
