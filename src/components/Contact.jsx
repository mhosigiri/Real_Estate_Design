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
  max-width: ${props => props.theme.containerSizes.xl};
  margin: 0 auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${props => props.theme.space[10]};

  ${tokenUtils.mediaQuery('lg')} {
    grid-template-columns: 1fr 1fr;
  }
`;

const InfoSection = styled.div``;

const SectionTitle = styled.h2`
  font-size: ${props => props.theme.fontSizes['4xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  margin-bottom: ${props => props.theme.space[6]};
  color: ${props => props.theme.text.heading};

  ${tokenUtils.mediaQuery('md')} {
    font-size: ${props => props.theme.fontSizes['5xl']};
  }
`;

const Text = styled.p`
  font-size: ${props => props.theme.fontSizes.lg};
  color: ${props => props.theme.text.secondary};
  margin-bottom: ${props => props.theme.space[8]};
  line-height: 1.8;
`;

const AgentsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${props => props.theme.space[4]};
  margin-bottom: ${props => props.theme.space[8]};

  ${tokenUtils.mediaQuery('sm')} {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const AgentCard = styled.div`
  padding: ${props => props.theme.space[6]};
  background-color: ${props => props.theme.background.secondary};
  border-radius: ${props => props.theme.radii.lg};
  border: 2px solid ${props => props.theme.border.default};
  transition: ${props => props.theme.transitions.base};

  &:hover {
    border-color: ${props => props.theme.colors.primary.teal};
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.md};
  }
`;

const AgentName = styled.h3`
  font-size: ${props => props.theme.fontSizes.xl};
  font-weight: ${props => props.theme.fontWeights.semibold};
  margin-bottom: ${props => props.theme.space[2]};
  color: ${props => props.theme.text.heading};
`;

const AgentTitle = styled.div`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.primary.teal};
  font-weight: ${props => props.theme.fontWeights.semibold};
  text-transform: uppercase;
  letter-spacing: ${props => props.theme.letterSpacings.wide};
  margin-bottom: ${props => props.theme.space[2]};
`;

const AgentDetail = styled.div`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.text.secondary};
  margin-bottom: ${props => props.theme.space[1]};
`;

const AgentLink = styled.a`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.space[2]};
  font-size: ${props => props.theme.fontSizes.base};
  font-weight: ${props => props.theme.fontWeights.semibold};
  color: ${props => props.theme.colors.primary.teal};
  margin: ${props => props.theme.space[2]} 0;
  transition: ${props => props.theme.transitions.base};

  &:before {
    content: '';
    display: inline-block;
    width: 16px;
    height: 16px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2300BFA5'%3E%3Cpath d='M20.01 15.38c-1.23 0-2.42-.2-3.53-.56-.35-.12-.74-.03-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z'/%3E%3C/svg%3E");
    background-size: contain;
    background-repeat: no-repeat;
  }

  &:hover {
    color: ${props => props.theme.colors.primary.tealDark};
  }
`;

const FormSection = styled.div``;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space[5]};
  background-color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.space[8]};
  border-radius: ${props => props.theme.radii.lg};
  box-shadow: ${props => props.theme.shadows.lg};
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space[2]};
`;

const Label = styled.label`
  font-size: ${props => props.theme.fontSizes.sm};
  font-weight: ${props => props.theme.fontWeights.semibold};
  color: ${props => props.theme.text.primary};
`;

const Input = styled.input`
  width: 100%;
  height: ${props => props.theme.heights.input};
  padding: 0 ${props => props.theme.space[4]};
  font-family: ${props => props.theme.fonts.primary};
  font-size: ${props => props.theme.fontSizes.base};
  border: 2px solid ${props => props.theme.border.default};
  border-radius: ${props => props.theme.radii.md};
  transition: ${props => props.theme.transitions.base};

  &:focus {
    outline: none;
    border-color: ${props => props.theme.border.focus};
    box-shadow: 0 0 0 3px rgba(0, 191, 165, 0.1);
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: ${props => props.theme.space[3]} ${props => props.theme.space[4]};
  font-family: ${props => props.theme.fonts.primary};
  font-size: ${props => props.theme.fontSizes.base};
  border: 2px solid ${props => props.theme.border.default};
  border-radius: ${props => props.theme.radii.md};
  resize: vertical;
  min-height: 120px;
  transition: ${props => props.theme.transitions.base};

  &:focus {
    outline: none;
    border-color: ${props => props.theme.border.focus};
    box-shadow: 0 0 0 3px rgba(0, 191, 165, 0.1);
  }
`;

const Button = styled.button`
  width: 100%;
  height: ${props => props.theme.heights.button};
  background-color: ${props => props.theme.colors.primary.teal};
  color: ${props => props.theme.colors.neutral.white};
  font-size: ${props => props.theme.fontSizes.base};
  font-weight: ${props => props.theme.fontWeights.semibold};
  border: none;
  border-radius: ${props => props.theme.radii.md};
  cursor: pointer;
  transition: ${props => props.theme.transitions.base};

  &:hover {
    background-color: ${props => props.theme.colors.primary.tealDark};
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.lg};
  }
`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    visitDate: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for your interest, ${formData.name}! We'll contact you soon at ${formData.email} to schedule your viewing.`);
    setFormData({ name: '', email: '', phone: '', visitDate: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Section id="contact">
      <Container>
        <Grid>
          <InfoSection>
            <SectionTitle>Contact Us</SectionTitle>
            <Text>
              Schedule a private showing of this exceptional property. Our team is available to answer any questions.
            </Text>

            <AgentsGrid>
              <AgentCard>
                <AgentName>Ginger Glass</AgentName>
                <AgentTitle>Listing Agent</AgentTitle>
                <AgentDetail>DRE # 01478465</AgentDetail>
                <AgentLink href="tel:310-927-9307">310-927-9307</AgentLink>
                <AgentDetail>Compass</AgentDetail>
              </AgentCard>

              <AgentCard>
                <AgentName>Alexandra Glass</AgentName>
                <AgentTitle>Co-Agent</AgentTitle>
                <AgentDetail>DRE # 02158627</AgentDetail>
                <AgentLink href="tel:424-666-9235">424-666-9235</AgentLink>
                <AgentDetail>Compass</AgentDetail>
              </AgentCard>
            </AgentsGrid>

            <AgentCard>
              <AgentDetail>
                <strong>Compass Office:</strong><br />
                Phone: 310-230-5478
              </AgentDetail>
            </AgentCard>
          </InfoSection>

          <FormSection>
            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="email">Email *</Label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="visitDate">Preferred Visit Date</Label>
                <Input
                  type="date"
                  id="visitDate"
                  name="visitDate"
                  value={formData.visitDate}
                  onChange={handleChange}
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="message">Message</Label>
                <TextArea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your interest in this property..."
                />
              </FormGroup>

              <Button type="submit">Schedule Viewing</Button>
            </Form>
          </FormSection>
        </Grid>
      </Container>
    </Section>
  );
};

export default Contact;
