import { Booking } from '../contexts/BookingContext';

const ADMIN_WHATSAPP = '6282292925460'; // Admin WhatsApp number

// Helper to format phone number to international format (62...)
function formatPhoneNumber(phone: string): string {
  // Remove any non-digit characters
  let cleaned = phone.replace(/\D/g, '');

  // If starts with 0, replace with 62
  if (cleaned.startsWith('0')) {
    cleaned = '62' + cleaned.slice(1);
  }
  // If doesn't start with 62, add it (assuming local number without prefix)
  else if (!cleaned.startsWith('62')) {
    cleaned = '62' + cleaned;
  }

  return cleaned;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

/**
 * Send notification to ADMIN when new booking is received
 */
export function sendAdminNotification(booking: Booking): void {
  const packagesList = booking.packages.
  map(
    (pkg) =>
    `• ${pkg.name} (${pkg.quantity}x) - ${formatCurrency(pkg.price * pkg.quantity)}`
  ).
  join('\n');

  const message = `🔔 *BOOKING BARU - RAQA RIVER CAMP*

*Kode Booking:* ${booking.id}

*Data Tamu:*
Nama: ${booking.fullName}
No. Telepon: ${booking.phoneNumber}
${booking.socialMedia ? `Social Media: ${booking.socialMedia}\n` : ''}Alamat: ${booking.address}

*Detail Reservasi:*
Check-in: ${formatDate(booking.checkInDate)}

*Paket yang Dipilih:*
${packagesList}

*Total: ${formatCurrency(booking.total)}*

Silakan konfirmasi booking ini melalui dashboard admin.`;

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodedMessage}`;

  // Open WhatsApp in new window
  window.open(whatsappUrl, '_blank');
}

/**
 * Format booking message for CLIENT confirmation
 */
export function formatBookingMessage(booking: Booking): string {
  const packagesList = booking.packages.
  map(
    (pkg) =>
    `• ${pkg.name} (${pkg.quantity}x) - ${formatCurrency(pkg.price * pkg.quantity)}`
  ).
  join('\n');

  // Default values if not present
  const paymentStatus = booking.paymentStatus || 'Belum Dikonfirmasi';
  const tentArea = booking.tentArea || 'Belum Ditentukan';

  // Payment breakdown
  let paymentInfo = `*Total Pembayaran:* ${formatCurrency(booking.total)}`;

  if (booking.amountPaid && booking.amountPaid > 0) {
    const remaining = Math.max(0, booking.total - booking.amountPaid);
    paymentInfo = `*Total Pembayaran:* ${formatCurrency(booking.total)}
*Sudah Dibayar:* ${formatCurrency(booking.amountPaid)}
*Sisa Pembayaran:* ${formatCurrency(remaining)}`;
  }

  const message = `*KONFIRMASI BOOKING RAQA RIVER CAMP*

*Kode Booking:* ${booking.id}
*Status Pembayaran:* ${paymentStatus}

*Data Tamu:*
Nama: ${booking.fullName}
No. Telepon: ${booking.phoneNumber}
${booking.socialMedia ? `Social Media: ${booking.socialMedia}\n` : ''}Alamat: ${booking.address}

*Detail Reservasi:*
Check-in: ${formatDate(booking.checkInDate)}
*Area Tenda:* ${tentArea}

*Paket yang Dipilih:*
${packagesList}

${paymentInfo}

Terima kasih atas kepercayaan Anda! Kami menantikan kedatangan Anda di Raqa River Camp. 🏕️`;

  return message;
}

/**
 * Send confirmation to CLIENT's phone number (called by admin)
 */
export function sendWhatsAppConfirmation(booking: Booking): void {
  const message = formatBookingMessage(booking);
  const encodedMessage = encodeURIComponent(message);
  const clientPhone = formatPhoneNumber(booking.phoneNumber);
  const whatsappUrl = `https://wa.me/${clientPhone}?text=${encodedMessage}`;

  // Open WhatsApp in new window
  window.open(whatsappUrl, '_blank');
}