import styled from "styled-components";

export const DetailCard = styled.div`
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: ${({ theme }) => theme.spacing.xxxl};
  box-shadow: ${({ theme }) => theme.shadows.detail};
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xxl};
`;

export const DetailHeader = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xxl};
  align-items: flex-start;
`;

export const DetailImage = styled.img`
  width: 150px;
  height: 150px;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  box-shadow: ${({ theme }) => theme.shadows.lg};
`;

export const ImagePlaceholder = styled.div`
  width: 150px;
  height: 150px;
  background-color: ${({ theme }) => theme.colors.surfaceAlt};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.textLight};
`;

export const TitleSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm};
`;

export const AlbumTitle = styled.h2`
  margin: 0;
  font-size: ${({ theme }) => theme.fontSizes.remXl};
  color: ${({ theme }) => theme.colors.textHeading};
`;

export const ArtistText = styled.h3`
  margin: 0;
  font-size: ${({ theme }) => theme.fontSizes.remBase};
  color: ${({ theme }) => theme.colors.textMutedDetail};
  font-weight: ${({ theme }) => theme.fontWeights.normal};
`;

export const Badges = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.md};
  margin-top: ${({ theme }) => theme.spacing.md};
`;

export const Badge = styled.span`
  padding: ${({ theme }) => `${theme.spacing.xs} ${theme.spacing.md}`};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  font-size: ${({ theme }) => theme.fontSizes.remSm};
  font-weight: ${({ theme }) => theme.fontWeights.semibold};
`;

export const GenreBadge = styled(Badge)`
  background-color: ${({ theme }) => theme.colors.surfaceBadgeGenre};
  color: ${({ theme }) => theme.colors.textBadgeGenre};
`;

export const ScoreBadge = styled(Badge)`
  background-color: ${({ $level, theme }) => {
    if ($level === "high") return "#dcfce7";
    if ($level === "low") return "#fef2f2";
    return theme.colors.surfaceBadgeScore;
  }};
  color: ${({ $level, theme }) => {
    if ($level === "high") return "#166534";
    if ($level === "low") return "#991b1b";
    return theme.colors.textBadgeScore;
  }};
`;

export const DetailBody = styled.div`
  h4 {
    margin: 0 0 ${({ theme }) => theme.spacing.md} 0;
    font-size: ${({ theme }) => theme.fontSizes.remLg};
    color: ${({ theme }) => theme.colors.textBody};
  }
`;

export const DescriptionText = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textDescription};
  line-height: 1.6;
  font-size: ${({ theme }) => theme.fontSizes.remMd};
  white-space: pre-line;
`;
