import styled, { keyframes } from "styled-components";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export const SearchSection = styled.section`
  background-color: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.xxl};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  box-shadow: ${({ theme }) => theme.shadows.md};
  border-left: 4px solid ${({ theme }) => theme.colors.primary};
`;

export const SearchContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.xxl};

  @media (min-width: 480px) {
    flex-direction: row;
  }
`;

export const SearchInput = styled.input`
  flex: 1;
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.base}`};
  border: 1px solid ${({ theme }) => theme.colors.borderInput};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.fontSizes.base};
  outline: none;
  width: 100%;
  box-sizing: border-box;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const SearchButton = styled.button`
  background-color: ${({ $hasResults, theme }) =>
    $hasResults ? theme.colors.primaryHover : theme.colors.primary};
  color: ${({ theme }) => theme.colors.surface};
  border: none;
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.xl}`};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.fontSizes.base};
  cursor: pointer;
  width: 100%;
  box-sizing: border-box;
  transition: background-color 0.2s ease, transform 0.15s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryHover};
    transform: ${({ $hasResults }) => ($hasResults ? "scale(1.02)" : "none")};
  }

  @media (min-width: 480px) {
    width: auto;
  }
`;

export const ResultsContainer = styled.div`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding-top: ${({ theme }) => theme.spacing.lg};
`;

export const ResultItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => theme.spacing.base} 0;

  @media (min-width: 768px) {
    padding: ${({ theme }) => `${theme.spacing.base} 0`};
  }

  @media (max-width: 767px) {
    padding: ${({ theme }) => `${theme.spacing.xl} 0`};
  }
`;

export const ResultMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

export const ResultName = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.base};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
`;

export const ResultArtist = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const ResultActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.base};
`;

export const AddButton = styled.button`
  background: none;
  border: none;
  color: ${({ $isAlreadyAdded, theme }) =>
    $isAlreadyAdded ? theme.colors.textMuted : theme.colors.primary};
  font-size: ${({ theme }) => theme.spacing.xxl};
  cursor: ${({ $isAlreadyAdded }) => ($isAlreadyAdded ? "default" : "pointer")};
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.base}`};
  transition: color 0.2s ease, transform 0.15s ease;

  &:hover {
    transform: ${({ $isAlreadyAdded }) => ($isAlreadyAdded ? "none" : "scale(1.3)")};
  }
`;

export const LoadingContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  padding: ${({ theme }) => theme.spacing.xl};
  background-color: ${({ theme }) => theme.colors.loadingBg};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  color: ${({ theme }) => theme.colors.loading};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  font-size: ${({ theme }) => theme.fontSizes.base};
`;

export const Spinner = styled.div`
  width: 20px;
  height: 20px;
  border: 3px solid ${({ theme }) => theme.colors.loading}33;
  border-top-color: ${({ theme }) => theme.colors.loading};
  border-radius: 50%;
  animation: ${spin} 0.7s linear infinite;
`;

export const ErrorContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }) => `${theme.spacing.base} ${theme.spacing.xl}`};
  background-color: ${({ theme }) => theme.colors.errorBg};
  border: 1px solid ${({ theme }) => theme.colors.errorBorder};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  color: ${({ theme }) => theme.colors.error};
  font-size: ${({ theme }) => theme.fontSizes.base};
`;

export const RetryButton = styled.button`
  background-color: ${({ theme }) => theme.colors.error};
  color: white;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  padding: ${({ theme }) => `${theme.spacing.xxs} ${theme.spacing.base}`};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.errorDark};
  }
`;
