import React, { useState } from 'react';
import styled from 'styled-components';
import { tokenUtils } from '../tokens/utils';

const Section = styled.section`
  padding: ${props => props.theme.space[20]} ${props => props.theme.space[6]};
  background: ${props => props.theme.colors.neutral.white};

  ${tokenUtils.mediaQuery('md')} {
    padding: ${props => props.theme.space[24]} ${props => props.theme.space[10]};
  }
`;

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
`;

const SectionTitle = styled.h2`
  font-size: ${props => props.theme.fontSizes['4xl']};
  font-weight: ${props => props.theme.fontWeights.normal};
  margin-bottom: ${props => props.theme.space[16]};
  color: ${props => props.theme.text.heading};
  text-align: center;
  letter-spacing: -0.02em;

  ${tokenUtils.mediaQuery('md')} {
    font-size: ${props => props.theme.fontSizes['5xl']};
  }
`;

const LevelSelector = styled.div`
  display: flex;
  justify-content: center;
  gap: ${props => props.theme.space[10]};
  margin-bottom: ${props => props.theme.space[16]};
  flex-wrap: wrap;
`;

const LevelButton = styled.button`
  background: none;
  border: none;
  padding: 0;
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: ${props => props.$active ? props.theme.fontWeights.semibold : props.theme.fontWeights.normal};
  color: ${props => props.$active ? props.theme.text.heading : props.theme.text.secondary};
  cursor: pointer;
  transition: color ${props => props.theme.transitions.base};
  position: relative;

  &:after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 0;
    right: 0;
    height: 2px;
    background: ${props => props.theme.colors.primary.teal};
    opacity: ${props => props.$active ? 1 : 0};
    transition: opacity ${props => props.theme.transitions.base};
  }

  &:hover {
    color: ${props => props.theme.text.heading};
  }
`;

const ContentArea = styled.div`
  min-height: 400px;
`;

const LevelHeader = styled.div`
  margin-bottom: ${props => props.theme.space[12]};
  text-align: center;
`;

const LevelName = styled.h3`
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: ${props => props.theme.fontWeights.light};
  color: ${props => props.theme.text.heading};
  margin-bottom: ${props => props.theme.space[2]};
  letter-spacing: -0.01em;
`;

const LevelType = styled.p`
  font-size: ${props => props.theme.fontSizes.base};
  color: ${props => props.theme.text.secondary};
  font-weight: ${props => props.theme.fontWeights.normal};
`;

const FeaturesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space[6]};
  max-width: 700px;
  margin: 0 auto;
`;

const FeatureItem = styled.div`
  font-size: ${props => props.theme.fontSizes.lg};
  color: ${props => props.theme.text.secondary};
  line-height: 1.8;
  padding-left: ${props => props.theme.space[6]};
  position: relative;

  &:before {
    content: '—';
    position: absolute;
    left: 0;
    color: ${props => props.theme.colors.primary.teal};
    font-weight: ${props => props.theme.fontWeights.light};
  }
`;

const Stats = styled.div`
  display: flex;
  justify-content: center;
  gap: ${props => props.theme.space[12]};
  margin-top: ${props => props.theme.space[12]};
  padding-top: ${props => props.theme.space[12]};
`;

const StatItem = styled.div`
  text-align: center;
`;

const StatValue = styled.div`
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: ${props => props.theme.fontWeights.light};
  color: ${props => props.theme.text.heading};
  margin-bottom: ${props => props.theme.space[1]};
`;

const StatLabel = styled.div`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.text.secondary};
  font-weight: ${props => props.theme.fontWeights.normal};
`;

const floorPlans = [
  {
    id: 'upper',
    level: 3,
    name: 'Upper Level',
    type: 'Private Quarters',
    bedrooms: 2,
    bathrooms: 3,
    features: [
      'Primary suite with private terrace and fireplace',
      'Spa-like primary bathroom with dual vanities',
      'Dual walk-in closets with custom built-ins',
      'Secondary bedroom suite with ensuite bath',
      'Panoramic city and ocean views from all rooms',
      'Private meditation and yoga space',
    ]
  },
  {
    id: 'main',
    level: 2,
    name: 'Main Level',
    type: 'Living & Entertainment',
    bedrooms: 0,
    bathrooms: 2,
    features: [
      'Grand formal living room with soaring ceilings',
      'Formal dining area seating up to 14 guests',
      'Gourmet kitchen with top-of-the-line Miele appliances',
      "Chef's kitchen with professional-grade equipment",
      'Temperature-controlled wine cellar for 500+ bottles',
      'Private office with built-in shelving',
      'Pocketing glass doors opening to infinity pool',
      'Multiple outdoor dining and lounge areas',
    ]
  },
  {
    id: 'lower',
    level: 1,
    name: 'Lower Level',
    type: 'Entertainment & Wellness',
    bedrooms: 1,
    bathrooms: 2,
    features: [
      'Dramatic atrium with natural light well',
      'Guest suite with separate entrance and kitchenette',
      'Professional-grade gym with Technogym equipment',
      'Full spa with sauna and steam room',
      'Massage and treatment room with zen garden access',
      'Onyx bar and lounge with seating for 12',
      'State-of-the-art Dolby Atmos home theater (12 seats)',
      'Climate-controlled wine storage',
    ]
  },
];

const FloorPlans = () => {
  const [activeLevel, setActiveLevel] = useState('main');
  const activePlan = floorPlans.find(plan => plan.id === activeLevel);

  return (
    <Section id="floor-plans">
      <Container>
        <SectionTitle>Floor Plans</SectionTitle>

        <LevelSelector>
          {floorPlans.map(plan => (
            <LevelButton
              key={plan.id}
              $active={activeLevel === plan.id}
              onClick={() => setActiveLevel(plan.id)}
            >
              {plan.name}
            </LevelButton>
          ))}
        </LevelSelector>

        <ContentArea>
          <LevelHeader>
            <LevelName>{activePlan.name}</LevelName>
            <LevelType>{activePlan.type}</LevelType>
          </LevelHeader>

          <FeaturesList>
            {activePlan.features.map((feature, index) => (
              <FeatureItem key={index}>
                {feature}
              </FeatureItem>
            ))}
          </FeaturesList>

          {(activePlan.bedrooms > 0 || activePlan.bathrooms > 0) && (
            <Stats>
              {activePlan.bedrooms > 0 && (
                <StatItem>
                  <StatValue>{activePlan.bedrooms}</StatValue>
                  <StatLabel>Bedrooms</StatLabel>
                </StatItem>
              )}
              {activePlan.bathrooms > 0 && (
                <StatItem>
                  <StatValue>{activePlan.bathrooms}</StatValue>
                  <StatLabel>Bathrooms</StatLabel>
                </StatItem>
              )}
            </Stats>
          )}
        </ContentArea>
      </Container>
    </Section>
  );
};

export default FloorPlans;
