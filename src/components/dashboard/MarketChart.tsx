"use client";

import { Box, Typography, Stack, Chip } from '@mui/material';
import { styled } from '@mui/material/styles';
import { LineChart } from '@mui/x-charts/LineChart';
import MarketChartIcon from '../icons/MarketChartIcon';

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

const TabsContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(2)
}));

const Tab = styled(Chip)<{ isActive?: boolean }>(({ theme, isActive }) => ({
  backgroundColor: isActive ? theme.palette.primary.main : 'transparent',
  color: isActive ? 'white' : theme.palette.text.secondary,
  fontSize: '12px',
  fontWeight: 500,
  height: 26,
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: isActive ? theme.palette.primary.main : theme.palette.action.hover,
    transform: 'translateY(-1px)'
  }
}));

const TimeFilters = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  marginBottom: theme.spacing(2)
}));

const TimeFilter = styled(Typography)<{ isActive?: boolean }>(({ theme, isActive }) => ({
  fontSize: '12px',
  fontWeight: 400,
  color: isActive ? theme.palette.primary.main : theme.palette.text.secondary,
  cursor: 'pointer',
  borderBottom: isActive ? `2px solid ${theme.palette.primary.main}` : '2px solid transparent',
  paddingBottom: '4px',
  transition: 'all 0.2s ease',
  '&:hover': {
    color: theme.palette.primary.main,
    transform: 'translateY(-1px)'
  }
}));

const ChartContainer = styled(Box)({
  height: 160,
  position: 'relative',
  marginBottom: 16
});

const StatsContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: 16
});

const StatRow = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  gap: 96
});

const StatItem = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: 4
});

const mockData = [
  { x: 0, y: 11550 },
  { x: 1, y: 11580 },
  { x: 2, y: 11620 },
  { x: 3, y: 11590 },
  { x: 4, y: 11650 },
  { x: 5, y: 11680 },
  { x: 6, y: 11700 }
];

export default function MarketChart() {
  return (
    <CardContainer>
      <TabsContainer>
        <Tab label="NASDAQ" isActive />
        <Tab label="SSE" />
        <Tab label="Euronext" />
        <Tab label="BSE" />
      </TabsContainer>

      <TimeFilters>
        <TimeFilter isActive>1D</TimeFilter>
        <TimeFilter>5D</TimeFilter>
        <TimeFilter>1M</TimeFilter>
        <TimeFilter>6M</TimeFilter>
        <TimeFilter>1Y</TimeFilter>
      </TimeFilters>

      <ChartContainer>
        <MarketChartIcon width={254} height={160} color="#6425fe" />
      </ChartContainer>

      <StatsContainer>
        <StatRow>
          <StatItem>
            <Typography variant="caption" sx={{ fontWeight: 400, color: 'text.secondary', textTransform: 'capitalize' }}>
              High
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary', textTransform: 'capitalize' }}>
              11,691.89
            </Typography>
          </StatItem>
          <StatItem>
            <Typography variant="caption" sx={{ fontWeight: 400, color: 'text.secondary' }}>
              Prev close (Avr 28 Days)
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary', textTransform: 'capitalize' }}>
              11,512.41
            </Typography>
          </StatItem>
        </StatRow>

        <StatRow>
          <StatItem>
            <Typography variant="caption" sx={{ fontWeight: 400, color: 'text.secondary', textTransform: 'capitalize' }}>
              Low
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary', textTransform: 'capitalize' }}>
              11,470.47
            </Typography>
          </StatItem>
          <StatItem>
            <Typography variant="caption" sx={{ fontWeight: 400, color: 'text.secondary', textTransform: 'capitalize' }}>
              Open
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary', textTransform: 'capitalize' }}>
              11,690.11
            </Typography>
          </StatItem>
        </StatRow>
      </StatsContainer>
    </CardContainer>
  );
}