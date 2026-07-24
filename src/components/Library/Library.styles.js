import styled from "styled-components";

export const LibrarySection = styled.section`
  background-color: ${({ $isEmpty, theme }) =>
    $isEmpty ? "rgba(255, 255, 255, 0.6)" : theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.xxl};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  box-shadow: ${({ $isEmpty, theme }) =>
    $isEmpty ? "none" : theme.shadows.md};
  border: ${({ $isEmpty, theme }) =>
    $isEmpty
      ? `2px dashed ${theme.colors.border}`
      : `4px solid ${theme.colors.success}`};
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
`;

export const LibraryTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
`;

export const EmptyText = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.base};
  color: ${({ theme }) => theme.colors.textMuted};
  font-style: italic;
`;

export const LibraryList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const LibraryItem = styled.li`
  padding: ${({ theme }) => theme.spacing.base} 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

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

export const LibraryMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xxs};
`;

export const LibraryName = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.base};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
  color: ${({ theme }) => theme.colors.text};
`;

export const LibraryArtist = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.xs};
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const DeleteButton = styled.button`
  background-color: ${({ theme }) => theme.colors.error};
  color: white;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  padding: ${({ theme }) => `${theme.spacing.xxs} ${theme.spacing.sm}`};
  font-size: ${({ theme }) => theme.fontSizes.xs};
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.errorDark};
  }
`;
