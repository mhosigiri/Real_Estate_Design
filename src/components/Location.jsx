import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { tokenUtils } from '../tokens/utils';

const Section = styled.section`
  padding: ${props => props.theme.space[20]} 0;
  background-color: ${props => props.theme.background.primary};
  position: relative;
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
  margin: 0 auto ${props => props.theme.space[12]};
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

const MapSection = styled.div`
  position: relative;
  margin-bottom: ${props => props.theme.space[12]};
`;

const MapContainer = styled.div`
  width: 100%;
  height: 500px;
  border-radius: ${props => props.theme.radii['2xl']};
  overflow: hidden;
  box-shadow: ${props => props.theme.shadows['2xl']};
  position: relative;

  ${tokenUtils.mediaQuery('lg')} {
    height: 600px;
  }
`;

const AddressBadge = styled.div`
  position: absolute;
  top: ${props => props.theme.space[6]};
  left: 50%;
  transform: translateX(-50%);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: ${props => props.theme.space[4]} ${props => props.theme.space[8]};
  border-radius: ${props => props.theme.radii.full};
  box-shadow: ${props => props.theme.shadows.lg};
  font-size: ${props => props.theme.fontSizes.base};
  font-weight: ${props => props.theme.fontWeights.semibold};
  color: ${props => props.theme.text.primary};
  z-index: 2;
`;

const LandmarksSection = styled.div`
  margin-top: ${props => props.theme.space[16]};
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
`;

const LandmarksHeader = styled.h3`
  font-size: ${props => props.theme.fontSizes['2xl']};
  font-weight: ${props => props.theme.fontWeights.light};
  color: ${props => props.theme.text.heading};
  margin-bottom: ${props => props.theme.space[10]};
  text-align: center;
  letter-spacing: -0.01em;

  ${tokenUtils.mediaQuery('md')} {
    font-size: ${props => props.theme.fontSizes['3xl']};
  }
`;

const LandmarksList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space[8]};
`;

const LandmarkItem = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: ${props => props.theme.space[6]} 0;
  border-bottom: 1px solid ${props => props.theme.colors.neutral.gray200};
  transition: opacity ${props => props.theme.transitions.base};

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    opacity: 0.7;
  }
`;

const LandmarkName = styled.div`
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: ${props => props.theme.fontWeights.normal};
  color: ${props => props.theme.text.heading};
`;

const LandmarkDistance = styled.div`
  font-size: ${props => props.theme.fontSizes.base};
  color: ${props => props.theme.text.secondary};
  font-weight: ${props => props.theme.fontWeights.light};
`;

const NeighborhoodInfo = styled.div`
  margin-top: ${props => props.theme.space[16]};
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  text-align: center;
`;

const NeighborhoodTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes['2xl']};
  font-weight: ${props => props.theme.fontWeights.light};
  color: ${props => props.theme.text.heading};
  margin-bottom: ${props => props.theme.space[6]};
  letter-spacing: -0.01em;
`;

const NeighborhoodText = styled.p`
  font-size: ${props => props.theme.fontSizes.base};
  color: ${props => props.theme.text.secondary};
  line-height: 1.8;
  font-weight: ${props => props.theme.fontWeights.light};
`;

const landmarks = [
  { 
    name: 'Beverly Hills Hotel', 
    distance: '0.8 miles'
  },
  { 
    name: 'Rodeo Drive', 
    distance: '1.2 miles'
  },
  { 
    name: 'Spago Beverly Hills', 
    distance: '1.5 miles'
  },
  { 
    name: 'LAX International Airport', 
    distance: '14 miles'
  },
];

// Load Google Maps Script
const loadGoogleMapsScript = (apiKey) => {
  return new Promise((resolve, reject) => {
    if (window.google) {
      resolve(window.google);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve(window.google);
    script.onerror = reject;
    document.head.appendChild(script);
  });
};

const Location = () => {
  const mapRef = useRef(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    const initMap = async () => {
      try {
        const apiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;
        
        if (!apiKey) {
          console.error('Google Maps API key not found. Please add REACT_APP_GOOGLE_MAPS_API_KEY to your .env file');
          return;
        }
        
        await loadGoogleMapsScript(apiKey);

        if (mapRef.current && window.google) {
          // Property location: 1210 Laurel Way, Beverly Hills, CA 90210
          const propertyLocation = { lat: 34.0989, lng: -118.4167 };

          const map = new window.google.maps.Map(mapRef.current, {
            center: propertyLocation,
            zoom: 15,
            mapTypeControl: true,
            streetViewControl: true,
            fullscreenControl: true,
            zoomControl: true,
            styles: [
              {
                featureType: 'poi',
                elementType: 'labels',
                stylers: [{ visibility: 'off' }]
              }
            ]
          });

          // Custom marker
          const marker = new window.google.maps.Marker({
            position: propertyLocation,
            map: map,
            animation: window.google.maps.Animation.DROP,
            title: '1210 Laurel Way, Beverly Hills',
          });

          // Info window
          const infoWindow = new window.google.maps.InfoWindow({
            content: `
              <div style="padding: 16px; font-family: 'Inter', sans-serif; max-width: 250px;">
                <h3 style="margin: 0 0 8px 0; font-size: 18px; font-weight: 600; color: #2D3748;">
                  $29,750,000
                </h3>
                <p style="margin: 0 0 4px 0; font-size: 14px; color: #718096;">
                  1210 Laurel Way<br>
                  Beverly Hills, CA 90210
                </p>
                <p style="margin: 8px 0 0 0; font-size: 14px; color: #2D3748;">
                  <strong>6</strong> beds | <strong>9</strong> baths | <strong>9,856</strong> sqft
                </p>
              </div>
            `
          });

          marker.addListener('click', () => {
            infoWindow.open(map, marker);
          });

          // Open info window by default after a short delay
          setTimeout(() => {
            infoWindow.open(map, marker);
          }, 500);

          setMapLoaded(true);
        }
      } catch (error) {
        console.error('Error loading Google Maps:', error);
      }
    };

    initMap();
  }, []);

  return (
    <Section id="location">
      <Container>
        <Header>
          <SectionTitle>Prime Beverly Hills Location</SectionTitle>
          <Subtitle>
            Perfectly positioned for unparalleled access to the very best of Beverly Hills, 
            with world-class dining, luxury shopping, and cultural landmarks all within minutes.
          </Subtitle>
        </Header>

        <MapSection>
          <MapContainer ref={mapRef}>
            <AddressBadge>1210 Laurel Way, Beverly Hills, CA 90210</AddressBadge>
          </MapContainer>
        </MapSection>

        <LandmarksSection>
          <LandmarksHeader>Minutes From Everything That Matters</LandmarksHeader>
          <LandmarksList>
            {landmarks.map((landmark, index) => (
              <LandmarkItem key={index}>
                <LandmarkName>{landmark.name}</LandmarkName>
                <LandmarkDistance>{landmark.distance}</LandmarkDistance>
              </LandmarkItem>
            ))}
          </LandmarksList>
        </LandmarksSection>

        <NeighborhoodInfo>
          <NeighborhoodTitle>The Beverly Hills Lifestyle</NeighborhoodTitle>
          <NeighborhoodText>
            Beverly Hills represents the pinnacle of Southern California living. This exclusive enclave 
            offers an unmatched combination of privacy, prestige, and convenience. From Michelin-starred 
            restaurants and high-end boutiques to prestigious country clubs and top-rated schools, 
            everything you need for an extraordinary lifestyle is moments away.
          </NeighborhoodText>
        </NeighborhoodInfo>
      </Container>
    </Section>
  );
};

export default Location;
