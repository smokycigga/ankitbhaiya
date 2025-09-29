"use client";

import { Box, Typography, Divider, IconButton } from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import { useState } from 'react';
import Image from 'next/image';

const slideInLeft = keyframes`
  0% { transform: translateX(-20px); opacity: 0; }
  100% { transform: translateX(0); opacity: 1; }
`;
import AmazonIcon from '../icons/AmazonIcon';
import MicrosoftIcon from '../icons/MicrosoftIcon';
import UpsIcon from '../icons/UpsIcon';
import MastercardIcon from '../icons/MastercardIcon';
import PlusIcon from '../icons/PlusIcon';

const CardContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  borderRadius: '16px',
  padding: theme.spacing(3),
  width: 360,
  height: 460,
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(3),
  boxShadow: '0px 10px 70px rgba(100, 37, 254, 0.04)'
}));

const WatchlistHeader = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between'
});

const StockItem = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '12px 8px',
  borderRadius: '8px',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: 'rgba(100, 37, 254, 0.05)',
    transform: 'translateX(4px)'
  }
});

const CompanyInfo = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  flex: 1
});

const PriceInfo = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-end',
  gap: 6,
  minWidth: 80
});

const AddButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: '#e8e9ff',
  borderRadius: '50%',
  width: 44,
  height: 44,
  boxShadow: '0px 4px 17px rgba(0, 0, 0, 0.06)',
  '&:hover': {
    backgroundColor: '#d1d5ff'
  }
}));

const watchlistData = [
  {
    icon: <AmazonIcon width={23} height={24} color="#2c2c2c" />,
    name: 'Amazon.com, Inc.\nAMZN',
    price: '$102.24',
    change: '+3.02',
    isPositive: true
  },
  {
    icon: <Image src="/images/coca-cola-logo.svg" alt="Coca Cola" width={24} height={9} />,
    name: 'Coca-Cola Co\nKO',
    price: '$60.49',
    change: '−0.32',
    isPositive: false
  },
  {
    icon: <Image src="/images/bmw-logo.svg" alt="BMW" width={24} height={24} />,
    name: 'Bayerische Motoren Werke AG\nBMW',
    price: '$92.94',
    change: '+0.59',
    isPositive: true
  },
  {
    icon: <MicrosoftIcon width={24} height={24} color="#2c2c2c" />,
    name: 'Microsoft Corp\nMSFT',
    price: '$248.16',
    change: '+0.16',
    isPositive: true
  },
  {
    icon: <UpsIcon width={19} height={24} color="#2c2c2c" />,
    name: 'United Parcel Service, Inc.\nUPS',
    price: '$182.09',
    change: '+2.39',
    isPositive: true
  },
  {
    icon: <MastercardIcon width={24} height={15} color="#2c2c2c" />,
    name: 'Mastercard Inc\nMA',
    price: '',
    change: '',
    isPositive: true
  }
];

export default function Watchlist() {
  const handleAddStock = () => {
    console.log('Add stock clicked');
    // Add stock logic here
  };

  const handleStockClick = (stockName: string) => {
    console.log(`Clicked on ${stockName}`);
    // Add navigation logic here
  };

  return (
    <CardContainer>
      <WatchlistHeader>
        <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', fontSize: '16px' }}>
          Watchlist
        </Typography>
        <AddButton onClick={handleAddStock}>
          <PlusIcon width={13} height={13} color="#6425fe" />
        </AddButton>
      </WatchlistHeader>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {watchlistData.map((stock, index) => (
          <Box 
            key={index}
            sx={{ animation: `${slideInLeft} 0.6s ease-out ${index * 0.1}s both` }}
          >
            <StockItem onClick={() => handleStockClick(stock.name.split('\n')[0])}>
              <CompanyInfo>
                {stock.icon}
                <Typography 
                  variant="caption" 
                  sx={{ 
                    fontWeight: 500, 
                    color: 'text.primary',
                    whiteSpace: 'pre-line',
                    lineHeight: 1.4
                  }}
                >
                  {stock.name}
                </Typography>
              </CompanyInfo>
              
              {stock.price && (
                <PriceInfo>
                  <Typography variant="caption" sx={{ fontWeight: 500, color: 'text.primary' }}>
                    {stock.price}
                  </Typography>
                  <Typography 
                    variant="caption" 
                    sx={{ 
                      fontWeight: 400, 
                      color: stock.isPositive ? '#77b900' : '#e8464c',
                      textTransform: 'uppercase'
                    }}
                  >
                    {stock.change}
                  </Typography>
                </PriceInfo>
              )}
            </StockItem>
            
            {index < watchlistData.length - 1 && (
              <Divider sx={{ borderColor: '#e8e9ff', my: 1 }} />
            )}
          </Box>
        ))}
      </Box>
    </CardContainer>
  );
}