import styled, { keyframes } from "styled-components";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export const ResultsSection = styled.section`
  background-color: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.xxl};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  box-shadow: ${({ theme }) => theme.shadows.md};
  border-left: 4px solid ${({ theme }) => theme.colors.loading};
`;

export const ResultsTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.colors.textDark};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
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

export const SongList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const SongItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => `${theme.spacing.base} 0`};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  &:last-child {
    border-bottom: none;
  }
`;

export const SongMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xxs};
`;

export const SongTitle = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.base};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.text};
`;

export const SongArtist = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const SongAlbum = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.textMuted};
  font-style: italic;
`;

export const AddButton = styled.button`
  background-color: ${({ $isAlreadyAdded, theme }) =>
    $isAlreadyAdded ? theme.colors.surfaceAlt : theme.colors.success};
  color: ${({ $isAlreadyAdded, theme }) =>
    $isAlreadyAdded ? theme.colors.textMuted : "white"};
  border: ${({ $isAlreadyAdded, theme }) =>
    $isAlreadyAdded ? `1px solid ${theme.colors.borderLight}` : "none"};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  padding: ${({ theme }) => `${theme.spacing.xxs} ${theme.spacing.base}`};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  cursor: ${({ $isAlreadyAdded }) => ($isAlreadyAdded ? "default" : "pointer")};
  transition: background-color 0.2s ease, transform 0.15s ease;

  &:hover {
    transform: ${({ $isAlreadyAdded }) => ($isAlreadyAdded ? "none" : "scale(1.05)")};
    background-color: ${({ $isAlreadyAdded, theme }) =>
      $isAlreadyAdded ? theme.colors.surfaceAlt : theme.colors.primaryHover};
  }
`;
