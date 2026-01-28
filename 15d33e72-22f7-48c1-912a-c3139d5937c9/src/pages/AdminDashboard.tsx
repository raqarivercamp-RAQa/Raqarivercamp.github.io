import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useBookings, Booking } from '../contexts/BookingContext';
import { sendWhatsAppConfirmation } from '../utils/whatsapp';
import {
  TentIcon,
  LogOutIcon,
  SearchIcon,
  CalendarIcon,
  UserIcon,
  PhoneIcon,
  PackageIcon,
  TrashIcon,
  XIcon,
  EyeIcon,
  InboxIcon,
  MessageSquareIcon,
  SaveIcon,
  CheckCircleIcon } from
'lucide-react';
const formatPrice = (price: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};
const formatDateTime = (dateString: string) => {
  return new Date(dateString).toLocaleString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};
export function AdminDashboard() {
  const { logout } = useAuth();
  const { bookings, deleteBooking, updateBooking } = useBookings();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  // Form state for confirmation details
  const [paymentStatus, setPaymentStatus] = useState('Belum Lunas');
  const [tentArea, setTentArea] = useState('');
  const [amountPaid, setAmountPaid] = useState(''); // String for input, convert to number on save
  const [isEditing, setIsEditing] = useState(false);
  // Reset form when selected booking changes
  useEffect(() => {
    if (selectedBooking) {
      setPaymentStatus(selectedBooking.paymentStatus || 'Belum Lunas');
      setTentArea(selectedBooking.tentArea || '');
      setAmountPaid(
        selectedBooking.amountPaid ? String(selectedBooking.amountPaid) : ''
      );
      setIsEditing(false);
    }
  }, [selectedBooking]);
  const handleLogout = () => {
    logout();
    navigate('/admin', {
      replace: true
    });
  };
  const filteredBookings = bookings.filter((booking) => {
    const query = searchQuery.toLowerCase();
    return (
      booking.fullName.toLowerCase().includes(query) ||
      booking.phoneNumber.includes(query) ||
      booking.id.toLowerCase().includes(query));

  });
  const handleDelete = (id: string) => {
    deleteBooking(id);
    setDeleteConfirm(null);
  };
  const handleSendConfirmation = () => {
    if (!selectedBooking) return;
    const paidAmount = amountPaid ? parseFloat(amountPaid) : 0;
    // Update booking with latest details
    const updatedBooking = {
      ...selectedBooking,
      paymentStatus,
      tentArea,
      amountPaid: paidAmount
    };
    // Save to context
    updateBooking(selectedBooking.id, {
      paymentStatus,
      tentArea,
      amountPaid: paidAmount
    });
    // Update local state to reflect changes immediately
    setSelectedBooking(updatedBooking);
    // Send WhatsApp
    sendWhatsAppConfirmation(updatedBooking);
    setIsEditing(false);
  };
  const handleSaveDetails = () => {
    if (!selectedBooking) return;
    const paidAmount = amountPaid ? parseFloat(amountPaid) : 0;
    updateBooking(selectedBooking.id, {
      paymentStatus,
      tentArea,
      amountPaid: paidAmount
    });
    setSelectedBooking({
      ...selectedBooking,
      paymentStatus,
      tentArea,
      amountPaid: paidAmount
    });
    setIsEditing(false);
  };
  return (
    <div className="min-h-screen w-full bg-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-800/80 backdrop-blur-xl border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                <TentIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">
                  RAQA RIVER CAMP
                </h1>
                <p className="text-xs text-slate-400">Admin Dashboard</p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">

              <LogOutIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-5">
            <p className="text-slate-400 text-sm mb-1">Total Booking</p>
            <p className="text-3xl font-bold text-white">{bookings.length}</p>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-5">
            <p className="text-slate-400 text-sm mb-1">Booking Hari Ini</p>
            <p className="text-3xl font-bold text-emerald-400">
              {
              bookings.filter(
                (b) =>
                new Date(b.submittedAt).toDateString() ===
                new Date().toDateString()
              ).length
              }
            </p>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-5">
            <p className="text-slate-400 text-sm mb-1">Total Pendapatan</p>
            <p className="text-3xl font-bold text-amber-400">
              {formatPrice(bookings.reduce((sum, b) => sum + b.total, 0))}
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama, telepon, atau ID booking..."
              className="w-full pl-11 pr-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all" />

          </div>
        </div>

        {/* Bookings Table/Cards */}
        {filteredBookings.length === 0 ?
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-12 text-center">
            <InboxIcon className="w-16 h-16 text-slate-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              {searchQuery ? 'Tidak ada hasil' : 'Belum ada booking'}
            </h3>
            <p className="text-slate-400">
              {searchQuery ?
            'Coba kata kunci pencarian yang berbeda' :
            'Booking dari client akan muncul di sini'}
            </p>
          </div> :

        <>
            {/* Desktop Table */}
            <div className="hidden lg:block bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700/50">
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      ID Booking
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Check-in
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Nama
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Total
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50">
                  {filteredBookings.map((booking) =>
                <tr
                  key={booking.id}
                  className="hover:bg-slate-700/20 transition-colors">

                      <td className="px-6 py-4">
                        <span className="text-sm font-mono text-emerald-400">
                          {booking.id}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-white">
                          {formatDate(booking.checkInDate)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-sm text-white font-medium">
                            {booking.fullName}
                          </span>
                          <span className="text-xs text-slate-400">
                            {booking.phoneNumber}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${booking.paymentStatus === 'Lunas' ? 'bg-emerald-500/10 text-emerald-400' : booking.paymentStatus === 'DP' ? 'bg-blue-500/10 text-blue-400' : 'bg-slate-700 text-slate-300'}`}>

                          {booking.paymentStatus || 'Belum Dikonfirmasi'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-semibold text-amber-400">
                          {formatPrice(booking.total)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                        onClick={() => setSelectedBooking(booking)}
                        className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
                        aria-label="Lihat detail">

                            <EyeIcon className="w-4 h-4" />
                          </button>
                          <button
                        onClick={() => setDeleteConfirm(booking.id)}
                        className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                        aria-label="Hapus booking">

                            <TrashIcon className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                )}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="lg:hidden space-y-4">
              {filteredBookings.map((booking) =>
            <div
              key={booking.id}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-4">

                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <span className="text-xs font-mono text-emerald-400">
                        {booking.id}
                      </span>
                      <h3 className="text-white font-semibold mt-1">
                        {booking.fullName}
                      </h3>
                    </div>
                    <span className="text-amber-400 font-semibold">
                      {formatPrice(booking.total)}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-slate-400">
                      <CalendarIcon className="w-4 h-4" />
                      <span>Check-in: {formatDate(booking.checkInDate)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <PhoneIcon className="w-4 h-4" />
                      <span>{booking.phoneNumber}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${booking.paymentStatus === 'Lunas' ? 'bg-emerald-500/10 text-emerald-400' : booking.paymentStatus === 'DP' ? 'bg-blue-500/10 text-blue-400' : 'bg-slate-700 text-slate-300'}`}>

                        {booking.paymentStatus || 'Belum Dikonfirmasi'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 mt-4 pt-4 border-t border-slate-700/50">
                    <button
                  onClick={() => setSelectedBooking(booking)}
                  className="flex items-center gap-1 px-3 py-1.5 text-sm text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">

                      <EyeIcon className="w-4 h-4" />
                      Detail
                    </button>
                    <button
                  onClick={() => setDeleteConfirm(booking.id)}
                  className="flex items-center gap-1 px-3 py-1.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors">

                      <TrashIcon className="w-4 h-4" />
                      Hapus
                    </button>
                  </div>
                </div>
            )}
            </div>
          </>
        }
      </main>

      {/* Detail Modal */}
      {selectedBooking &&
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-slate-800 px-6 py-4 border-b border-slate-700 flex items-center justify-between z-10">
              <h3 className="text-lg font-semibold text-white">
                Detail Booking
              </h3>
              <button
              onClick={() => setSelectedBooking(null)}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">

                <XIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column: Booking Info */}
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-slate-400 mb-4 uppercase tracking-wider">
                    Informasi Tamu
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <span className="text-xs text-slate-500">ID Booking</span>
                      <p className="text-emerald-400 font-mono font-medium">
                        {selectedBooking.id}
                      </p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500">Nama</span>
                      <p className="text-white">{selectedBooking.fullName}</p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500">Telepon</span>
                      <p className="text-white">
                        {selectedBooking.phoneNumber}
                      </p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500">Alamat</span>
                      <p className="text-white">{selectedBooking.address}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-slate-400 mb-4 uppercase tracking-wider">
                    Detail Paket
                  </h4>
                  <div className="space-y-3">
                    {selectedBooking.packages.map((pkg, idx) =>
                  <div
                    key={idx}
                    className="flex items-center justify-between bg-slate-700/30 rounded-lg p-3 border border-slate-700/50">

                        <div>
                          <p className="text-white text-sm font-medium">
                            {pkg.name}
                          </p>
                          <p className="text-xs text-slate-400">
                            {pkg.quantity}x @ {formatPrice(pkg.price)}
                          </p>
                        </div>
                        <span className="text-amber-400 text-sm font-semibold">
                          {formatPrice(pkg.price * pkg.quantity)}
                        </span>
                      </div>
                  )}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-700/50">
                      <span className="text-white font-medium">
                        Total Booking
                      </span>
                      <span className="text-xl text-amber-400 font-bold">
                        {formatPrice(selectedBooking.total)}
                      </span>
                    </div>
                    {selectedBooking.amountPaid !== undefined &&
                  selectedBooking.amountPaid > 0 &&
                  <>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-emerald-400">
                              Sudah Dibayar
                            </span>
                            <span className="text-emerald-400 font-semibold">
                              {formatPrice(selectedBooking.amountPaid)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-sm pt-2 border-t border-slate-700/50">
                            <span className="text-slate-300">
                              Sisa Pembayaran
                            </span>
                            <span
                        className={`font-semibold ${selectedBooking.total - selectedBooking.amountPaid <= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>

                              {formatPrice(
                          Math.max(
                            0,
                            selectedBooking.total -
                            selectedBooking.amountPaid
                          )
                        )}
                            </span>
                          </div>
                        </>
                  }
                  </div>
                </div>
              </div>

              {/* Right Column: Admin Actions */}
              <div className="bg-slate-700/20 rounded-xl p-5 border border-slate-700/50 h-fit">
                <h4 className="text-sm font-medium text-emerald-400 mb-4 flex items-center gap-2">
                  <MessageSquareIcon className="w-4 h-4" />
                  Konfirmasi & WhatsApp
                </h4>

                <div className="space-y-4">
                  {/* Payment Status */}
                  <div>
                    <label className="block text-xs text-slate-400 mb-1.5">
                      Status Pembayaran
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Belum Lunas', 'DP', 'Lunas'].map((status) =>
                    <button
                      key={status}
                      onClick={() => {
                        setPaymentStatus(status);
                        setIsEditing(true);
                      }}
                      className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${paymentStatus === status ? status === 'Lunas' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : status === 'DP' ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20' : 'bg-slate-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>

                          {status}
                        </button>
                    )}
                    </div>
                  </div>

                  {/* Amount Paid */}
                  <div>
                    <label className="block text-xs text-slate-400 mb-1.5">
                      Jumlah Pembayaran Diterima
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm">
                        Rp
                      </span>
                      <input
                      type="number"
                      value={amountPaid}
                      onChange={(e) => {
                        setAmountPaid(e.target.value);
                        setIsEditing(true);
                      }}
                      placeholder="0"
                      className="w-full pl-10 pr-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all" />

                    </div>
                    {amountPaid && parseFloat(amountPaid) > 0 &&
                  <p className="text-xs text-slate-500 mt-1">
                        Sisa:{' '}
                        {formatPrice(
                      Math.max(
                        0,
                        selectedBooking.total - parseFloat(amountPaid)
                      )
                    )}
                      </p>
                  }
                  </div>

                  {/* Tent Area */}
                  <div>
                    <label className="block text-xs text-slate-400 mb-1.5">
                      Catatan Area Tenda
                    </label>
                    <textarea
                    value={tentArea}
                    onChange={(e) => {
                      setTentArea(e.target.value);
                      setIsEditing(true);
                    }}
                    placeholder="Contoh: Area A, Dekat Sungai, No. 12"
                    className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all resize-none h-24" />

                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 space-y-2">
                    <button
                    onClick={handleSendConfirmation}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl font-medium transition-all shadow-lg shadow-green-500/20 group">

                      <MessageSquareIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      Simpan & Kirim WhatsApp
                    </button>

                    {isEditing &&
                  <button
                    onClick={handleSaveDetails}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-xl text-sm font-medium transition-colors">

                        <SaveIcon className="w-4 h-4" />
                        Simpan Perubahan Saja
                      </button>
                  }
                  </div>

                  <p className="text-[10px] text-slate-500 text-center leading-relaxed">
                    Klik tombol hijau untuk menyimpan data dan membuka WhatsApp
                    dengan pesan konfirmasi otomatis ke nomor client.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      }

      {/* Delete Confirmation Modal */}
      {deleteConfirm &&
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-slate-800 rounded-2xl border border-slate-700 w-full max-w-sm p-6">
            <h3 className="text-lg font-semibold text-white mb-2">
              Hapus Booking?
            </h3>
            <p className="text-slate-400 mb-6">
              Apakah Anda yakin ingin menghapus booking ini? Tindakan ini tidak
              dapat dibatalkan.
            </p>
            <div className="flex items-center gap-3">
              <button
              onClick={() => setDeleteConfirm(null)}
              className="flex-1 px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors">

                Batal
              </button>
              <button
              onClick={() => handleDelete(deleteConfirm)}
              className="flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors">

                Hapus
              </button>
            </div>
          </div>
        </div>
      }
    </div>);

}