import React from 'react';

export interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  content: React.ReactNode;
  visual: React.ReactNode;
  bgColor?: string;
}

export interface NavItem {
  id: string;
  label: string;
}