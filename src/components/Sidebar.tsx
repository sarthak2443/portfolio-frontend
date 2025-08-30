import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';

const SidebarContainer = styled.div`
  width: 200px;
  background-color: #f8f9fa;
  border-right: 1px solid #e5e7eb;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  padding-top: 80px;
`;

const SidebarItem = styled(Link)<{ $isActive: boolean }>`
  display: flex;
  align-items: center;
  padding: 12px 20px;
  text-decoration: none;
  color: ${props => props.$isActive ? '#2563eb' : '#6b7280'};
  background-color: ${props => props.$isActive ? '#eff6ff' : 'transparent'};
  border-right: ${props => props.$isActive ? '3px solid #2563eb' : '3px solid transparent'};
  transition: all 0.2s ease;

  &:hover {
    background-color: #f3f4f6;
    color: #374151;
  }
`;

const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <SidebarContainer>
      <SidebarItem to="/" $isActive={location.pathname === '/'}>
        <span style={{ marginRight: '12px' }}>🏠</span>
        Home
      </SidebarItem>
      <SidebarItem to="/portfolio" $isActive={location.pathname === '/portfolio'}>
        <span style={{ marginRight: '12px' }}>📊</span>
        Portfolios
      </SidebarItem>
      <SidebarItem to="#" $isActive={false}>
        <span style={{ marginRight: '12px' }}>🧪</span>
        Experimentals
      </SidebarItem>
      <SidebarItem to="#" $isActive={false}>
        <span style={{ marginRight: '12px' }}>📚</span>
        Slack Archives
      </SidebarItem>
      <SidebarItem to="#" $isActive={false}>
        <span style={{ marginRight: '12px' }}>👥</span>
        Refer a friend
      </SidebarItem>
      <SidebarItem to="#" $isActive={false}>
        <span style={{ marginRight: '12px' }}>💳</span>
        Gift a subscription
      </SidebarItem>
      <SidebarItem to="#" $isActive={false}>
        <span style={{ marginRight: '12px' }}>👤</span>
        Account
      </SidebarItem>
    </SidebarContainer>
  );
};

export default Sidebar;
