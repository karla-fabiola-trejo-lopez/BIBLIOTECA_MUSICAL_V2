import styled, { css } from "styled-components";

export const AppWrapper = styled.div`
  font-family: ${({ theme }) => theme.fonts.system};
  background-color: ${({ $isLoading, theme }) =>
    $isLoading ? theme.colors.bodyBg : theme.colors.background};
  min-height: 100vh;
  color: ${({ theme }) => theme.colors.text};
  transition: background-color 0.4s ease;

  ${({ $isLoading }) =>
    $isLoading &&
    css`
      opacity: 0.7;
      pointer-events: none;
    `}
`;

export const AppContent = styled.main`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xl};
  padding: ${({ theme }) => theme.spacing.xl};

  @media (min-width: 768px) {
    display: grid;
    grid-template-columns: 1fr 1.5fr 1.2fr;
    gap: ${({ theme }) => theme.spacing.xxl};
    padding: ${({ theme }) => theme.spacing.xxl};
    max-width: 1400px;
    margin: 0 auto;
  }
`;
