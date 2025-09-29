"use client";

import { Box, Stack, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import StockCard from '../components/dashboard/StockCard';
import BalanceCard from '../components/dashboard/BalanceCard';
import MarketChart from '../components/dashboard/MarketChart';
import SnapshotCard from '../components/dashboard/SnapshotCard';
import PortfolioAnalytics from '../components/dashboard/PortfolioAnalytics';
import Watchlist from '../components/dashboard/Watchlist';
import NvidiaIcon from '../components/icons/NvidiaIcon';
import MetaIcon from '../components/icons/MetaIcon';
import TeslaIcon from '../components/icons/TeslaIcon';
import AmdIcon from '../components/icons/AmdIcon';
import ChartUpIcon from '../components/icons/ChartUpIcon';
import ChartDownIcon from '../components/icons/ChartDownIcon';
import ChartUpIcon2 from '../components/icons/ChartUpIcon2';
import NextArrowIcon from '../components/icons/NextArrowIcon';
import Image from 'next/image';
import { useRealTimeData } from '../hooks/useRealTimeData';

const MainContainer = styled(Box)({
  marginLeft: 315,
  minHeight: '100vh',
  backgroundColor: '#f7f6f9',
  position: 'relative',
  display: 'flex',
  flexDirection: 'column'
});

const ContentContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4),
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(3),
  flex: 1
}));

const StocksSection = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  overflowX: 'auto',
  paddingBottom: 12,
  paddingTop: 4,
  '&::-webkit-scrollbar': {
    display: 'none'
  },
  '& > *': {
    flexShrink: 0
  }
});

const MiddleSection = styled(Box)({
  display: 'flex',
  gap: 24,
  alignItems: 'stretch'
});

const BottomSection = styled(Box)({
  display: 'flex',
  gap: 24,
  alignItems: 'stretch'
});

const stocksData = [
  {
    logo: <NvidiaIcon width={24} height={18} color="#2c2c2c" />,
    name: 'Nvidia',
    symbol: 'NVDA',
    price: '$203.65',
    change: '+5.63',
    changePercent: '+5.63',
    isPositive: true,
    chart: <ChartUpIcon width={78} height={24} color="#2c2c2c" />,
    backgroundColor: '#a6f7e2'
  },
  {
    logo: <MetaIcon width={17} height={12} color="#ffffff" />,
    name: 'Meta',
    symbol: 'META',
    price: '$151.74',
    change: '-4.44',
    changePercent: '-4.44',
    isPositive: false,
    chart: <ChartDownIcon width={78} height={24} color="#ffffff" />,
    backgroundColor: '#b79bff'
  },
  {
    logo: <TeslaIcon width={17} height={17} color="#2c2c2c" />,
    name: 'Tesla Inc',
    symbol: 'TSLA',
    price: '$177.90',
    change: '+17.63',
    changePercent: '+17.63',
    isPositive: true,
    chart: <ChartUpIcon2 width={78} height={24} color="#2c2c2c" />,
    backgroundColor: '#ffe5a5'
  },
  {
    logo: <Image src="/images/apple-logo.png" alt="Apple" width={19} height={24} />,
    name: 'Apple Inc',
    symbol: 'AAPL',
    price: '$145.93',
    change: '+23.41',
    changePercent: '+23.41',
    isPositive: true,
    chart: <ChartUpIcon2 width={78} height={24} color="#2c2c2c" />,
    backgroundColor: '#c7ffa5'
  },
  {
    logo: <AmdIcon width={32} height={8} color="#ffffff" />,
    name: 'Advanced Micro Devices, Inc.',
    symbol: 'AMD',
    price: '$75.40',
    change: '-2.01',
    changePercent: '-2.01',
    isPositive: false,
    chart: <ChartDownIcon width={61} height={24} color="#ffffff" />,
    backgroundColor: '#f8a5ff'
  }
];

export default function Home() {
  const realTimeData = useRealTimeData();

  // Update stock data with real-time values
  const updatedStocksData = stocksData.map(stock => {
    const symbol = stock.symbol;
    const realTimeStock = realTimeData[symbol];
    if (realTimeStock) {
      return {
        ...stock,
        price: `$${realTimeStock.price}`,
        change: realTimeStock.change > 0 ? `+${realTimeStock.change}` : `${realTimeStock.change}`,
        changePercent: realTimeStock.changePercent > 0 ? `+${realTimeStock.changePercent.toFixed(2)}` : `${realTimeStock.changePercent.toFixed(2)}`,
        isPositive: realTimeStock.changePercent > 0
      };
    }
    return stock;
  });

  return (
    <Box>
      <Sidebar />
      
      <MainContainer>
        <Header />
        <ContentContainer>
          {/* My Stocks Header */}
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ 
              fontSize: '16px', 
              fontWeight: 600, 
              color: 'text.primary',
              letterSpacing: '0.01em'
            }}>
              My Stocks
            </Typography>
          </Box>

          {/* Stock Cards */}
          <StocksSection>
            {updatedStocksData.map((stock, index) => (
              <StockCard key={index} {...stock} />
            ))}
            <Box sx={{ display: 'flex', alignItems: 'center', ml: 1 }}>
              <NextArrowIcon width={16} height={9} color="#ffffff" />
            </Box>
          </StocksSection>

          {/* Middle Section */}
          <MiddleSection>
            <BalanceCard />
            <MarketChart />
            <SnapshotCard />
          </MiddleSection>

          {/* Bottom Section */}
          <BottomSection>
            <PortfolioAnalytics />
            <Watchlist />
          </BottomSection>
        </ContentContainer>
      </MainContainer>
    </Box>
  );
}