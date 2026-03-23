import type { NailDesign } from '@/types';

export const NAIL_DESIGNS: NailDesign[] = [
  // Ombre
  {
    id: 'ombre-01',
    name: 'Pink Ombre',
    nameVi: 'Ombre Hồng',
    category: 'ombre',
    description: 'Soft gradient from your base color to white or light pink',
    descriptionVi: 'Gradient mềm từ màu gốc sang trắng hoặc hồng nhạt',
    gradientCss: 'linear-gradient(to top, #FF69B4, #FFE4E8, #FFFFFF)',
    accentColor: '#FF69B4',
  },
  {
    id: 'ombre-02',
    name: 'Nude Ombre',
    nameVi: 'Ombre Nude',
    category: 'ombre',
    description: 'Elegant gradient from nude to champagne',
    descriptionVi: 'Gradient thanh lịch từ nude sang champagne',
    gradientCss: 'linear-gradient(to top, #C8965C, #EDD5C5, #F7E7CE)',
    accentColor: '#C8965C',
  },
  {
    id: 'ombre-03',
    name: 'Purple Dream Ombre',
    nameVi: 'Ombre Tím Mơ',
    category: 'ombre',
    description: 'Dreamy gradient from lavender to white',
    descriptionVi: 'Gradient mơ mộng từ lavender sang trắng',
    gradientCss: 'linear-gradient(to top, #9B59B6, #C4A7E4, #F0E6FF)',
    accentColor: '#9B59B6',
  },
  {
    id: 'ombre-04',
    name: 'Rose Gold Ombre',
    nameVi: 'Ombre Vàng Hồng',
    category: 'ombre',
    description: 'Luxurious rose gold gradient effect',
    descriptionVi: 'Hiệu ứng gradient vàng hồng sang trọng',
    gradientCss: 'linear-gradient(to top, #B76E79, #D4A5A5, #F7E7CE)',
    accentColor: '#B76E79',
  },

  // French
  {
    id: 'french-01',
    name: 'Classic French',
    nameVi: 'French Cổ Điển',
    category: 'french',
    description: 'Timeless white tip French manicure',
    descriptionVi: 'Móng French trắng cổ điển vượt thời gian',
    gradientCss: 'linear-gradient(to top, #FFF8F0 70%, #FFFFFF 70%)',
    accentColor: '#FFFFFF',
  },
  {
    id: 'french-02',
    name: 'Colored French Tips',
    nameVi: 'French Màu',
    category: 'french',
    description: 'French tips with your chosen accent color',
    descriptionVi: 'French với màu điểm nhấn bạn chọn',
    gradientCss: 'linear-gradient(to top, #FFE4E8 70%, #FF69B4 70%)',
    accentColor: '#FF69B4',
  },
  {
    id: 'french-03',
    name: 'Baby French',
    nameVi: 'French Baby',
    category: 'french',
    description: 'Delicate thin French tip for a natural look',
    descriptionVi: 'French mỏng nhẹ nhàng cho vẻ tự nhiên',
    gradientCss: 'linear-gradient(to top, #EDD5C5 85%, #FFFFFF 85%)',
    accentColor: '#FFFFFF',
  },

  // Cat Eye
  {
    id: 'cateye-01',
    name: 'Classic Cat Eye',
    nameVi: 'Cat Eye Cổ Điển',
    category: 'cat_eye',
    description: 'Magnetic shimmer line effect',
    descriptionVi: 'Hiệu ứng đường ánh kim từ tính',
    gradientCss:
      'linear-gradient(135deg, #1A1A1A 0%, #4A4A4A 40%, #C0C0C0 50%, #4A4A4A 60%, #1A1A1A 100%)',
    accentColor: '#C0C0C0',
  },
  {
    id: 'cateye-02',
    name: 'Galaxy Cat Eye',
    nameVi: 'Cat Eye Galaxy',
    category: 'cat_eye',
    description: 'Mesmerizing galaxy-like magnetic shimmer',
    descriptionVi: 'Ánh nhũ từ tính huyền ảo như dải ngân hà',
    gradientCss:
      'linear-gradient(135deg, #1A0533 0%, #4B0082 30%, #8B008B 50%, #9400D3 70%, #B8860B 100%)',
    accentColor: '#9400D3',
  },
  {
    id: 'cateye-03',
    name: 'Aurora Cat Eye',
    nameVi: 'Cat Eye Bắc Cực Quang',
    category: 'cat_eye',
    description: 'Aurora borealis inspired color-shifting effect',
    descriptionVi: 'Hiệu ứng đổi màu lấy cảm hứng từ bắc cực quang',
    gradientCss: 'linear-gradient(135deg, #006400 0%, #00CED1 30%, #4169E1 60%, #8B008B 100%)',
    accentColor: '#00CED1',
  },

  // Charm
  {
    id: 'charm-01',
    name: 'Crystal Rhinestone',
    nameVi: 'Đá Pha Lê',
    category: 'charm',
    description: 'Sparkling crystal rhinestone accent',
    descriptionVi: 'Điểm nhấn đá pha lê lấp lánh',
    gradientCss: 'radial-gradient(circle at 60% 35%, #FFFFFF, #E8F4FD, #B8D4F0)',
    accentColor: '#B8D4F0',
  },
  {
    id: 'charm-02',
    name: 'Pearl Accent',
    nameVi: 'Ngọc Trai',
    category: 'charm',
    description: 'Elegant pearl decoration on nails',
    descriptionVi: 'Trang trí ngọc trai thanh lịch trên móng',
    gradientCss: 'radial-gradient(circle at 40% 40%, #FFFFFF, #F0EDE8, #E8E0D5)',
    accentColor: '#E8E0D5',
  },
  {
    id: 'charm-03',
    name: 'Gold Charm',
    nameVi: 'Charm Vàng',
    category: 'charm',
    description: 'Tiny gold charm or bead decoration',
    descriptionVi: 'Trang trí charm hoặc hạt vàng nhỏ xinh',
    gradientCss: 'radial-gradient(circle at 50% 40%, #FFD700, #DAA520, #B8860B)',
    accentColor: '#DAA520',
  },

  // Stickers
  {
    id: 'sticker-01',
    name: 'Floral Stickers',
    nameVi: 'Dán Hoa',
    category: 'sticker',
    description: 'Delicate floral nail stickers',
    descriptionVi: 'Sticker hoa nhỏ xinh trên móng',
    gradientCss:
      'radial-gradient(ellipse at 30% 30%, #FF69B4, transparent), radial-gradient(ellipse at 70% 70%, #FFB6CB, transparent), #FFF8F0',
    accentColor: '#FF69B4',
  },
  {
    id: 'sticker-02',
    name: 'Butterfly Stickers',
    nameVi: 'Dán Bướm',
    category: 'sticker',
    description: 'Whimsical butterfly nail stickers',
    descriptionVi: 'Sticker bướm xinh xắn trên móng',
    gradientCss:
      'radial-gradient(ellipse at 50% 50%, #C4A7E4, transparent), radial-gradient(ellipse at 30% 70%, #87CEEB, transparent), #F0F8FF',
    accentColor: '#C4A7E4',
  },
  {
    id: 'sticker-03',
    name: 'Star & Moon Stickers',
    nameVi: 'Dán Sao & Trăng',
    category: 'sticker',
    description: 'Celestial star and moon stickers',
    descriptionVi: 'Sticker thiên thể sao và trăng',
    gradientCss:
      'radial-gradient(ellipse at 60% 30%, #FFD700, transparent), radial-gradient(ellipse at 20% 70%, #C0C0C0, transparent), #1A1A2E',
    accentColor: '#FFD700',
  },

  // Drawing
  {
    id: 'drawing-01',
    name: 'Simple Flower',
    nameVi: 'Hoa Đơn Giản',
    category: 'drawing',
    description: 'Hand-painted simple flower nail art',
    descriptionVi: 'Vẽ tay hoa đơn giản trên móng',
    gradientCss:
      'radial-gradient(circle at 50% 50%, #FF69B4 0%, #FFB6CB 30%, transparent 60%), #FFF8F0',
    accentColor: '#FF69B4',
  },
  {
    id: 'drawing-02',
    name: 'Geometric Lines',
    nameVi: 'Đường Kẻ Hình Học',
    category: 'drawing',
    description: 'Modern geometric line patterns',
    descriptionVi: 'Họa tiết đường kẻ hình học hiện đại',
    gradientCss:
      'repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(0,0,0,0.1) 8px, rgba(0,0,0,0.1) 9px)',
    accentColor: '#333333',
  },
  {
    id: 'drawing-03',
    name: 'Cherry Blossom',
    nameVi: 'Hoa Anh Đào',
    category: 'drawing',
    description: 'Delicate Japanese cherry blossom art',
    descriptionVi: 'Vẽ hoa anh đào Nhật Bản tinh tế',
    gradientCss:
      'radial-gradient(circle at 40% 35%, #FFB6CB, transparent 40%), radial-gradient(circle at 70% 60%, #FFC0CB, transparent 30%), #FFF5F8',
    accentColor: '#FFB6CB',
  },
];

export const DESIGN_CATEGORIES = [
  { id: 'all', label: 'All Designs', labelVi: 'Tất Cả' },
  { id: 'ombre', label: 'Ombre', labelVi: 'Ombre' },
  { id: 'french', label: 'French', labelVi: 'French' },
  { id: 'cat_eye', label: 'Cat Eye', labelVi: 'Cat Eye' },
  { id: 'charm', label: 'Charm', labelVi: 'Charm' },
  { id: 'sticker', label: 'Stickers', labelVi: 'Sticker' },
  { id: 'drawing', label: 'Drawing', labelVi: 'Vẽ' },
] as const;
