import styled from "styled-components";
import { Link } from "react-router-dom";

export const SongsSection = styled.section`
  background-color: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.xxl};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  box-shadow: ${({ theme }) => theme.shadows.md};
`;

export const SongsTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

export const SongsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const SongsItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => theme.spacing.base} 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  border-left: 3px solid
    ${({ $isFavorite, theme }) =>
      $isFavorite ? theme.colors.primary : "transparent"};
  padding-left: ${({ $isFavorite, theme }) =>
    $isFavorite ? theme.spacing.sm : "0"};
  background-color: ${({ $isFavorite, theme }) =>
    $isFavorite ? "rgba(250, 36, 60, 0.04)" : "transparent"};
  transition: background-color 0.2s ease, border-left 0.2s ease;

  &:last-child {
    border-bottom: none;
  }

  @media (min-width: 768px) {
    padding: ${({ theme }) => `${theme.spacing.base} 0`};
  }

  @media (max-width: 767px) {
    padding: ${({ theme }) => `${theme.spacing.xl} 0`};
  }
`;

export const SongMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

export const SongName = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.md};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.text};
`;

export const SongArtist = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const SongActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.base};
`;

export const SongDuration = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const FavoriteBadge = styled.span`
  color: ${({ theme }) => theme.colors.primary};
  font-size: ${({ theme }) => theme.fontSizes.md};
`;

export const DetailsLink = styled(Link)`
  display: inline-block;
  padding: ${({ theme }) => `${theme.spacing.sm} ${theme.spacing.xxl}`};
  background-color: ${({ theme }) => theme.colors.secondary};
  color: ${({ theme }) => theme.colors.surface};
  text-decoration: none;
  font-size: ${({ theme }) => theme.fontSizes.remSm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  box-shadow: ${({ theme }) => theme.shadows.sm};
  transition: all 0.25s ease-in-out;
  margin-top: ${({ theme }) => theme.spacing.base};
  text-align: center;

  &:hover {
    background-color: ${({ theme }) => theme.colors.secondaryHover};
    color: ${({ theme }) => theme.colors.surface};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.xl};
  }

  &:active {
    transform: translateY(0);
    box-shadow: ${({ theme }) => theme.shadows.sm};
  }
`;
