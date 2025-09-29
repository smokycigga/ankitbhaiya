"use client";

import { Box, Typography, InputBase, Avatar } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useState } from 'react';
import SearchIcon from '../icons/SearchIcon';
import NotificationIcon from '../icons/NotificationIcon';

const HeaderContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: theme.spacing(3, 4),
  backgroundColor: theme.palette.background.default,
  borderBottom: `1px solid ${theme.palette.divider}`,
  marginLeft: 0,
  position: 'static',
  height: 'auto',
  minHeight: 80
}));

const SearchContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  backgroundColor: 'rgba(255, 255, 255, 0.8)',
  borderRadius: '12px',
  padding: theme.spacing(1.25, 1.5),
  gap: theme.spacing(1),
  width: 344,
  border: `1px solid rgba(228, 228, 231, 0.6)`,
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderColor: theme.palette.primary.main,
    boxShadow: '0 4px 12px rgba(100, 37, 254, 0.1)'
  },
  '&:focus-within': {
    backgroundColor: 'rgba(255, 255, 255, 1)',
    borderColor: theme.palette.primary.main,
    boxShadow: '0 4px 12px rgba(100, 37, 254, 0.15)'
  }
}));

const RightSection = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2)
}));

export default function Header() {
  const [searchValue, setSearchValue] = useState('');
  const [notificationCount, setNotificationCount] = useState(3);

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value);
    // Add search logic here
  };

  return (
    <HeaderContainer>
      <Typography variant="h3" sx={{ 
        fontWeight: 600, 
        color: 'text.primary',
        fontSize: '20px',
        letterSpacing: '-0.01em'
      }}>
        Hello Matt,
      </Typography>
      
      <RightSection>
        <SearchContainer>
          <SearchIcon width={14} height={14} color="#a49f9f" />
          <InputBase
            placeholder="Search for stocks and more"
            value={searchValue}
            onChange={handleSearch}
            sx={{
              flex: 1,
              fontSize: '14px',
              fontWeight: 500,
              color: 'text.secondary',
              '&::placeholder': {
                color: '#a49f9f',
                opacity: 1
              }
            }}
          />
        </SearchContainer>
        
        <Box sx={{ 
          p: 1, 
          borderRadius: '8px', 
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          position: 'relative',
          '&:hover': {
            backgroundColor: 'rgba(100, 37, 254, 0.08)',
            transform: 'scale(1.05)'
          }
        }}
        onClick={() => setNotificationCount(0)}
        >
          <NotificationIcon width={24} height={24} color="#2c2c2c" />
          {notificationCount > 0 && (
            <Box sx={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: 18,
              height: 18,
              backgroundColor: '#ff2f2f',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '10px',
              fontWeight: 600,
              color: 'white',
              animation: 'pulse 2s infinite'
            }}>
              {notificationCount}
            </Box>
          )}
        </Box>
        
        <Avatar
          src="/images/user-avatar.jpg"
          alt="User Avatar"
          sx={{ 
            width: 48, 
            height: 48,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            '&:hover': {
              transform: 'scale(1.05)',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
            }
          }}
        />
      </RightSection>
    </HeaderContainer>
  );
}