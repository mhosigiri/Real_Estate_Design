import React, { useState } from 'react';
import styled from 'styled-components';
import { tokenUtils } from '../tokens/utils';

const Section = styled.section`
  padding: ${props => props.theme.space[20]} ${props => props.theme.space[6]};
  background-color: ${props => props.theme.background.primary};

  ${tokenUtils.mediaQuery('md')} {
    padding: ${props => props.theme.space[24]} ${props => props.theme.space[10]};
  }
`;

const Container = styled.div`
  max-width: ${props => props.theme.containerSizes['2xl']};
  margin: 0 auto;
`;

const SectionTitle = styled.h2`
  font-size: ${props => props.theme.fontSizes['4xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  margin-bottom: ${props => props.theme.space[10]};
  color: ${props => props.theme.text.heading};
  text-align: center;

  ${tokenUtils.mediaQuery('md')} {
    font-size: ${props => props.theme.fontSizes['5xl']};
  }
`;

const GalleryMasonry = styled.div`
  columns: 1;
  column-gap: ${props => props.theme.space[4]};

  ${tokenUtils.mediaQuery('sm')} {
    columns: 2;
  }

  ${tokenUtils.mediaQuery('lg')} {
    columns: 3;
  }
`;

const GalleryItem = styled.div`
  position: relative;
  margin-bottom: ${props => props.theme.space[4]};
  break-inside: avoid;
  border-radius: ${props => props.theme.radii.xl};
  overflow: hidden;
  cursor: pointer;
  transition: ${props => props.theme.transitions.base};
  box-shadow: ${props => props.theme.shadows.lg};

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${props => props.theme.shadows['2xl']};
  }

  img {
    width: 100%;
    height: auto;
    display: block;
    object-fit: cover;
  }

  &:after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 60%, rgba(0, 0, 0, 0.4) 100%);
    opacity: 0;
    transition: opacity ${props => props.theme.transitions.base};
  }

  &:hover:after {
    opacity: 1;
  }
`;

const ViewButton = styled.button`
  display: block;
  margin: ${props => props.theme.space[8]} auto 0;
  background-color: ${props => props.theme.colors.primary.teal};
  color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.space[4]} ${props => props.theme.space[8]};
  border-radius: ${props => props.theme.radii.md};
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: ${props => props.theme.fontWeights.semibold};
  border: none;
  cursor: pointer;
  transition: ${props => props.theme.transitions.base};

  &:hover {
    background-color: ${props => props.theme.colors.primary.tealDark};
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.lg};
  }
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.95);
  z-index: ${props => props.theme.zIndices.modal};
  display: ${props => props.$isOpen ? 'flex' : 'none'};
  align-items: center;
  justify-content: center;
  padding: ${props => props.theme.space[6]};
`;

const ModalContent = styled.div`
  max-width: 90vw;
  max-height: 90vh;
  position: relative;

  img {
    max-width: 100%;
    max-height: 90vh;
    border-radius: ${props => props.theme.radii.lg};
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: -${props => props.theme.space[6]};
  right: 0;
  background-color: ${props => props.theme.colors.neutral.white};
  color: ${props => props.theme.text.primary};
  width: 48px;
  height: 48px;
  border-radius: ${props => props.theme.radii.full};
  border: none;
  font-size: ${props => props.theme.fontSizes['2xl']};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: ${props => props.theme.transitions.base};

  &:hover {
    background-color: ${props => props.theme.colors.primary.teal};
    color: ${props => props.theme.colors.neutral.white};
  }
`;

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  
  const images = [
    '/images/R7.webp',
    '/images/R8.webp',
    '/images/R9.webp',
    '/images/R10.webp',
    '/images/R11.webp',
    '/images/R12.webp',
    '/images/R13.webp',
    '/images/R14.webp',
    '/images/R15.webp',
    '/images/R16.webp',
    '/images/R17.webp',
    '/images/R18.webp',
    '/images/R19.webp',
    '/images/R20.webp',
  ];

  return (
    <Section id="gallery">
      <Container>
        <SectionTitle>Photo Gallery</SectionTitle>
        <GalleryMasonry>
          {images.slice(0, 12).map((image, index) => (
            <GalleryItem key={index} onClick={() => setSelectedImage(image)}>
              <img src={image} alt={`Property view ${index + 1}`} />
            </GalleryItem>
          ))}
        </GalleryMasonry>
        <ViewButton>View 3D Virtual Tour</ViewButton>
      </Container>

      <Modal $isOpen={selectedImage !== null} onClick={() => setSelectedImage(null)}>
        {selectedImage && (
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <CloseButton onClick={() => setSelectedImage(null)}>×</CloseButton>
            <img src={selectedImage} alt="Property view" />
          </ModalContent>
        )}
      </Modal>
    </Section>
  );
};

export default Gallery;
