import React, { useState } from 'react';
import styled from 'styled-components';
import { tokenUtils } from '../tokens/utils';

const HeroSection = styled.section`
  position: relative;
  height: 100vh;
  min-height: 600px;
  overflow: hidden;
`;

const HeroImage = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url(${props => props.$image});
  background-size: cover;
  background-position: center;
  transition: opacity ${props => props.theme.transitions.slow};
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(180deg, 
      rgba(0, 191, 165, 0.15) 0%, 
      rgba(0, 0, 0, 0.3) 50%,
      rgba(0, 0, 0, 0.7) 100%);
  }
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 2;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: ${props => props.theme.space[10]} ${props => props.theme.space[6]};
  max-width: ${props => props.theme.containerSizes.xl};
  margin: 0 auto;

  ${tokenUtils.mediaQuery('md')} {
    padding: ${props => props.theme.space[12]} ${props => props.theme.space[10]};
  }
`;

const TopSection = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
`;

const PriceBadge = styled.div`
  color: ${props => props.theme.colors.neutral.white};
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: ${props => props.theme.fontWeights.light};
  font-family: ${props => props.theme.fonts.primary};
  letter-spacing: -0.01em;
  display: flex;
  align-items: center;
  gap: ${props => props.theme.space[2]};

  &:before {
    content: '';
    display: inline-block;
    width: 20px;
    height: 20px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cpath d='M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z'/%3E%3C/svg%3E");
    background-size: contain;
    background-repeat: no-repeat;
  }

  ${tokenUtils.mediaQuery('md')} {
    font-size: ${props => props.theme.fontSizes['2xl']};
    
    &:before {
      width: 24px;
      height: 24px;
    }
  }
`;

const BottomSection = styled.div`
  max-width: 900px;
`;

const LocationText = styled.div`
  font-size: ${props => props.theme.fontSizes.base};
  color: rgba(255, 255, 255, 0.95);
  font-weight: ${props => props.theme.fontWeights.light};
  margin-bottom: ${props => props.theme.space[3]};
  letter-spacing: 0.05em;
  text-transform: uppercase;

  ${tokenUtils.mediaQuery('md')} {
    font-size: ${props => props.theme.fontSizes.lg};
  }
`;

const Title = styled.h1`
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: ${props => props.theme.fontWeights.light};
  color: ${props => props.theme.colors.neutral.white};
  margin-bottom: ${props => props.theme.space[6]};
  line-height: 1.2;
  letter-spacing: -0.02em;

  ${tokenUtils.mediaQuery('md')} {
    font-size: ${props => props.theme.fontSizes['5xl']};
  }

  ${tokenUtils.mediaQuery('lg')} {
    font-size: ${props => props.theme.fontSizes['6xl']};
  }
`;

const Subtitle = styled.p`
  font-size: ${props => props.theme.fontSizes.base};
  color: rgba(255, 255, 255, 0.85);
  font-weight: ${props => props.theme.fontWeights.light};
  margin-bottom: ${props => props.theme.space[8]};
  line-height: 1.6;
  max-width: 600px;

  ${tokenUtils.mediaQuery('md')} {
    font-size: ${props => props.theme.fontSizes.lg};
  }
`;

const ThumbnailStrip = styled.div`
  display: flex;
  gap: ${props => props.theme.space[3]};
  overflow-x: auto;
  padding: 0;
  max-width: 100%;
  
  &::-webkit-scrollbar {
    display: none;
  }

  ${tokenUtils.mediaQuery('md')} {
    max-width: 700px;
  }
`;

const Thumbnail = styled.button`
  min-width: 100px;
  height: 70px;
  border-radius: ${props => props.theme.radii.md};
  border: 2px solid ${props => props.$active ? props.theme.colors.primary.teal : 'rgba(255, 255, 255, 0.3)'};
  overflow: hidden;
  background: none;
  padding: 0;
  transition: ${props => props.theme.transitions.fast};
  flex-shrink: 0;
  opacity: ${props => props.$active ? 1 : 0.7};

  &:hover {
    border-color: ${props => props.theme.colors.primary.teal};
    opacity: 1;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Hero = () => {
  const images = [
    '/images/R1.webp',
    '/images/R2.webp',
    '/images/R3.webp',
    '/images/R4.webp',
    '/images/R5.webp',
    '/images/R6.webp',
  ];

  const [currentImage, setCurrentImage] = useState(0);

  return (
    <HeroSection>
      <HeroImage $image={images[currentImage]} />
      <HeroContent>
        <TopSection>
          <PriceBadge>$29,750,000</PriceBadge>
        </TopSection>

        <BottomSection>
          <LocationText>Beverly Hills, California</LocationText>
          <Title>1210 Laurel Way</Title>
          <Subtitle>
            A Paul McClean architectural masterpiece with panoramic city-to-ocean views
          </Subtitle>
          
          <ThumbnailStrip>
            {images.map((image, index) => (
              <Thumbnail
                key={index}
                $active={currentImage === index}
                onClick={() => setCurrentImage(index)}
                aria-label={`View image ${index + 1}`}
              >
                <img src={image} alt={`Property ${index + 1}`} />
              </Thumbnail>
            ))}
          </ThumbnailStrip>
        </BottomSection>
      </HeroContent>
    </HeroSection>
  );
};

export default Hero;
