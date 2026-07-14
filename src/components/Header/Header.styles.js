import styled from "styled-components";

export const StyledHeader = styled.header`
  padding: ${({ theme }) => `${theme.spacing.xxl} ${theme.spacing.huge}`};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderLight};
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const Title = styled.h1`
  font-size: ${({ theme }) => theme.fontSizes.xl};
  font-weight: ${({ theme }) => theme.fontWeights.bold};
  margin: 0;
  letter-spacing: -0.5px;
`;
