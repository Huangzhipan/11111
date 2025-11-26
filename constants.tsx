import React from 'react';
import { NavItem, Product, Advantage, FaqItem } from './types';
import { Factory, Truck, CheckCircle, Package, Users, Globe, Clock, ShieldCheck } from 'lucide-react';

export const NAV_ITEMS: NavItem[] = [
  { key: 'home', href: '#hero' },
  { key: 'about', href: '#about' },
  { key: 'factory', href: '#factory' },
  { key: 'products', href: '#products' },
  { key: 'oem', href: '#oem' },
  { key: 'advantages', href: '#advantages' },
  { key: 'faq', href: '#faq' },
  { key: 'contact', href: '#contact' },
];

export const TRANSLATIONS = {
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      factory: 'Factory Strength',
      products: 'Products',
      oem: 'OEM / ODM',
      advantages: 'Why Us',
      faq: 'FAQ',
      contact: 'Contact Us',
    },
    hero: {
      title: 'Professional Plastic Hanger Manufacturer & Supplier',
      subtitle: 'High-quality hangers from our own injection factory, reliable supply for global brands and cross-border e-commerce sellers.',
      cta: 'Get a Quote',
      stat1: '500k+ Daily Capacity',
      stat2: '50+ Countries Served',
      stat3: '15+ Years Experience',
    },
    about: {
      title: 'About KOCHIHOME',
      subtitle: 'Guangzhou Xingchi E-commerce Co., Ltd.',
      p1: 'Located in the manufacturing hub of China, KOCHIHOME (Guangzhou Xingchi E-commerce Co., Ltd.) specializes in the design, production, and export of high-quality plastic hangers and household injection-molded products.',
      p2: 'We combine powerful factory capabilities with a dedicated international sales team to serve global importers, wholesalers, supermarkets, and cross-border e-commerce sellers on Amazon, Shopee, and TikTok.',
      location: 'Guangzhou, China',
      focus: 'Plastic Injection Molding',
    },
    factory: {
      title: 'Factory Strength',
      subtitle: 'Advanced Equipment & Strict Quality Control',
      f1_title: 'Strong Production Capacity',
      f1_desc: 'Daily production of over 500,000 pieces ensures we meet large volume demands on time.',
      f2_title: 'Strict Quality Control',
      f2_desc: 'Rigorous testing including load-bearing, drop tests, and material inspection.',
      f3_title: 'Modern Equipment',
      f3_desc: 'Equipped with fully automated injection molding machines and robotic arms.',
      f4_title: 'Virgin Materials',
      f4_desc: 'We use premium ABS, PP, and PS materials for durability and finish.',
    },
    products: {
      title: 'Our Products',
      subtitle: 'Versatile Solutions for Every Garment',
      viewDetails: 'View Details',
      close: 'Close',
    },
    oem: {
      title: 'OEM / ODM Service',
      subtitle: 'Customized Solutions for Your Brand',
      desc: 'We support custom colors, logos, and packaging to help you build your brand identity.',
      step1: 'Inquiry',
      step2: 'Sample',
      step3: 'Order',
      step4: 'Production',
      step5: 'Shipment',
    },
    advantages: {
      title: 'Why Choose Us',
      subtitle: 'Your Trusted Partner in China',
    },
    scenarios: {
      title: 'Application Scenarios',
      s1: 'Home Wardrobe',
      s2: 'Fashion Boutique',
      s3: 'Hotel & Laundry',
      s4: 'E-commerce Packaging',
    },
    faq: {
      title: 'Frequently Asked Questions',
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'Start Your Inquiry Today',
      name: 'Your Name',
      company: 'Company Name',
      email: 'Email Address',
      phone: 'WhatsApp / Phone',
      message: 'Message / Requirements',
      submit: 'Send Inquiry',
      submitting: 'Sending...',
      success: 'Thank you! We will contact you shortly.',
      infoTitle: 'Contact Information',
      companyName: 'Guangzhou Xingchi E-commerce Co., Ltd.',
      factoryName: 'Factory: KOCHIHOME Plastic Products',
    },
    footer: {
      rights: 'All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
    }
  },
  zh: {
    nav: {
      home: '首页',
      about: '关于我们',
      factory: '工厂实力',
      products: '产品中心',
      oem: 'OEM / ODM',
      advantages: '核心优势',
      faq: '常见问题',
      contact: '联系我们',
    },
    hero: {
      title: '专业塑料衣架生产制造商',
      subtitle: '源头注塑工厂，专注于为全球品牌和跨境电商卖家提供高品质衣架产品。',
      cta: '获取报价',
      stat1: '日产 50万+ 支',
      stat2: '服务 50+ 国家',
      stat3: '15+ 年制造经验',
    },
    about: {
      title: '关于科驰家居',
      subtitle: '广州星驰电商有限公司',
      p1: 'KOCHIHOME（广州星驰电商有限公司）位于中国制造中心，专注于高品质塑料衣架及注塑家居产品的设计、生产与出口。',
      p2: '我们将强大的工厂生产能力与专业的国际销售团队相结合，致力服务于全球进口商、批发商、商超及亚马逊、Shopee、TikTok等跨境电商卖家。',
      location: '中国 · 广州',
      focus: '注塑成型工艺',
    },
    factory: {
      title: '工厂实力',
      subtitle: '先进设备与严格质控',
      f1_title: '强大产能',
      f1_desc: '日产超过50万支衣架，确保大宗订单按时交付。',
      f2_title: '严格质控',
      f2_desc: '包括承重测试、跌落测试及原材料检测在内的严格质检流程。',
      f3_title: '现代化设备',
      f3_desc: '配备全自动注塑机及机械手自动化生产线。',
      f4_title: '全新原料',
      f4_desc: '坚持使用优质 ABS, PP, PS 原料，拒绝劣质回料。',
    },
    products: {
      title: '产品展示',
      subtitle: '满足各类服装展示需求',
      viewDetails: '查看详情',
      close: '关闭',
    },
    oem: {
      title: 'OEM / ODM 定制服务',
      subtitle: '为您打造专属品牌形象',
      desc: '我们支持颜色、Logo及包装定制，助力您的品牌成长。',
      step1: '询盘',
      step2: '打样',
      step3: '下单',
      step4: '生产',
      step5: '出货',
    },
    advantages: {
      title: '为什么选择我们',
      subtitle: '您值得信赖的中国合作伙伴',
    },
    scenarios: {
      title: '应用场景',
      s1: '家庭收纳',
      s2: '服装专卖店',
      s3: '酒店与洗衣房',
      s4: '电商发货包装',
    },
    faq: {
      title: '常见问题',
    },
    contact: {
      title: '联系我们',
      subtitle: '立即发送询盘',
      name: '您的姓名',
      company: '公司名称',
      email: '电子邮箱',
      phone: 'WhatsApp / 电话',
      message: '留言 / 需求',
      submit: '发送询盘',
      submitting: '发送中...',
      success: '感谢！我们将尽快与您联系。',
      infoTitle: '联系方式',
      companyName: '广州星驰电商有限公司',
      factoryName: '工厂品牌：科驰家居',
    },
    footer: {
      rights: '版权所有',
      privacy: '隐私政策',
      terms: '服务条款',
    }
  }
};

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    nameEn: 'Everyday Plastic Clothes Hanger',
    nameZh: '日常通用塑料衣架',
    featuresEn: ['Eco-friendly PP material', '360° swivel hook', 'Notches for straps'],
    featuresZh: ['环保PP材质', '360°旋转挂钩', '带吊带槽设计'],
    image: 'https://picsum.photos/400/400?random=1'
  },
  {
    id: 'p2',
    nameEn: 'Heavy Duty Thickened Hanger',
    nameZh: '加厚重型承重衣架',
    featuresEn: ['Reinforced structure', 'Holds up to 5kg', 'Ideal for coats & suits'],
    featuresZh: ['加固结构设计', '承重可达5kg', '适合大衣和西装'],
    image: 'https://picsum.photos/400/400?random=2'
  },
  {
    id: 'p3',
    nameEn: 'Non-Slip Shoulder Hanger',
    nameZh: '防滑宽肩无痕衣架',
    featuresEn: ['TPE non-slip pads', 'Ergonomic contour', 'Prevents shoulder bumps'],
    featuresZh: ['TPE防滑垫', '人体工学弧度', '防止将军肩'],
    image: 'https://picsum.photos/400/400?random=3'
  },
  {
    id: 'p4',
    nameEn: 'Kids / Baby Hanger',
    nameZh: '儿童/婴儿专用衣架',
    featuresEn: ['Safe non-toxic material', 'Adjustable size options', 'Cute colorful designs'],
    featuresZh: ['安全无毒材质', '尺寸可调节', '多彩可爱设计'],
    image: 'https://picsum.photos/400/400?random=4'
  },
  {
    id: 'p5',
    nameEn: 'Space-Saving Slim Hanger',
    nameZh: '超薄省空间衣架',
    featuresEn: ['Ultra-thin 5mm profile', 'Maximizes closet space', 'Durable ABS plastic'],
    featuresZh: ['5mm超薄设计', '最大化衣柜空间', '耐用ABS塑料'],
    image: 'https://picsum.photos/400/400?random=5'
  },
  {
    id: 'p6',
    nameEn: 'Multi-functional Clip Hanger',
    nameZh: '多功能裤夹/裙夹',
    featuresEn: ['Adjustable metal clips', 'Rubber coating grips', 'Perfect for skirts & trousers'],
    featuresZh: ['可调节金属夹', '橡胶涂层防滑', '适合裙子和裤子'],
    image: 'https://picsum.photos/400/400?random=6'
  },
];

export const ADVANTAGES: Advantage[] = [
  {
    icon: <Factory className="w-10 h-10 text-orange-500" />,
    titleEn: 'In-house Factory',
    titleZh: '源头工厂直供',
    descEn: 'Direct control over quality and cost, eliminating middlemen.',
    descZh: '直接把控质量与成本，没有中间商赚差价。'
  },
  {
    icon: <Globe className="w-10 h-10 text-orange-500" />,
    titleEn: 'E-commerce Expert',
    titleZh: '跨境电商经验',
    descEn: 'We understand the needs of Amazon, TikTok, and SHEIN sellers.',
    descZh: '深知亚马逊、TikTok、SHEIN等跨境卖家的需求。'
  },
  {
    icon: <Truck className="w-10 h-10 text-orange-500" />,
    titleEn: 'Stable Delivery',
    titleZh: '交期稳定',
    descEn: 'Efficient production lines ensure on-time delivery for all orders.',
    descZh: '高效的生产线确保所有订单按时交付。'
  },
  {
    icon: <Users className="w-10 h-10 text-orange-500" />,
    titleEn: 'Flexible Cooperation',
    titleZh: '合作灵活',
    descEn: 'Support small trial orders, wholesalers, and brand customization.',
    descZh: '支持小批量试单、批发商及品牌定制合作。'
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-orange-500" />,
    titleEn: 'Quality Assurance',
    titleZh: '品质保证',
    descEn: 'ISO certified processes with rigorous pre-shipment inspection.',
    descZh: 'ISO认证流程，严格的出货前检验。'
  },
  {
    icon: <Clock className="w-10 h-10 text-orange-500" />,
    titleEn: 'Fast Response',
    titleZh: '快速响应',
    descEn: 'Professional sales team available 24/7 for inquiries.',
    descZh: '专业销售团队7x24小时在线响应咨询。'
  }
];

export const FAQS: FaqItem[] = [
  {
    questionEn: 'What is your Minimum Order Quantity (MOQ)?',
    questionZh: '你们的起订量 (MOQ) 是多少？',
    answerEn: 'For standard items, our MOQ is 1,000 pcs. For custom colors or logos, MOQ starts at 5,000 pcs.',
    answerZh: '常规产品起订量为1,000个。如需定制颜色或Logo，起订量为5,000个起。'
  },
  {
    questionEn: 'Can you provide free samples?',
    questionZh: '可以提供免费样品吗？',
    answerEn: 'Yes, we can provide stock samples for free, you only need to cover the shipping cost.',
    answerZh: '是的，我们可以免费提供现有样品，您只需承担运费。'
  },
  {
    questionEn: 'What is the production lead time?',
    questionZh: '生产交货期是多久？',
    answerEn: 'Usually 15-25 days after deposit received, depending on order quantity and schedule.',
    answerZh: '通常在收到定金后15-25天，具体取决于订单数量和排期。'
  },
  {
    questionEn: 'Which payment methods do you accept?',
    questionZh: '你们接受哪些付款方式？',
    answerEn: 'We accept T/T (Bank Transfer), L/C at sight, and Alibaba Trade Assurance.',
    answerZh: '我们接受T/T（银行转账）、即期信用证 (L/C) 以及阿里巴巴信保订单。'
  },
];