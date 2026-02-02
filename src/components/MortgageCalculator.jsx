import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { tokenUtils } from '../tokens/utils';

const Section = styled.section`
  padding: ${props => props.theme.space[20]} ${props => props.theme.space[6]};
  background-color: ${props => props.theme.background.secondary};

  ${tokenUtils.mediaQuery('md')} {
    padding: ${props => props.theme.space[24]} ${props => props.theme.space[10]};
  }
`;

const Container = styled.div`
  max-width: ${props => props.theme.containerSizes.lg};
  margin: 0 auto;
`;

const Card = styled.div`
  background-color: ${props => props.theme.colors.neutral.white};
  padding: ${props => props.theme.space[8]};
  border-radius: ${props => props.theme.radii.xl};
  box-shadow: ${props => props.theme.shadows.xl};

  ${tokenUtils.mediaQuery('md')} {
    padding: ${props => props.theme.space[12]};
  }
`;

const Title = styled.h2`
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  margin-bottom: ${props => props.theme.space[8]};
  text-align: center;
  color: ${props => props.theme.text.heading};

  ${tokenUtils.mediaQuery('md')} {
    font-size: ${props => props.theme.fontSizes['4xl']};
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${props => props.theme.space[8]};

  ${tokenUtils.mediaQuery('md')} {
    grid-template-columns: 1fr 1fr;
  }
`;

const InputsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space[5]};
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

const Select = styled.select`
  width: 100%;
  height: ${props => props.theme.heights.input};
  padding: 0 ${props => props.theme.space[4]};
  font-family: ${props => props.theme.fonts.primary};
  font-size: ${props => props.theme.fontSizes.base};
  border: 2px solid ${props => props.theme.border.default};
  border-radius: ${props => props.theme.radii.md};
  cursor: pointer;
  transition: ${props => props.theme.transitions.base};

  &:focus {
    outline: none;
    border-color: ${props => props.theme.border.focus};
  }
`;

const ResultSection = styled.div`
  background-color: ${props => props.theme.background.secondary};
  padding: ${props => props.theme.space[6]};
  border-radius: ${props => props.theme.radii.lg};
  border: 2px solid ${props => props.theme.colors.primary.teal};
`;

const MonthlyPayment = styled.div`
  text-align: center;
  padding: ${props => props.theme.space[6]};
  background-color: ${props => props.theme.colors.primary.teal};
  border-radius: ${props => props.theme.radii.lg};
  margin-bottom: ${props => props.theme.space[6]};
`;

const PaymentLabel = styled.div`
  font-size: ${props => props.theme.fontSizes.sm};
  color: ${props => props.theme.colors.neutral.white};
  opacity: 0.9;
  margin-bottom: ${props => props.theme.space[2]};
  text-transform: uppercase;
  letter-spacing: ${props => props.theme.letterSpacings.wide};
`;

const PaymentValue = styled.div`
  font-size: ${props => props.theme.fontSizes['4xl']};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.colors.neutral.white};
  font-family: ${props => props.theme.fonts.heading};

  ${tokenUtils.mediaQuery('md')} {
    font-size: ${props => props.theme.fontSizes['5xl']};
  }
`;

const Breakdown = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.space[3]};
`;

const BreakdownItem = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: ${props => props.theme.fontSizes.base};
  color: ${props => props.theme.text.secondary};
`;

const BreakdownValue = styled.span`
  font-weight: ${props => props.theme.fontWeights.semibold};
  color: ${props => props.theme.text.primary};
`;

const Divider = styled.div`
  height: 1px;
  background-color: ${props => props.theme.border.default};
  margin: ${props => props.theme.space[2]} 0;
`;

const TotalItem = styled(BreakdownItem)`
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: ${props => props.theme.fontWeights.bold};
  color: ${props => props.theme.text.heading};
  padding-top: ${props => props.theme.space[2]};
`;

const MortgageCalculator = () => {
  const [homePrice, setHomePrice] = useState(29750000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);

  const [results, setResults] = useState({
    principalInterest: 0,
    propertyTax: 0,
    homeInsurance: 0,
    total: 0,
  });

  useEffect(() => {
    calculatePayment();
  }, [homePrice, downPaymentPercent, interestRate, loanTerm]);

  const calculatePayment = () => {
    const downPayment = homePrice * (downPaymentPercent / 100);
    const loanAmount = homePrice - downPayment;
    const monthlyRate = (interestRate / 100) / 12;
    const numberOfPayments = loanTerm * 12;

    let principalInterest = 0;
    if (monthlyRate === 0) {
      principalInterest = loanAmount / numberOfPayments;
    } else {
      principalInterest = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                          (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    }

    const propertyTax = (homePrice * 0.0125) / 12; // 1.25% annually
    const homeInsurance = (homePrice * 0.001) / 12; // 0.1% annually
    const total = principalInterest + propertyTax + homeInsurance;

    setResults({
      principalInterest,
      propertyTax,
      homeInsurance,
      total,
    });
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <Section id="calculator">
      <Container>
        <Card>
          <Title>Mortgage Calculator</Title>
          <Grid>
            <InputsSection>
              <FormGroup>
                <Label>Home Price</Label>
                <Input
                  type="number"
                  value={homePrice}
                  onChange={(e) => setHomePrice(Number(e.target.value))}
                />
              </FormGroup>

              <FormGroup>
                <Label>Down Payment (%)</Label>
                <Input
                  type="number"
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                  min="0"
                  max="100"
                />
              </FormGroup>

              <FormGroup>
                <Label>Interest Rate (%)</Label>
                <Input
                  type="number"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  step="0.125"
                  min="0"
                  max="20"
                />
              </FormGroup>

              <FormGroup>
                <Label>Loan Term</Label>
                <Select
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(Number(e.target.value))}
                >
                  <option value="15">15 years</option>
                  <option value="20">20 years</option>
                  <option value="30">30 years</option>
                </Select>
              </FormGroup>
            </InputsSection>

            <ResultSection>
              <MonthlyPayment>
                <PaymentLabel>Estimated Monthly Payment</PaymentLabel>
                <PaymentValue>{formatCurrency(results.principalInterest)}</PaymentValue>
              </MonthlyPayment>

              <Breakdown>
                <BreakdownItem>
                  <span>Principal & Interest</span>
                  <BreakdownValue>{formatCurrency(results.principalInterest)}</BreakdownValue>
                </BreakdownItem>
                <BreakdownItem>
                  <span>Property Tax (est.)</span>
                  <BreakdownValue>{formatCurrency(results.propertyTax)}</BreakdownValue>
                </BreakdownItem>
                <BreakdownItem>
                  <span>Home Insurance (est.)</span>
                  <BreakdownValue>{formatCurrency(results.homeInsurance)}</BreakdownValue>
                </BreakdownItem>
                <Divider />
                <TotalItem>
                  <span>Total Monthly</span>
                  <BreakdownValue>{formatCurrency(results.total)}</BreakdownValue>
                </TotalItem>
              </Breakdown>
            </ResultSection>
          </Grid>
        </Card>
      </Container>
    </Section>
  );
};

export default MortgageCalculator;
