import React from 'react';
import styled from 'styled-components';
import { tokenUtils } from '../tokens/utils';

const Section = styled.section`
  padding: ${props => props.theme.space[20]} ${props => props.theme.space[6]};
  background: linear-gradient(to bottom, rgba(0, 191, 165, 0.02) 0%, ${props => props.theme.background.primary} 100%);

  ${tokenUtils.mediaQuery('md')} {
    padding: ${props => props.theme.space[24]} ${props => props.theme.space[10]};
  }
`;

const Container = styled.div`
  max-width: ${props => props.theme.containerSizes.xl};
  margin: 0 auto;
`;

const Layout = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space[12]};

  ${tokenUtils.mediaQuery('lg')} {
    flex-direction: row;
    gap: ${props => props.theme.space[16]};
  }
`;

const Content = styled.div`
  flex: 2;
`;

const SectionTitle = styled.h2`
  font-size: ${props => props.theme.fontSizes['4xl']};
  font-weight: ${props => props.theme.fontWeights.light};
  margin-bottom: ${props => props.theme.space[10]};
  color: ${props => props.theme.text.heading};
  letter-spacing: -0.02em;

  ${tokenUtils.mediaQuery('md')} {
    font-size: ${props => props.theme.fontSizes['5xl']};
  }
`;

const Description = styled.p`
  font-size: ${props => props.theme.fontSizes.lg};
  line-height: 1.9;
  color: ${props => props.theme.text.secondary};
  margin-bottom: ${props => props.theme.space[6]};
  font-weight: ${props => props.theme.fontWeights.light};

  strong {
    color: ${props => props.theme.text.primary};
    font-weight: ${props => props.theme.fontWeights.medium};
  }
`;

const Sidebar = styled.div`
  flex: 1;
`;

const DetailsSection = styled.div`
  padding-left: ${props => props.theme.space[6]};
  border-left: 1px solid ${props => props.theme.colors.neutral.gray200};

  ${tokenUtils.mediaQuery('lg')} {
    position: sticky;
    top: 100px;
  }
`;

const DetailsTitle = styled.h3`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: ${props => props.theme.fontWeights.normal};
  margin-bottom: ${props => props.theme.space[8]};
  color: ${props => props.theme.text.heading};
  position: relative;
  padding-bottom: ${props => props.theme.space[3]};

  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 40px;
    height: 2px;
    background: ${props => props.theme.colors.primary.teal};
  }
`;

const DetailsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space[5]};
`;

const DetailItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  padding-bottom: ${props => props.theme.space[5]};
  border-bottom: 1px solid ${props => props.theme.colors.neutral.gray200};
  font-size: ${props => props.theme.fontSizes.base};

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
`;

const DetailLabel = styled.span`
  color: ${props => props.theme.text.secondary};
  font-weight: ${props => props.theme.fontWeights.light};
`;

const DetailValue = styled.span`
  color: ${props => props.theme.text.primary};
  font-weight: ${props => props.theme.fontWeights.normal};
  text-align: right;
`;

const PropertyOverview = () => {
  const details = [
    { label: 'Type', value: 'Single Family Residence' },
    { label: 'Style', value: 'Modern Architectural' },
    { label: 'Year Built', value: '2025' },
    { label: 'Lot Size', value: '0.38 Acres (16,553 Sq Ft)' },
    { label: 'Price/Sq Ft', value: '$3,018' },
    { label: 'HOA', value: 'None' },
    { label: 'MLS #', value: '26643465' },
    { label: 'Updated', value: 'January 28, 2026' },
  ];

  return (
    <Section id="overview">
      <Container>
        <Layout>
          <Content>
            <SectionTitle>About This Property</SectionTitle>
            <Description>
              Exceptional design meets refined luxury in this brand-new Beverly Hills architectural masterpiece, 
              set behind privacy gates on a secluded promontory with truly explosive panoramic city-to-ocean views 
              offering the rare combination of dramatic vistas and effortless convenience just moments from the 
              Beverly Hills Hotel and the heart of the city.
            </Description>
            <Description>
              Created by renowned architect <strong>Paul McClean</strong> with interiors by <strong>Waldo Fernandez</strong>, 
              this one-of-a-kind residence is a study in meticulous craftsmanship and elevated modern warmth. 
              Behind the gates, twin marble waterfalls frame a dramatic entry, leading to illuminated travertine 
              paths and a striking glass bridge that reveals the home's stunning three-level design.
            </Description>
            <Description>
              Walls of glass, soaring wood-paneled ceilings, and contrasting accents create a seamless 
              indoor-outdoor flow reminiscent of the world's finest private resorts. An elevator services 
              all levels, enhancing ease and livability throughout.
            </Description>
          </Content>

          <Sidebar>
            <DetailsSection>
              <DetailsTitle>Property Details</DetailsTitle>
              <DetailsList>
                {details.map((detail, index) => (
                  <DetailItem key={index}>
                    <DetailLabel>{detail.label}</DetailLabel>
                    <DetailValue>{detail.value}</DetailValue>
                  </DetailItem>
                ))}
              </DetailsList>
            </DetailsSection>
          </Sidebar>
        </Layout>
      </Container>
    </Section>
  );
};

export default PropertyOverview;
