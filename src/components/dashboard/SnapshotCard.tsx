"use client";

import { Box, Typography, Divider } from '@mui/material';
import { styled } from '@mui/material/styles';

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

const RangeContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: 16
});

const RangeRow = styled(Box)({
  display: 'flex',
  justifyContent: 'space-between',
  gap: 187
});

const RangeIndicator = styled(Box)(({ theme }) => ({
  width: 317,
  height: 18,
  background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.light} 100%)`,
  borderRadius: '9px',
  position: 'relative',
  margin: theme.spacing(1, 0),
  '&::after': {
    content: '""',
    position: 'absolute',
    top: '50%',
    left: '60%',
    transform: 'translateY(-50%)',
    width: '2px',
    height: '12px',
    backgroundColor: theme.palette.text.primary,
    borderRadius: '1px'
  }
}));

export default function SnapshotCard() {
  return (
    <CardContainer>
      <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary' }}>
        Snapshot
      </Typography>

      <StatRow>
        <StatItem>
          <Typography variant="caption" sx={{ fontWeight: 400, color: 'text.secondary', textTransform: 'capitalize' }}>
            Prev Close
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 500, color: 'text.primary' }}>
            12,051.48
          </Typography>
        </StatItem>
        <StatItem>
          <Typography variant="caption" sx={{ fontWeight: 400, color: 'text.secondary', textTransform: 'capitalize' }}>
            Open
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 500, color: 'text.primary' }}>
            12.000.21
          </Typography>
        </StatItem>
      </StatRow>

      <StatRow>
        <StatItem>
          <Typography variant="caption" sx={{ fontWeight: 400, color: 'text.secondary', textTransform: 'capitalize' }}>
            Trade Time
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 500, color: 'text.primary' }}>
            05:16 PM
          </Typography>
        </StatItem>
        <StatItem>
          <Typography variant="caption" sx={{ fontWeight: 400, color: 'text.secondary', textTransform: 'capitalize' }}>
            Trade Date
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 500, color: 'text.primary' }}>
            01/27/23
          </Typography>
        </StatItem>
      </StatRow>

      <Divider sx={{ borderColor: '#e8e9ff' }} />

      <RangeContainer>
        <RangeRow>
          <StatItem>
            <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary', textTransform: 'capitalize' }}>
              11,999.87
            </Typography>
            <Typography variant="caption" sx={{ fontWeight: 400, color: 'text.secondary', textTransform: 'capitalize' }}>
              Day Low
            </Typography>
          </StatItem>
          <StatItem>
            <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary', textTransform: 'capitalize' }}>
              12,248.15
            </Typography>
            <Typography variant="caption" sx={{ fontWeight: 400, color: 'text.secondary' }}>
              Day High
            </Typography>
          </StatItem>
        </RangeRow>
        
        <RangeIndicator />
        
        <Typography variant="h3" sx={{ fontWeight: 500, color: 'text.primary', textAlign: 'center' }}>
          12.166.60
        </Typography>
      </RangeContainer>

      <Divider sx={{ borderColor: '#e8e9ff' }} />

      <RangeContainer>
        <RangeRow>
          <StatItem>
            <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary', textTransform: 'capitalize' }}>
              10,440.64
            </Typography>
            <Typography variant="caption" sx={{ fontWeight: 400, color: 'text.secondary' }}>
              52 Week Low
            </Typography>
          </StatItem>
          <StatItem>
            <Typography variant="body2" sx={{ fontWeight: 500, color: 'text.primary', textTransform: 'capitalize' }}>
              15,265.42
            </Typography>
            <Typography variant="caption" sx={{ fontWeight: 400, color: 'text.secondary' }}>
              52 Week High
            </Typography>
          </StatItem>
        </RangeRow>
        
        <RangeIndicator />
        
        <Typography variant="h3" sx={{ fontWeight: 500, color: 'text.primary', textAlign: 'center' }}>
          12.166.60
        </Typography>
      </RangeContainer>
    </CardContainer>
  );
}