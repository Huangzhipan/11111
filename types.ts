import React from 'react';

export type Language = 'en' | 'zh';

export interface NavItem {
  key: string;
  href: string;
}

export interface Product {
  id: string;
  nameEn: string;
  nameZh: string;
  featuresEn: string[];
  featuresZh: string[];
  image: string;
}

export interface Advantage {
  icon: React.ReactNode;
  titleEn: string;
  titleZh: string;
  descEn: string;
  descZh: string;
}

export interface FaqItem {
  questionEn: string;
  questionZh: string;
  answerEn: string;
  answerZh: string;
}