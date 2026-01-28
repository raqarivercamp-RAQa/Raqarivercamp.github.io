import React, { useState } from 'react';
import {
  CalendarIcon,
  UserIcon,
  PhoneIcon,
  AtSignIcon,
  MapPinIcon,
  SendIcon,
  Loader2Icon } from
'lucide-react';
import { PackageSelector, Package } from './PackageSelector';
import { useBookings } from '../contexts/BookingContext';
import { sendAdminNotification } from '../utils/whatsapp';
type FormData = {
  checkInDate: string;
  fullName: string;
  phoneNumber: string;
  socialMedia: string;
  address: string;
};
type FormErrors = {
  checkInDate?: string;
  fullName?: string;
  phoneNumber?: string;
  address?: string;
  packages?: string;
};
const initialPackages: Package[] = [
{
  id: 'vip',
  name: 'Paket VIP',
  price: 370000,
  selected: false,
  quantity: 1,
  icon: 'vip'
},
{
  id: 'regular',
  name: 'Paket Reguler',
  price: 270000,
  selected: false,
  quantity: 1,
  icon: 'regular'
},
{
  id: 'java1',
  name: 'Paket Java 1',
  price: 150000,
  selected: false,
  quantity: 1,
  icon: 'java1'
},
{
  id: 'java2',
  name: 'Paket Java 2',
  price: 100000,
  selected: false,
  quantity: 1,
  icon: 'java2'
}];

export function BookingForm() {
  const { addBooking } = useBookings();
  const [formData, setFormData] = useState<FormData>({
    checkInDate: '',
    fullName: '',
    phoneNumber: '',
    socialMedia: '',
    address: ''
  });
  const [packages, setPackages] = useState<Package[]>(initialPackages);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'>(
    'idle');
  const handleInputChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
  {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined
      }));
    }
  };
  const handlePackageChange = (updatedPackages: Package[]) => {
    setPackages(updatedPackages);
    if (errors.packages) {
      setErrors((prev) => ({
        ...prev,
        packages: undefined
      }));
    }
  };
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.checkInDate) {
      newErrors.checkInDate = 'Tanggal check-in wajib diisi';
    } else {
      const selectedDate = new Date(formData.checkInDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.checkInDate = 'Tanggal check-in tidak boleh di masa lalu';
      }
    }
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Nama lengkap wajib diisi';
    }
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Nomor telepon wajib diisi';
    } else if (!/^[0-9+\-\s()]+$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Format nomor telepon tidak valid';
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Alamat wajib diisi';
    }
    const hasSelectedPackage = packages.some((pkg) => pkg.selected);
    if (!hasSelectedPackage) {
      newErrors.packages = 'Pilih minimal satu paket';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    setSubmitStatus('idle');
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const selectedPackages = packages.filter((pkg) => pkg.selected);
    const total = selectedPackages.reduce(
      (sum, pkg) => sum + pkg.price * pkg.quantity,
      0
    );
    // Save to context and get the new booking with ID
    const newBooking = addBooking({
      checkInDate: formData.checkInDate,
      fullName: formData.fullName,
      phoneNumber: formData.phoneNumber,
      socialMedia: formData.socialMedia,
      address: formData.address,
      packages: selectedPackages.map((pkg) => ({
        name: pkg.name,
        price: pkg.price,
        quantity: pkg.quantity
      })),
      total
    });
    // Send notification to admin WhatsApp
    sendAdminNotification(newBooking);
    setIsSubmitting(false);
    setSubmitStatus('success');
    // Reset form after success
    setTimeout(() => {
      setFormData({
        checkInDate: '',
        fullName: '',
        phoneNumber: '',
        socialMedia: '',
        address: ''
      });
      setPackages(initialPackages);
      setSubmitStatus('idle');
    }, 3000);
  };
  const today = new Date().toISOString().split('T')[0];
  if (submitStatus === 'success') {
    return (
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-8 text-center">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-emerald-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor">

            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7" />

          </svg>
        </div>
        <h3 className="text-2xl font-bold text-emerald-900 mb-2">
          Booking Berhasil!
        </h3>
        <p className="text-emerald-700">
          Terima kasih telah melakukan reservasi di RAQA RIVER CAMP. Tim kami
          akan segera menghubungi Anda untuk konfirmasi.
        </p>
      </div>);

  }
  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 sm:p-8 space-y-6">

      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-emerald-900">Form Reservasi</h2>
        <p className="text-emerald-700 mt-1">
          Isi data diri Anda untuk melakukan booking
        </p>
      </div>

      {/* Check-in Date */}
      <div>
        <label
          htmlFor="checkInDate"
          className="block text-sm font-semibold text-emerald-900 mb-2">

          <CalendarIcon className="w-4 h-4 inline mr-2" />
          Tanggal Check-in <span className="text-red-500">*</span>
        </label>
        <input
          type="date"
          id="checkInDate"
          name="checkInDate"
          value={formData.checkInDate}
          onChange={handleInputChange}
          min={today}
          className={`w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/20 ${errors.checkInDate ? 'border-red-300 bg-red-50' : 'border-stone-200 bg-white focus:border-emerald-500'}`} />

        {errors.checkInDate &&
        <p className="mt-1 text-sm text-red-600">{errors.checkInDate}</p>
        }
      </div>

      {/* Full Name */}
      <div>
        <label
          htmlFor="fullName"
          className="block text-sm font-semibold text-emerald-900 mb-2">

          <UserIcon className="w-4 h-4 inline mr-2" />
          Nama Lengkap <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          value={formData.fullName}
          onChange={handleInputChange}
          placeholder="Masukkan nama lengkap Anda"
          className={`w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/20 ${errors.fullName ? 'border-red-300 bg-red-50' : 'border-stone-200 bg-white focus:border-emerald-500'}`} />

        {errors.fullName &&
        <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
        }
      </div>

      {/* Phone Number */}
      <div>
        <label
          htmlFor="phoneNumber"
          className="block text-sm font-semibold text-emerald-900 mb-2">

          <PhoneIcon className="w-4 h-4 inline mr-2" />
          Nomor Whatsapp <span className="text-red-500">*</span>
        </label>
        <input
          type="tel"
          id="phoneNumber"
          name="phoneNumber"
          value={formData.phoneNumber}
          onChange={handleInputChange}
          placeholder="Contoh: 08123456789"
          className={`w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/20 ${errors.phoneNumber ? 'border-red-300 bg-red-50' : 'border-stone-200 bg-white focus:border-emerald-500'}`} />

        {errors.phoneNumber &&
        <p className="mt-1 text-sm text-red-600">{errors.phoneNumber}</p>
        }
      </div>

      {/* Social Media */}
      <div>
        <label
          htmlFor="socialMedia"
          className="block text-sm font-semibold text-emerald-900 mb-2">

          <AtSignIcon className="w-4 h-4 inline mr-2" />
          Social Media{' '}
          <span className="text-stone-400 font-normal">(opsional)</span>
        </label>
        <input
          type="text"
          id="socialMedia"
          name="socialMedia"
          value={formData.socialMedia}
          onChange={handleInputChange}
          placeholder="Contoh: @username_instagram"
          className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 bg-white transition-colors focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20" />

      </div>

      {/* Address */}
      <div>
        <label
          htmlFor="address"
          className="block text-sm font-semibold text-emerald-900 mb-2">

          <MapPinIcon className="w-4 h-4 inline mr-2" />
          Alamat Lengkap <span className="text-red-500">*</span>
        </label>
        <textarea
          id="address"
          name="address"
          value={formData.address}
          onChange={handleInputChange}
          rows={3}
          placeholder="Masukkan alamat lengkap Anda"
          className={`w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500/20 resize-none ${errors.address ? 'border-red-300 bg-red-50' : 'border-stone-200 bg-white focus:border-emerald-500'}`} />

        {errors.address &&
        <p className="mt-1 text-sm text-red-600">{errors.address}</p>
        }
      </div>

      {/* Package Selection */}
      <div className="pt-4 border-t border-stone-200">
        <PackageSelector
          packages={packages}
          onPackageChange={handlePackageChange} />

        {errors.packages &&
        <p className="mt-2 text-sm text-red-600">{errors.packages}</p>
        }
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 px-6 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-semibold rounded-xl shadow-lg shadow-emerald-200 hover:from-emerald-700 hover:to-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2">

        {isSubmitting ?
        <>
            <Loader2Icon className="w-5 h-5 animate-spin" />
            Memproses...
          </> :

        <>
            <SendIcon className="w-5 h-5" />
            Kirim Reservasi
          </>
        }
      </button>
    </form>);

}