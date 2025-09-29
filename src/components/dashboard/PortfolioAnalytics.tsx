"use client";

import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { LineChart } from '@mui/x-charts/LineChart';

const CardContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  borderRadius: '16px',
  padding: theme.spacing(3),
  width: 740,
  height: 420,
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(3),
  boxShadow: '0px 10px 70px rgba(100, 37, 254, 0.04)'
}));

const HeaderContainer = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between'
});

const TimeFilters = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2)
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
  height: 280,
  position: 'relative'
});

const ValueIndicator = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  backgroundColor: theme.palette.primary.main,
  color: 'white',
  padding: theme.spacing(1, 2),
  borderRadius: '8px',
  zIndex: 10
}));

const YAxisLabels = styled(Box)({
  position: 'absolute',
  right: 0,
  top: 0,
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  paddingTop: 8,
  paddingBottom: 8
});

const XAxisLabels = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  marginTop: 16,
  paddingLeft: 16,
  paddingRight: 16
});

const mockData = [
  { x: 0, y: 3000 },
  { x: 1, y: 6000 },
  { x: 2, y: 9000 },
  { x: 3, y: 12000 },
  { x: 4, y: 15000 },
  { x: 5, y: 14032.56 },
  { x: 6, y: 13000 }
];

const yAxisLabels = ['$15000', '$12000', '$9000', '$6000', '$3000', '$0'];
const xAxisLabels = ['10 am', '11 am', '12 pm', '12 pm', '12 pm', '12 pm'];

export default function PortfolioAnalytics() {
  return (
    <CardContainer>
      <HeaderContainer>
        <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary' }}>
          Portfolio Analytics
        </Typography>
        
        <TimeFilters>
          <TimeFilter isActive>1D</TimeFilter>
          <TimeFilter>5D</TimeFilter>
          <TimeFilter>1M</TimeFilter>
          <TimeFilter>6M</TimeFilter>
          <TimeFilter>1Y</TimeFilter>
          <TimeFilter>5Y</TimeFilter>
          <TimeFilter>Max</TimeFilter>
        </TimeFilters>
      </HeaderContainer>

      <ChartContainer>
        <Box sx={{ position: 'relative', height: '100%' }}>
          <LineChart
            width={620}
            height={244}
            series={[
              {
                data: mockData.map(d => d.y),
                color: '#6425fe',
                curve: 'natural'
              }
            ]}
            margin={{ left: 60, right: 60, top: 20, bottom: 20 }}
            grid={{ horizontal: true, vertical: false }}
            sx={{
              '& .MuiLineElement-root': {
                strokeWidth: 2
              },
              '& .MuiAreaElement-root': {
                fill: 'url(#gradient)',
                fillOpacity: 0.1
              }
            }}
          />
          
          <ValueIndicator>
            <Typography variant="caption" sx={{ color: '#dcd2d2', fontSize: '12px', fontWeight: 400 }}>
              Jan 30, 01:12:16 AM
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 500, fontSize: '16px' }}>
              $14,032.56
            </Typography>
          </ValueIndicator>

          <YAxisLabels>
            {yAxisLabels.map((label, index) => (
              <Typography 
                key={index} 
                variant="caption" 
                sx={{ fontSize: '12px', fontWeight: 400, color: 'text.secondary' }}
              >
                {label}
              </Typography>
            ))}
          </YAxisLabels>
        </Box>

        <XAxisLabels>
          {xAxisLabels.map((label, index) => (
            <Typography 
              key={index} 
              variant="caption" 
              sx={{ fontSize: '12px', fontWeight: 400, color: 'text.secondary' }}
            >
              {label}
            </Typography>
          ))}
        </XAxisLabels>
      </ChartContainer>
    </CardContainer>
  );
}