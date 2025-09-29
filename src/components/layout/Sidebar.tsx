"use client";

import { Box, Stack, Typography, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useState } from 'react';
import DashboardIcon from '../icons/DashboardIcon';
import PortfolioIcon from '../icons/PortfolioIcon';
import TradingIcon from '../icons/TradingIcon';
import ResearchIcon from '../icons/ResearchIcon';
import WalletIcon from '../icons/WalletIcon';
import ReportingIcon from '../icons/ReportingIcon';
import TutorialIcon from '../icons/TutorialIcon';
import LogoutIcon from '../icons/LogoutIcon';

const SidebarContainer = styled(Box)(({ theme }) => ({
  width: 315,
  height: '100vh',
  backgroundColor: 'rgba(247, 246, 249, 0.98)',
  backdropFilter: 'blur(10px)',
  padding: theme.spacing(2.5),
  borderRight: `1px solid rgba(228, 228, 231, 0.5)`,
  position: 'fixed',
  left: 0,
  top: 0,
  zIndex: 1000,
  display: 'flex',
  flexDirection: 'column',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    right: 0,
    width: '1px',
    height: '100%',
    background: 'linear-gradient(180deg, transparent 0%, rgba(100, 37, 254, 0.1) 50%, transparent 100%)'
  }
}));

const NavItem = styled(Box)<{ isActive?: boolean }>(({ theme, isActive }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.25),
  padding: theme.spacing(1.25, 1.5),
  borderRadius: theme.shape.borderRadius,
  cursor: 'pointer',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  backgroundColor: isActive ? theme.palette.primary.main : 'transparent',
  color: isActive ? theme.palette.primary.contrastText : theme.palette.secondary.main,
  transform: isActive ? 'translateX(4px)' : 'translateX(0)',
  boxShadow: isActive ? '0 4px 12px rgba(100, 37, 254, 0.15)' : 'none',
  '&:hover': {
    backgroundColor: isActive ? theme.palette.primary.main : 'rgba(100, 37, 254, 0.08)',
    transform: 'translateX(4px)',
    boxShadow: '0 4px 12px rgba(100, 37, 254, 0.1)'
  }
}));

const ThoughtsCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2.5),
  borderRadius: '16px',
  background: 'linear-gradient(135deg, #c7ffa5 0%, #a6f7e2 100%)',
  margin: theme.spacing(3, 0),
  textAlign: 'center',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    background: 'rgba(255, 138, 0, 0.3)',
    filter: 'blur(17px)'
  }
}));

const initialMenuItems = [
  { icon: DashboardIcon, label: 'Dashboard', active: true },
  { icon: PortfolioIcon, label: 'Portfolio', active: false },
  { icon: TradingIcon, label: 'Trading & Market', active: false },
  { icon: ResearchIcon, label: 'Research Portal', active: false },
  { icon: WalletIcon, label: 'Wallet Transfer Pay', active: false },
  { icon: ReportingIcon, label: 'Reporting & Transaction', active: false },
  { icon: TutorialIcon, label: 'Tutorial', active: false }
];

export default function Sidebar() {
  const [menuItems, setMenuItems] = useState(initialMenuItems);

  const handleMenuClick = (clickedIndex: number) => {
    setMenuItems(prev => prev.map((item, index) => ({
      ...item,
      active: index === clickedIndex
    })));
  };

  return (
    <SidebarContainer>
      <Typography variant="h2" sx={{ 
        mb: 4, 
        fontWeight: 700, 
        color: 'text.primary',
        fontSize: '24px',
        letterSpacing: '-0.02em',
        background: 'linear-gradient(135deg, #6425fe 0%, #8a5cff 100%)',
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        Foxstocks
      </Typography>
      
      <Typography variant="body2" sx={{ 
        mb: 3, 
        color: 'text.secondary', 
        fontWeight: 600,
        fontSize: '14px',
        letterSpacing: '0.05em',
        textTransform: 'uppercase'
      }}>
        User Panel
      </Typography>

      <Stack spacing={1}>
        {menuItems.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <NavItem 
              key={item.label} 
              isActive={item.active}
              onClick={() => handleMenuClick(index)}
            >
              <IconComponent width={18} height={18} color="currentColor" />
              <Typography variant="body1" sx={{ fontWeight: 500, fontSize: '16px' }}>
                {item.label}
              </Typography>
            </NavItem>
          );
        })}
      </Stack>

      <ThoughtsCard elevation={0}>
        <Typography variant="caption" sx={{ fontWeight: 500, color: 'text.secondary', mb: 1, display: 'block' }}>
          Thoughts Time
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.primary', lineHeight: 1.4 }}>
          If you aren't willing to own a stock for 10 years, don't even think about owning it for 10 minutes.
        </Typography>
      </ThoughtsCard>

      <NavItem sx={{ mt: 'auto' }}>
        <LogoutIcon width={18} height={18} color="currentColor" />
        <Typography variant="body1" sx={{ fontWeight: 500 }}>
          Logout
        </Typography>
      </NavItem>
    </SidebarContainer>
  );
}