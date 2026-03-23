'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import type { Language } from '@/types';

type TranslationKey = keyof typeof translations.en;

const translations = {
  en: {
    // Nav
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.booking': 'Book Now',
    'nav.admin': 'Admin',
    'nav.tagline': 'Nail Studio',

    // Hero
    'hero.title': 'Your Dream Nails,',
    'hero.title2': 'Crafted With Love',
    'hero.subtitle':
      'Choose your style, customize every detail, and book your appointment with ease.',
    'hero.cta': 'Book Your Appointment',
    'hero.explore': 'Explore Services',

    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'Choose the perfect package for your nail goals',
    'services.popular': 'Most Popular',
    'services.bookNow': 'Book Now',
    'services.includes': 'Includes:',
    'services.from': 'from',
    'services.additional.title': 'Additional Services',
    'services.additional.subtitle': 'Add extra upgrades after your main service',
    'services.additional.design': 'Design Upgrades',
    'services.additional.care': 'Care Services',

    // Booking steps
    'step.service': 'Service',
    'step.color': 'Color',
    'step.design': 'Design',
    'step.customize': 'Customize',
    'step.extras': 'Extras',
    'step.appointment': 'Appointment',
    'step.payment': 'Payment',
    'step.confirm': 'Confirm',

    // Color selection
    'color.title': 'Choose Your Gel Color',
    'color.subtitle': 'Select up to {max} gel colors for your nails',
    'color.selected': 'Selected Colors',
    'color.compare': 'Compare 2 Designs',
    'color.compareHint': 'Select 2 colors to compare side-by-side on a hand',
    'color.comparing': 'Comparing: {a} vs {b}',
    'color.stopCompare': 'Stop Comparing',
    'color.all': 'All Colors',
    'color.handPreview': 'Hand Preview',
    'color.swatchView': 'Color Swatches',

    // Design selection
    'design.title': 'Choose Your Nail Design',
    'design.subtitle': 'Select up to {max} design services',
    'design.selected': 'Selected Designs',
    'design.order': 'Design Order (drag to reorder before confirming)',
    'design.confirm': 'Confirm Design Order',
    'design.confirmed': 'Design Confirmed',
    'design.cannotChange':
      'Design order is locked. You cannot change the order after confirmation.',
    'design.compareMode': 'Compare Mode',
    'design.compare.title': 'Compare Designs',
    'design.selectCompare': 'Select 2 designs to compare',

    // Finger customization
    'finger.title': 'Customize Per Finger',
    'finger.subtitle': 'Apply your design to all fingers or customize each one',
    'finger.applyAll': 'Apply to All Fingers',
    'finger.customize': 'Customize Per Finger',
    'finger.leftHand': 'Left Hand',
    'finger.rightHand': 'Right Hand',
    'finger.thumb': 'Thumb',
    'finger.index': 'Index',
    'finger.middle': 'Middle',
    'finger.ring': 'Ring',
    'finger.pinky': 'Pinky',
    'finger.selectFinger': 'Click a finger to customize',
    'finger.color': 'Color',
    'finger.design': 'Design',

    // Additional services
    'extras.title': 'Additional Services',
    'extras.subtitle': 'Enhance your nail experience with add-ons',
    'extras.note': 'Additional services will be confirmed and priced after completion',
    'extras.perFinger': 'Per Finger',
    'extras.allFingers': 'All Fingers',
    'extras.selectFingers': 'Select Fingers',
    'extras.estimatedCost': 'Estimated Cost',
    'extras.add': 'Add Service',
    'extras.remove': 'Remove',
    'extras.selected': 'Selected Add-ons',
    'extras.none': 'No extras selected',
    'extras.priceRange': '{min} - {max}',
    'extras.skip': 'Skip, proceed to appointment',

    // Appointment
    'apt.title': 'Book Your Appointment',
    'apt.subtitle': 'Choose your preferred date and time',
    'apt.selectDate': 'Select Date',
    'apt.selectTime': 'Select Time',
    'apt.unavailable': 'Unavailable',
    'apt.available': 'Available',
    'apt.yourInfo': 'Your Information',
    'apt.name': 'Full Name',
    'apt.phone': 'Phone Number',
    'apt.email': 'Email (optional)',
    'apt.notes': 'Special Notes',
    'apt.notesPlaceholder': 'Any special requests or notes...',
    'apt.namePlaceholder': 'Enter your full name',
    'apt.phonePlaceholder': 'Enter your phone number',
    'apt.emailPlaceholder': 'Enter your email address',
    'apt.today': 'Today',
    'apt.prev': 'Previous',
    'apt.next': 'Next',

    // Payment
    'pay.title': 'Payment Method',
    'pay.subtitle': 'Choose how you would like to pay',
    'pay.now': 'Pay Now',
    'pay.store': 'Pay In Store',
    'pay.nowDesc': 'Pay via bank transfer and get 5% discount on your bill',
    'pay.storeDesc': 'Pay in full when you arrive at the salon',
    'pay.discount': '5% Early Bird Discount',
    'pay.discountApplied': '5% discount applied!',
    'pay.firstClients': 'Offer for first 100 clients who book and pay online',
    'pay.remaining': '{n} spots remaining',
    'pay.noRefund':
      '⚠️ Note: Once payment is confirmed, bookings are non-refundable. Please arrive on time.',
    'pay.noRefundVi':
      '⚠️ Lưu ý: Sau khi xác nhận thanh toán, đặt lịch không được hoàn tiền. Vui lòng đến đúng giờ.',
    'pay.summary': 'Order Summary',
    'pay.basePrice': 'Service',
    'pay.additional': 'Additional Services (estimated)',
    'pay.subtotal': 'Subtotal',
    'pay.discountAmt': 'Discount (5%)',
    'pay.total': 'Total',
    'pay.proceed': 'Proceed to Payment',
    'pay.confirm': 'Confirm Booking',

    // Bank transfer
    'bank.title': 'Bank Transfer',
    'bank.subtitle': 'Select your bank and complete the transfer',
    'bank.selectBank': 'Select Bank',
    'bank.accountNumber': 'Account Number',
    'bank.accountName': 'Account Name',
    'bank.amount': 'Transfer Amount',
    'bank.reference': 'Transfer Reference',
    'bank.copyAll': 'Copy All Details',
    'bank.copied': 'Copied!',
    'bank.openApp': 'Open Banking App',
    'bank.confirm': 'I Have Completed the Transfer',
    'bank.note':
      'Please use the exact transfer reference so we can verify your payment automatically.',
    'bank.qrNote': 'Or scan QR code with your banking app',

    // Confirmation
    'confirm.title': 'Booking Confirmed!',
    'confirm.subtitle': 'Your appointment has been successfully booked',
    'confirm.bookingId': 'Booking ID',
    'confirm.service': 'Service',
    'confirm.date': 'Date & Time',
    'confirm.payment': 'Payment',
    'confirm.payNow': 'Bank Transfer (Paid)',
    'confirm.payStore': 'Pay In Store',
    'confirm.total': 'Total Amount',
    'confirm.reminder': 'Please arrive 5 minutes before your appointment.',
    'confirm.address': 'Studio Address',
    'confirm.addCalendar': 'Add to Calendar',
    'confirm.newBooking': 'Make Another Booking',
    'confirm.goHome': 'Back to Home',

    // Common
    'btn.next': 'Next',
    'btn.back': 'Back',
    'btn.continue': 'Continue',
    'btn.confirm': 'Confirm',
    'btn.save': 'Save',
    'btn.cancel': 'Cancel',
    'btn.close': 'Close',
    'btn.select': 'Select',
    'btn.deselect': 'Deselect',
    'btn.viewAll': 'View All',

    // Admin
    'admin.title': 'Admin Dashboard',
    'admin.login': 'Admin Login',
    'admin.password': 'Password',
    'admin.loginBtn': 'Login',
    'admin.bookings': 'Bookings',
    'admin.schedule': 'Schedule',
    'admin.stats': 'Statistics',
    'admin.totalBookings': 'Total Bookings',
    'admin.todayBookings': "Today's Bookings",
    'admin.revenue': 'Est. Revenue',
    'admin.pending': 'Pending',
    'admin.confirmed': 'Confirmed',
    'admin.paid': 'Paid',
    'admin.completed': 'Completed',
    'admin.cancelled': 'Cancelled',
    'admin.allStatus': 'All Status',
    'admin.disableSlot': 'Disable Slot',
    'admin.enableSlot': 'Enable Slot',
    'admin.logout': 'Logout',
    'admin.noBookings': 'No bookings found',
    'admin.search': 'Search bookings...',
    'admin.filterStatus': 'Filter by status',
    'admin.markPaid': 'Mark as Paid',
    'admin.markComplete': 'Mark as Completed',
    'admin.markCancel': 'Cancel Booking',
    'admin.details': 'View Details',

    // Footer
    'footer.tagline': 'Where beauty meets precision',
    'footer.address': '123 Beauty Street, District 1, Ho Chi Minh City',
    'footer.phone': '+84 901 234 567',
    'footer.hours': 'Mon–Sat: 9:00 AM – 7:00 PM',
    'footer.rights': 'All rights reserved.',
    'footer.followUs': 'Follow Us',
  },
  vi: {
    // Nav
    'nav.home': 'Trang Chủ',
    'nav.services': 'Dịch Vụ',
    'nav.booking': 'Đặt Lịch',
    'nav.admin': 'Quản Trị',
    'nav.tagline': 'Nail Studio',

    // Hero
    'hero.title': 'Móng Đẹp Trong Mơ,',
    'hero.title2': 'Được Tạo Nên Bằng Tình Yêu',
    'hero.subtitle': 'Chọn phong cách, tùy chỉnh từng chi tiết, và đặt lịch hẹn dễ dàng.',
    'hero.cta': 'Đặt Lịch Ngay',
    'hero.explore': 'Khám Phá Dịch Vụ',

    // Services
    'services.title': 'Dịch Vụ Của Chúng Tôi',
    'services.subtitle': 'Chọn gói dịch vụ phù hợp với mục tiêu làm móng của bạn',
    'services.popular': 'Phổ Biến Nhất',
    'services.bookNow': 'Đặt Lịch',
    'services.includes': 'Bao Gồm:',
    'services.from': 'từ',
    'services.additional.title': 'Dịch Vụ Bổ Sung',
    'services.additional.subtitle': 'Thêm dịch vụ nâng cấp sau dịch vụ chính',
    'services.additional.design': 'Nâng Cấp Thiết Kế',
    'services.additional.care': 'Dịch Vụ Chăm Sóc',

    // Booking steps
    'step.service': 'Dịch Vụ',
    'step.color': 'Màu Sắc',
    'step.design': 'Thiết Kế',
    'step.customize': 'Tùy Chỉnh',
    'step.extras': 'Thêm',
    'step.appointment': 'Lịch Hẹn',
    'step.payment': 'Thanh Toán',
    'step.confirm': 'Xác Nhận',

    // Color selection
    'color.title': 'Chọn Màu Gel Của Bạn',
    'color.subtitle': 'Chọn tối đa {max} màu gel cho móng của bạn',
    'color.selected': 'Màu Đã Chọn',
    'color.compare': 'So Sánh 2 Thiết Kế',
    'color.compareHint': 'Chọn 2 màu để so sánh cạnh nhau trên bàn tay',
    'color.comparing': 'Đang so sánh: {a} và {b}',
    'color.stopCompare': 'Dừng So Sánh',
    'color.all': 'Tất Cả Màu',
    'color.handPreview': 'Xem Trên Tay',
    'color.swatchView': 'Bảng Màu',

    // Design selection
    'design.title': 'Chọn Thiết Kế Móng',
    'design.subtitle': 'Chọn tối đa {max} dịch vụ thiết kế',
    'design.selected': 'Thiết Kế Đã Chọn',
    'design.order': 'Thứ Tự Thiết Kế (kéo để sắp xếp trước khi xác nhận)',
    'design.confirm': 'Xác Nhận Thứ Tự Thiết Kế',
    'design.confirmed': 'Đã Xác Nhận Thiết Kế',
    'design.cannotChange':
      'Thứ tự thiết kế đã khóa. Bạn không thể thay đổi thứ tự sau khi xác nhận.',
    'design.compareMode': 'Chế Độ So Sánh',
    'design.compare.title': 'So Sánh Thiết Kế',
    'design.selectCompare': 'Chọn 2 thiết kế để so sánh',

    // Finger customization
    'finger.title': 'Tùy Chỉnh Từng Ngón',
    'finger.subtitle': 'Áp dụng thiết kế cho tất cả ngón hoặc tùy chỉnh từng ngón',
    'finger.applyAll': 'Áp Dụng Tất Cả Ngón',
    'finger.customize': 'Tùy Chỉnh Từng Ngón',
    'finger.leftHand': 'Tay Trái',
    'finger.rightHand': 'Tay Phải',
    'finger.thumb': 'Ngón Cái',
    'finger.index': 'Ngón Trỏ',
    'finger.middle': 'Ngón Giữa',
    'finger.ring': 'Ngón Áp Út',
    'finger.pinky': 'Ngón Út',
    'finger.selectFinger': 'Nhấn vào ngón tay để tùy chỉnh',
    'finger.color': 'Màu Sắc',
    'finger.design': 'Thiết Kế',

    // Additional services
    'extras.title': 'Dịch Vụ Bổ Sung',
    'extras.subtitle': 'Nâng cao trải nghiệm làm móng với các dịch vụ thêm',
    'extras.note': 'Dịch vụ bổ sung sẽ được xác nhận và tính giá sau khi hoàn thành',
    'extras.perFinger': 'Từng Ngón',
    'extras.allFingers': 'Tất Cả Ngón',
    'extras.selectFingers': 'Chọn Ngón',
    'extras.estimatedCost': 'Chi Phí Ước Tính',
    'extras.add': 'Thêm Dịch Vụ',
    'extras.remove': 'Xóa',
    'extras.selected': 'Dịch Vụ Đã Chọn',
    'extras.none': 'Chưa chọn dịch vụ thêm',
    'extras.priceRange': '{min} - {max}',
    'extras.skip': 'Bỏ qua, đến đặt lịch',

    // Appointment
    'apt.title': 'Đặt Lịch Hẹn',
    'apt.subtitle': 'Chọn ngày và giờ bạn muốn',
    'apt.selectDate': 'Chọn Ngày',
    'apt.selectTime': 'Chọn Giờ',
    'apt.unavailable': 'Không Khả Dụng',
    'apt.available': 'Khả Dụng',
    'apt.yourInfo': 'Thông Tin Của Bạn',
    'apt.name': 'Họ và Tên',
    'apt.phone': 'Số Điện Thoại',
    'apt.email': 'Email (không bắt buộc)',
    'apt.notes': 'Ghi Chú Đặc Biệt',
    'apt.notesPlaceholder': 'Yêu cầu đặc biệt hoặc ghi chú...',
    'apt.namePlaceholder': 'Nhập họ và tên của bạn',
    'apt.phonePlaceholder': 'Nhập số điện thoại của bạn',
    'apt.emailPlaceholder': 'Nhập địa chỉ email của bạn',
    'apt.today': 'Hôm Nay',
    'apt.prev': 'Tháng Trước',
    'apt.next': 'Tháng Sau',

    // Payment
    'pay.title': 'Phương Thức Thanh Toán',
    'pay.subtitle': 'Chọn phương thức thanh toán của bạn',
    'pay.now': 'Thanh Toán Ngay',
    'pay.store': 'Thanh Toán Tại Cửa Hàng',
    'pay.nowDesc': 'Thanh toán qua chuyển khoản ngân hàng và nhận ưu đãi giảm 5%',
    'pay.storeDesc': 'Thanh toán toàn bộ khi bạn đến salon',
    'pay.discount': 'Ưu Đãi Early Bird 5%',
    'pay.discountApplied': 'Đã áp dụng giảm giá 5%!',
    'pay.firstClients': 'Ưu đãi cho 100 khách đầu tiên đặt lịch và thanh toán trực tuyến',
    'pay.remaining': 'Còn {n} suất',
    'pay.noRefund':
      '⚠️ Lưu ý: Sau khi xác nhận thanh toán, đặt lịch không được hoàn tiền. Vui lòng đến đúng giờ.',
    'pay.noRefundVi':
      '⚠️ Lưu ý: Sau khi xác nhận thanh toán, đặt lịch không được hoàn tiền. Vui lòng đến đúng giờ.',
    'pay.summary': 'Tóm Tắt Đơn Hàng',
    'pay.basePrice': 'Dịch Vụ',
    'pay.additional': 'Dịch Vụ Bổ Sung (ước tính)',
    'pay.subtotal': 'Tạm Tính',
    'pay.discountAmt': 'Giảm Giá (5%)',
    'pay.total': 'Tổng Cộng',
    'pay.proceed': 'Tiến Hành Thanh Toán',
    'pay.confirm': 'Xác Nhận Đặt Lịch',

    // Bank transfer
    'bank.title': 'Chuyển Khoản Ngân Hàng',
    'bank.subtitle': 'Chọn ngân hàng và hoàn tất chuyển khoản',
    'bank.selectBank': 'Chọn Ngân Hàng',
    'bank.accountNumber': 'Số Tài Khoản',
    'bank.accountName': 'Tên Tài Khoản',
    'bank.amount': 'Số Tiền Chuyển',
    'bank.reference': 'Nội Dung Chuyển Khoản',
    'bank.copyAll': 'Sao Chép Tất Cả',
    'bank.copied': 'Đã Sao Chép!',
    'bank.openApp': 'Mở App Ngân Hàng',
    'bank.confirm': 'Tôi Đã Hoàn Tất Chuyển Khoản',
    'bank.note':
      'Vui lòng dùng đúng nội dung chuyển khoản để chúng tôi xác nhận thanh toán tự động.',
    'bank.qrNote': 'Hoặc quét mã QR bằng app ngân hàng của bạn',

    // Confirmation
    'confirm.title': 'Đặt Lịch Thành Công!',
    'confirm.subtitle': 'Lịch hẹn của bạn đã được đặt thành công',
    'confirm.bookingId': 'Mã Đặt Lịch',
    'confirm.service': 'Dịch Vụ',
    'confirm.date': 'Ngày & Giờ',
    'confirm.payment': 'Thanh Toán',
    'confirm.payNow': 'Chuyển Khoản (Đã Thanh Toán)',
    'confirm.payStore': 'Thanh Toán Tại Cửa Hàng',
    'confirm.total': 'Tổng Thanh Toán',
    'confirm.reminder': 'Vui lòng đến trước 5 phút so với giờ hẹn.',
    'confirm.address': 'Địa Chỉ Studio',
    'confirm.addCalendar': 'Thêm Vào Lịch',
    'confirm.newBooking': 'Đặt Lịch Khác',
    'confirm.goHome': 'Về Trang Chủ',

    // Common
    'btn.next': 'Tiếp Theo',
    'btn.back': 'Quay Lại',
    'btn.continue': 'Tiếp Tục',
    'btn.confirm': 'Xác Nhận',
    'btn.save': 'Lưu',
    'btn.cancel': 'Hủy',
    'btn.close': 'Đóng',
    'btn.select': 'Chọn',
    'btn.deselect': 'Bỏ Chọn',
    'btn.viewAll': 'Xem Tất Cả',

    // Admin
    'admin.title': 'Quản Trị',
    'admin.login': 'Đăng Nhập Quản Trị',
    'admin.password': 'Mật Khẩu',
    'admin.loginBtn': 'Đăng Nhập',
    'admin.bookings': 'Đặt Lịch',
    'admin.schedule': 'Lịch',
    'admin.stats': 'Thống Kê',
    'admin.totalBookings': 'Tổng Đặt Lịch',
    'admin.todayBookings': 'Đặt Lịch Hôm Nay',
    'admin.revenue': 'Doanh Thu Ước Tính',
    'admin.pending': 'Chờ Xử Lý',
    'admin.confirmed': 'Đã Xác Nhận',
    'admin.paid': 'Đã Thanh Toán',
    'admin.completed': 'Hoàn Thành',
    'admin.cancelled': 'Đã Hủy',
    'admin.allStatus': 'Tất Cả Trạng Thái',
    'admin.disableSlot': 'Vô Hiệu Hóa',
    'admin.enableSlot': 'Kích Hoạt',
    'admin.logout': 'Đăng Xuất',
    'admin.noBookings': 'Không có đặt lịch',
    'admin.search': 'Tìm kiếm đặt lịch...',
    'admin.filterStatus': 'Lọc theo trạng thái',
    'admin.markPaid': 'Đánh Dấu Đã Thanh Toán',
    'admin.markComplete': 'Đánh Dấu Hoàn Thành',
    'admin.markCancel': 'Hủy Đặt Lịch',
    'admin.details': 'Xem Chi Tiết',

    // Footer
    'footer.tagline': 'Nơi vẻ đẹp gặp sự tỉ mỉ',
    'footer.address': '123 Đường Làm Đẹp, Quận 1, TP. Hồ Chí Minh',
    'footer.phone': '+84 901 234 567',
    'footer.hours': 'Thứ 2 – Thứ 7: 9:00 – 19:00',
    'footer.rights': 'Bảo lưu mọi quyền.',
    'footer.followUs': 'Theo Dõi Chúng Tôi',
  },
} as const;

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>('vi');

  const t = useCallback(
    (key: TranslationKey, params?: Record<string, string | number>): string => {
      const dict = translations[lang] as Record<string, string>;
      let text = dict[key] ?? (translations.en as Record<string, string>)[key] ?? key;
      if (params) {
        Object.entries(params).forEach(([k, v]) => {
          text = text.replace(`{${k}}`, String(v));
        });
      }
      return text;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
