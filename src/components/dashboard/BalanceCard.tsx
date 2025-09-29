"use client";

import { Box, Typography, Stack } from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import { useState, useEffect } from 'react';
import ArrowRightIcon from '../icons/ArrowRightIcon';

const countUp = keyframes`
  0% { transform: translateY(20px); opacity: 0; }
  100% { transform: translateY(0); opacity: 1; }
`;

const shimmer = keyframes`
  0% { left: -100%; }
  100% { left: 100%; }
`;

const CardContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  borderRadius: '16px',
  padding: theme.spacing(3),
  width: 360,
  height: 460,
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(3),
  boxShadow: '0px 10px 70px rgba(100, 37, 254, 0.04)',
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0px 20px 80px rgba(100, 37, 254, 0.08)'
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: 0,
    width: '100px',
    height: '100px',
    background: 'linear-gradient(135deg, rgba(100, 37, 254, 0.05) 0%, transparent 70%)',
    borderRadius: '50%',
    transform: 'translate(30px, -30px)'
  }
}));

const BalanceSection = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  padding: '8px 0'
});

const InvestedSection = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
  padding: '8px 0'
});

const TopStockSection = styled(Box)(({ theme }) => ({
  backgroundColor: '#2c2c2c',
  borderRadius: '12px',
  padding: theme.spacing(2.5),
  color: 'white',
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 50%)'
  }
}));

const StockHeader = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between'
});

const StockDetails = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between'
});

const PercentageIndicator = styled(Typography)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: 'white',
  padding: theme.spacing(1, 2),
  borderRadius: '8px',
  fontSize: '14px',
  fontWeight: 600,
  textTransform: 'uppercase',
  textAlign: 'center',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: '-100%',
    width: '100%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
    animation: 'shimmer 2s infinite'
  },
  '@keyframes shimmer': {
    '0%': { left: '-100%' },
    '100%': { left: '100%' }
  }
}));

export default function BalanceCard() {
  const [animatedBalance, setAnimatedBalance] = useState(0);
  const [animatedInvested, setAnimatedInvested] = useState(0);
  const targetBalance = 14032.56;
  const targetInvested = 7532.21;

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const balanceIncrement = targetBalance / steps;
    const investedIncrement = targetInvested / steps;
    
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      setAnimatedBalance(Math.min(balanceIncrement * currentStep, targetBalance));
      setAnimatedInvested(Math.min(investedIncrement * currentStep, targetInvested));
      
      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  return (
    <CardContainer>
      <BalanceSection>
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary' }}>
          Balance
        </Typography>
        <Typography 
          variant="h3" 
          sx={{ 
            fontWeight: 600, 
            color: 'text.primary',
            animation: `${countUp} 0.8s ease-out`,
            fontFeatureSettings: '"tnum"'
          }}
        >
          ${animatedBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </Typography>
      </BalanceSection>

      <InvestedSection>
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary' }}>
          Invested
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography 
            variant="h3" 
            sx={{ 
              fontWeight: 600, 
              color: 'text.primary',
              animation: `${countUp} 0.8s ease-out 0.2s both`,
              fontFeatureSettings: '"tnum"'
            }}
          >
            ${animatedInvested.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </Typography>
          <Box sx={{ 
            transition: 'transform 0.3s ease',
            '&:hover': { transform: 'translateX(4px)' }
          }}>
            <ArrowRightIcon width={24} height={24} color="#6425fe" />
          </Box>
        </Box>
      </InvestedSection>

      <TopStockSection>
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.secondary', mb: 2 }}>
          Top Stock
        </Typography>
        
        <StockHeader>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <Box sx={{ width: 17, height: 17, backgroundColor: '#e278a6', borderRadius: '2px' }} />
            <Typography variant="caption" sx={{ fontWeight: 500 }}>
              Tesla Inc
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Typography variant="caption" sx={{ fontWeight: 400, textTransform: 'uppercase' }}>
              TSLA
            </Typography>
            <Typography variant="caption" sx={{ fontWeight: 400, color: '#77b900', textTransform: 'uppercase' }}>
              +17.63
            </Typography>
          </Box>
        </StockHeader>

        <StockDetails>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Typography variant="caption" sx={{ fontWeight: 400, textTransform: 'capitalize' }}>
              Invested Value
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500, textTransform: 'capitalize' }}>
              $29.34
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Typography variant="caption" sx={{ fontWeight: 400, textTransform: 'capitalize' }}>
              Current Value
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500, textTransform: 'capitalize' }}>
              $177.90
            </Typography>
          </Box>
        </StockDetails>
      </TopStockSection>

      <PercentageIndicator>
        +5.63%
      </PercentageIndicator>
    </CardContainer>
  );
}