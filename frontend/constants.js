import { Shield, User } from 'lucide-react';

export const ROLES = [
  { id: 'admin', labelVi: 'Quản trị viên', labelEn: 'Administrator', icon: Shield, color: 'text-indigo-400' },
  { id: 'hr', labelVi: 'Nhân sự (HR)', labelEn: 'HR Dept', icon: User, color: 'text-emerald-400' },
  { id: 'it', labelVi: 'Kỹ thuật (IT)', labelEn: 'IT Dept', icon: User, color: 'text-blue-400' },
  { id: 'sales', labelVi: 'Kinh doanh', labelEn: 'Sales', icon: User, color: 'text-amber-400' }
];

export const CATEGORY_TAGS = [
  'Nội bộ',
  'Chính sách',
  'Quy trình',
  'Bảo mật',
  'Dự án'
];
