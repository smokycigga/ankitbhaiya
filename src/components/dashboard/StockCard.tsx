"use client";

import { Box, Typography, Stack } from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import { useState } from 'react';
import type { ReactNode } from 'react';

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

const slideIn = keyframes`
  0% { transform: translateX(-20px); opacity: 0; }
  100% { transform: translateX(0); opacity: 1; }
`;

interface StockCardProps {
  logo: ReactNode;
  name: string;
  symbol: string;
  price: string;
  change: string;
  changePercent: string;
  isPositive: boolean;
  chart: ReactNode;
  backgroundColor: string;
}

const CardContainer = styled(Box)<{ bgcolor: string }>(({ theme, bgcolor }) => ({
  backgroundColor: bgcolor,
  borderRadius: '12px',
  padding: theme.spacing(2.5),
  minWidth: 220,
  height: 130,
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
  cursor: 'pointer',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-4px) scale(1.02)',
    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)',
    '&::before': {
      opacity: 1
    }
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
    opacity: 0,
    transition: 'opacity 0.3s ease'
  }
}));

const HeaderRow = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: 8
});

const CompanyInfo = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: 8
});

const StockInfo = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: 6,
  alignItems: 'flex-end'
});

const PriceRow = styled(Box)({
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'space-between'
});

const PriceInfo = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: 6
});

export default function StockCard({
  logo,
  name,
  symbol,
  price,
  change,
  changePercent,
  isPositive,
  chart,
  backgroundColor
}: StockCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <CardContainer 
      bgcolor={backgroundColor}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      sx={{
        animation: `${slideIn} 0.6s ease-out`,
        '&:hover .price-animation': {
          animation: `${pulse} 0.8s ease-in-out`
        }
      }}
    >
      <HeaderRow>
        <CompanyInfo>
          <Box>
            {logo}
          </Box>
          <Typography variant="caption" sx={{ fontWeight: 600, color: '#2c2c2c', fontSize: '12px' }}>
            {name}
          </Typography>
        </CompanyInfo>
        <StockInfo>
          <Typography variant="caption" sx={{ fontWeight: 500, color: '#2c2c2c', textTransform: 'uppercase', fontSize: '11px' }}>
            {symbol}
          </Typography>
          <Typography 
            variant="caption" 
            sx={{ 
              fontWeight: 600, 
              color: isPositive ? '#77b900' : '#ff2f2f',
              textTransform: 'uppercase',
              fontSize: '11px',
              display: 'flex',
              alignItems: 'center',
              gap: 0.5
            }}
          >
            {isPositive ? '↗' : '↘'} {changePercent}
          </Typography>
        </StockInfo>
      </HeaderRow>
      
      <PriceRow>
        <PriceInfo>
          <Typography variant="caption" sx={{ fontWeight: 500, color: '#838383', textTransform: 'capitalize', fontSize: '11px' }}>
            Current Value
          </Typography>
          <Typography 
            variant="h6" 
            className="price-animation"
            sx={{ 
              fontWeight: 600, 
              color: '#2c2c2c', 
              textTransform: 'capitalize', 
              fontSize: '18px',
              transition: 'all 0.3s ease'
            }}
          >
            {price}
          </Typography>
        </PriceInfo>
        <Box>
          {chart}
        </Box>
      </PriceRow>
    </CardContainer>
  );
}