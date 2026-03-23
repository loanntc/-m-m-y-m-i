import type { NailColor } from '@/types';

export const NAIL_COLORS: NailColor[] = [
  // Nude tones
  { id: 'nude-01', name: 'Soft Nude', nameVi: 'Nude Mềm', hex: '#EDD5C5', category: 'nude' },
  { id: 'nude-02', name: 'Beige', nameVi: 'Beige', hex: '#D4B896', category: 'nude' },
  { id: 'nude-03', name: 'Peachy Cream', nameVi: 'Kem Đào', hex: '#FFCBA4', category: 'nude' },
  { id: 'nude-04', name: 'Warm Caramel', nameVi: 'Caramel Ấm', hex: '#C8965C', category: 'nude' },
  { id: 'nude-05', name: 'Butter Yellow', nameVi: 'Vàng Bơ', hex: '#F9E4B7', category: 'nude' },
  { id: 'nude-06', name: 'Milky Latte', nameVi: 'Latte Sữa', hex: '#E8D5C4', category: 'nude' },

  // Pink tones
  { id: 'pink-01', name: 'Baby Pink', nameVi: 'Hồng Baby', hex: '#FFB6CB', category: 'pink' },
  { id: 'pink-02', name: 'Hot Pink', nameVi: 'Hồng Fuchsia', hex: '#FF69B4', category: 'pink' },
  { id: 'pink-03', name: 'Dusty Rose', nameVi: 'Hồng Đất', hex: '#C27177', category: 'pink' },
  { id: 'pink-04', name: 'Blush', nameVi: 'Hồng Phấn', hex: '#FFE4E8', category: 'pink' },
  { id: 'pink-05', name: 'Mauve', nameVi: 'Hồng Khói', hex: '#9D6B7A', category: 'pink' },
  { id: 'pink-06', name: 'Rose Gold', nameVi: 'Vàng Hồng', hex: '#B76E79', category: 'pink' },

  // Red tones
  { id: 'red-01', name: 'Classic Red', nameVi: 'Đỏ Cổ Điển', hex: '#CC0000', category: 'red' },
  { id: 'red-02', name: 'Wine Red', nameVi: 'Đỏ Rượu Vang', hex: '#722F37', category: 'red' },
  { id: 'red-03', name: 'Coral', nameVi: 'San Hô', hex: '#FF6B6B', category: 'red' },

  // Cool tones
  { id: 'cool-01', name: 'Lavender', nameVi: 'Tím Oải Hương', hex: '#C4A7E4', category: 'cool' },
  { id: 'cool-02', name: 'Lilac Purple', nameVi: 'Tím Lilac', hex: '#9B59B6', category: 'cool' },
  { id: 'cool-03', name: 'Sky Blue', nameVi: 'Xanh Trời', hex: '#87CEEB', category: 'cool' },
  { id: 'cool-04', name: 'Mint Green', nameVi: 'Xanh Bạc Hà', hex: '#98D8C8', category: 'cool' },

  // Neutral
  {
    id: 'neutral-01',
    name: 'Milky White',
    nameVi: 'Trắng Sữa',
    hex: '#FFF8F0',
    category: 'neutral',
  },
  {
    id: 'neutral-02',
    name: 'Classic Black',
    nameVi: 'Đen Cổ Điển',
    hex: '#1A1A1A',
    category: 'neutral',
  },
  {
    id: 'neutral-03',
    name: 'Silver Shimmer',
    nameVi: 'Bạc Nhũ',
    hex: '#C0C0C0',
    category: 'neutral',
  },
  { id: 'neutral-04', name: 'Champagne', nameVi: 'Champagne', hex: '#F7E7CE', category: 'neutral' },
];

export const COLOR_CATEGORIES = [
  { id: 'all', label: 'All Colors', labelVi: 'Tất Cả' },
  { id: 'nude', label: 'Nude & Beige', labelVi: 'Nude & Beige' },
  { id: 'pink', label: 'Pink & Rose', labelVi: 'Hồng & Rose' },
  { id: 'red', label: 'Red & Coral', labelVi: 'Đỏ & San Hô' },
  { id: 'cool', label: 'Cool Tones', labelVi: 'Màu Lạnh' },
  { id: 'neutral', label: 'Neutrals', labelVi: 'Trung Tính' },
] as const;
