import React from 'react';
import styled from 'styled-components';
import { tokenUtils } from '../tokens/utils';

const StatsSection = styled.section`
  background-color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.space[10]} ${props => props.theme.space[6]};
  box-shadow: ${props => props.theme.shadows.sm};
  position: sticky;
  top: 0;
  z-index: ${props => props.theme.zIndices.sticky};

  ${tokenUtils.mediaQuery('md')} {
    padding: ${props => props.theme.space[12]} ${props => props.theme.space[10]};
  }
`;

const Container = styled.div`
  max-width: ${props => props.theme.containerSizes.xl};
  margin: 0 auto;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${props => props.theme.space[6]};

  ${tokenUtils.mediaQuery('sm')} {
    grid-template-columns: repeat(3, 1fr);
  }

  ${tokenUtils.mediaQuery('lg')} {
    grid-template-columns: repeat(6, 1fr);
  }
`;

const StatItem = styled.div`
  text-align: center;
  padding: ${props => props.theme.space[4]};
  border-radius: ${props => props.theme.radii.lg};
  transition: ${props => props.theme.transitions.base};

  &:hover {
    background-color: ${props => props.theme.background.secondary};
    transform: translateY(-2px);
  }
`;

const StatValue = styled.div`
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.primary.teal};
  font-family: ${props => props.theme.fonts.heading};
  margin-bottom: ${props => props.theme.space[2]};

  ${tokenUtils.mediaQuery('md')} {
    font-size: ${props => props.theme.fontSizes['4xl']};
  }
`;

const StatLabel = styled.div`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.text.secondary};
  font-weight: ${props => props.theme.fontWeights.medium};
  text-transform: uppercase;
  letter-spacing: ${props => props.theme.letterSpacings.wide};
`;

const stats = [
  { value: '6', label: 'Bedrooms' },
  { value: '9', label: 'Bathrooms' },
  { value: '9,856', label: 'Sq Ft' },
  { value: '$3,018', label: 'Per Sq Ft' },
  { value: '0.38', label: 'Acres' },
  { value: '2025', label: 'Year Built' },
];

const PropertyStats = () => {
  return (
    <StatsSection>
      <Container>
        <StatsGrid>
          {stats.map((stat, index) => (
            <StatItem key={index}>
              <StatValue>{stat.value}</StatValue>
              <StatLabel>{stat.label}</StatLabel>
            </StatItem>
          ))}
        </StatsGrid>
      </Container>
    </StatsSection>
  );
};

export default PropertyStats;
