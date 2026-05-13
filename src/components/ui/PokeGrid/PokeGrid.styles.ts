import styled from "@emotion/styled";
import { mq } from "@PokeTheme/media";

export const PokeCardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;

  ${mq.sm} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  ${mq.md} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  ${mq.lg} {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
  ${mq.xl} {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
`;
