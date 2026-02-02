import React from 'react';
import styled from 'styled-components';
import { tokenUtils } from '../tokens/utils';

const FooterSection = styled.footer`
  background-color: ${props => props.theme.colors.secondary.darkGreen};
  color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.space[16]} ${props => props.theme.space[6]} ${props => props.theme.space[8]};
`;

const Container = styled.div`
  max-width: ${props => props.theme.containerSizes.xl};
  margin: 0 auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${props => props.theme.space[8]};
  margin-bottom: ${props => props.theme.space[8]};

  ${tokenUtils.mediaQuery('sm')} {
    grid-template-columns: repeat(2, 1fr);
  }

  ${tokenUtils.mediaQuery('md')} {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const Column = styled.div``;

const Title = styled.h4`
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: ${props => props.theme.fontWeights.semibold};
  margin-bottom: ${props => props.theme.space[4]};
  color: ${props => props.theme.colors.neutral.white};
`;

const Text = styled.p`
  font-size: ${props => props.theme.fontSizes.base};
  line-height: 1.6;
  opacity: 0.9;
  margin-bottom: ${props => props.theme.space[2]};
`;

const LinkList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space[2]};
`;

const Link = styled.a`
  font-size: ${props => props.theme.fontSizes.base};
  color: ${props => props.theme.colors.neutral.white};
  opacity: 0.9;
  transition: ${props => props.theme.transitions.base};

  &:hover {
    opacity: 1;
    color: ${props => props.theme.colors.primary.teal};
  }
`;

const Divider = styled.div`
  height: 1px;
  background-color: rgba(255, 255, 255, 0.2);
  margin: ${props => props.theme.space[8]} 0;
`;

const Bottom = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${props => props.theme.space[4]};
  text-align: center;

  ${tokenUtils.mediaQuery('md')} {
    flex-direction: row;
    justify-content: space-between;
  }
`;

const Copyright = styled.p`
  font-size: ${props => props.theme.fontSizes.sm};
  opacity: 0.7;
`;

const LegalText = styled.p`
  font-size: ${props => props.theme.fontSizes.xs};
  opacity: 0.7;
  max-width: 600px;
  line-height: 1.6;
`;

const Footer = () => {
  return (
    <FooterSection>
      <Container>
        <Grid>
          <Column>
            <Title>LUXURY ESTATES</Title>
            <Text>
              Exceptional properties in the world's most prestigious locations.
            </Text>
          </Column>

          <Column>
            <Title>Property</Title>
            <LinkList>
              <li><Link href="#overview">Overview</Link></li>
              <li><Link href="#features">Features</Link></li>
              <li><Link href="#gallery">Gallery</Link></li>
              <li><Link href="#location">Location</Link></li>
            </LinkList>
          </Column>

          <Column>
            <Title>Contact</Title>
            <LinkList>
              <li><Link href="tel:310-927-9307">Phone: 310-927-9307</Link></li>
              <li><Link href="tel:424-666-9235">Phone: 424-666-9235</Link></li>
              <li><Link href="mailto:info@luxuryestates.com">Email: info@luxuryestates.com</Link></li>
            </LinkList>
          </Column>

          <Column>
            <Title>Legal</Title>
            <Text style={{ fontSize: '14px' }}>
              MLS #26643465<br />
              Listed on CLAW<br />
              Last updated: January 28, 2026
            </Text>
          </Column>
        </Grid>

        <Divider />

        <Bottom>
          <Copyright>© 2026 Luxury Estates. All rights reserved.</Copyright>
          <LegalText>
            All information deemed reliable but not guaranteed. Square footage and lot size are approximate.
          </LegalText>
        </Bottom>
      </Container>
    </FooterSection>
  );
};

export default Footer;
