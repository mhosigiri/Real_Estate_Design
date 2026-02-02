import React from 'react';
import styled from 'styled-components';
import { tokenUtils } from '../tokens/utils';

const Section = styled.section`
  padding: ${props => props.theme.space[20]} 0;
  background: linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%);
  position: relative;
  overflow: hidden;
`;

const Container = styled.div`
  max-width: ${props => props.theme.containerSizes['2xl']};
  margin: 0 auto;
  padding: 0 ${props => props.theme.space[6]};

  ${tokenUtils.mediaQuery('md')} {
    padding: 0 ${props => props.theme.space[10]};
  }
`;

const Header = styled.div`
  max-width: 800px;
  margin: 0 auto ${props => props.theme.space[16]};
  text-align: center;
`;

const SectionTitle = styled.h2`
  font-size: ${props => props.theme.fontSizes['4xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  margin-bottom: ${props => props.theme.space[4]};
  color: ${props => props.theme.text.heading};

  ${tokenUtils.mediaQuery('md')} {
    font-size: ${props => props.theme.fontSizes['5xl']};
  }
`;

const Subtitle = styled.p`
  font-size: ${props => props.theme.fontSizes.lg};
  color: ${props => props.theme.text.secondary};
  line-height: 1.8;
`;

const FeaturesContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space[20]};
`;

const FeatureRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space[8]};
  align-items: center;

  ${tokenUtils.mediaQuery('lg')} {
    flex-direction: ${props => props.$reverse ? 'row-reverse' : 'row'};
    gap: ${props => props.theme.space[12]};
  }
`;

const FeatureImage = styled.div`
  flex: 1;
  position: relative;
  border-radius: ${props => props.theme.radii['2xl']};
  overflow: hidden;
  box-shadow: ${props => props.theme.shadows['2xl']};
  aspect-ratio: 4/3;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform ${props => props.theme.transitions.slow};
  }

  &:hover img {
    transform: scale(1.05);
  }

  ${tokenUtils.mediaQuery('lg')} {
    min-height: 500px;
  }
`;

const FeatureContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: ${props => props.theme.space[6]};
`;

const FeatureTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.text.heading};
  line-height: 1.2;

  ${tokenUtils.mediaQuery('md')} {
    font-size: ${props => props.theme.fontSizes['4xl']};
  }
`;

const FeatureDescription = styled.p`
  font-size: ${props => props.theme.fontSizes.lg};
  color: ${props => props.theme.text.secondary};
  line-height: 1.8;
`;

const FeatureList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space[3]};
`;

const FeatureListItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: ${props => props.theme.space[3]};
  font-size: ${props => props.theme.fontSizes.base};
  color: ${props => props.theme.text.secondary};

  &:before {
    content: '';
    display: block;
    width: 6px;
    height: 6px;
    background-color: ${props => props.theme.colors.primary.teal};
    border-radius: 50%;
    margin-top: 8px;
    flex-shrink: 0;
  }
`;

const AccentLine = styled.div`
  width: 60px;
  height: 4px;
  background-color: ${props => props.theme.colors.primary.teal};
  border-radius: ${props => props.theme.radii.full};
  margin-bottom: ${props => props.theme.space[4]};
`;

const features = [
  {
    title: 'Panoramic City & Ocean Views',
    description: 'Experience breathtaking vistas from every angle of this architectural masterpiece, positioned on a secluded promontory.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80',
    highlights: [
      'Explosive panoramic city-to-ocean views',
      'Floor-to-ceiling windows throughout',
      'Private terraces on multiple levels',
      'Unobstructed sightlines'
    ]
  },
  {
    title: 'Resort-Style Outdoor Living',
    description: 'An expansive outdoor oasis featuring world-class amenities designed for the ultimate California lifestyle.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
    highlights: [
      'Full-length infinity pool and jacuzzi',
      'Baja ledge for lounging',
      'Multiple dining and entertainment areas',
      'Seamless indoor-outdoor flow'
    ]
  },
  {
    title: 'Entertainment & Wellness',
    description: 'A complete entertainment and wellness floor featuring state-of-the-art facilities for the discerning homeowner.',
    image: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=1200&q=80',
    highlights: [
      'Private home theater with premium acoustics',
      'Professional gym and spa facilities',
      'Sauna, steam room, and massage room',
      'Temperature-controlled wine cellar',
      'Onyx bar and lounge area'
    ]
  },
  {
    title: 'Culinary Excellence',
    description: 'Dual kitchens equipped with the finest Miele appliances and professional-grade equipment for the culinary enthusiast.',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1200&q=80',
    highlights: [
      "Chef's kitchen with Miele appliances",
      'Main gourmet kitchen',
      'Premium stone countertops',
      'Professional-grade equipment',
      'Custom cabinetry and storage'
    ]
  }
];

const Features = () => {
  return (
    <Section id="features">
      <Container>
        <Header>
          <SectionTitle>Unparalleled Luxury & Amenities</SectionTitle>
          <Subtitle>
            Every detail has been meticulously crafted to create an extraordinary living experience 
            that rivals the world's finest private resorts.
          </Subtitle>
        </Header>

        <FeaturesContainer>
          {features.map((feature, index) => (
            <FeatureRow key={index} $reverse={index % 2 === 1}>
              <FeatureImage>
                <img src={feature.image} alt={feature.title} loading="lazy" />
              </FeatureImage>
              <FeatureContent>
                <div>
                  <AccentLine />
                  <FeatureTitle>{feature.title}</FeatureTitle>
                </div>
                <FeatureDescription>{feature.description}</FeatureDescription>
                <FeatureList>
                  {feature.highlights.map((highlight, idx) => (
                    <FeatureListItem key={idx}>{highlight}</FeatureListItem>
                  ))}
                </FeatureList>
              </FeatureContent>
            </FeatureRow>
          ))}
        </FeaturesContainer>
      </Container>
    </Section>
  );
};

export default Features;
