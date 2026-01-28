import React, { Component } from 'react';
import {
  MinusIcon,
  PlusIcon,
  TentIcon,
  StarIcon,
  TreesIcon,
  MountainIcon } from
'lucide-react';
export type Package = {
  id: string;
  name: string;
  price: number;
  selected: boolean;
  quantity: number;
  icon: 'vip' | 'regular' | 'java1' | 'java2';
};
type PackageSelectorProps = {
  packages: Package[];
  onPackageChange: (packages: Package[]) => void;
};
const iconMap = {
  vip: StarIcon,
  regular: TentIcon,
  java1: TreesIcon,
  java2: MountainIcon
};
const formatPrice = (price: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};
export function PackageSelector({
  packages,
  onPackageChange
}: PackageSelectorProps) {
  const handleToggle = (id: string) => {
    const updated = packages.map((pkg) =>
    pkg.id === id ?
    {
      ...pkg,
      selected: !pkg.selected,
      quantity: pkg.selected ? 0 : 1
    } :
    pkg
    );
    onPackageChange(updated);
  };
  const handleQuantityChange = (id: string, delta: number) => {
    const updated = packages.map((pkg) => {
      if (pkg.id === id) {
        const newQuantity = Math.max(1, pkg.quantity + delta);
        return {
          ...pkg,
          quantity: newQuantity
        };
      }
      return pkg;
    });
    onPackageChange(updated);
  };
  const totalPrice = packages.
  filter((pkg) => pkg.selected).
  reduce((sum, pkg) => sum + pkg.price * pkg.quantity, 0);
  return (
    <div className="space-y-4">
      <label className="block text-sm font-semibold text-emerald-900">
        Pilih Paket <span className="text-red-500">*</span>
      </label>
      <p className="text-sm text-emerald-700">
        Anda dapat memilih lebih dari satu paket
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {packages.map((pkg) => {
          const IconComponent = iconMap[pkg.icon];
          return (
            <div
              key={pkg.id}
              className={`relative rounded-xl border-2 transition-all duration-200 ${pkg.selected ? 'border-emerald-500 bg-emerald-50/80 shadow-lg shadow-emerald-100' : 'border-stone-200 bg-white hover:border-emerald-300'}`}>

              <button
                type="button"
                onClick={() => handleToggle(pkg.id)}
                className="w-full p-4 text-left">

                <div className="flex items-start gap-3">
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${pkg.selected ? 'bg-emerald-600 border-emerald-600' : 'border-stone-300 bg-white'}`}>

                    {pkg.selected &&
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20">

                        <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd" />

                      </svg>
                    }
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <IconComponent className="w-5 h-5 text-emerald-600" />
                      <span className="font-semibold text-emerald-900">
                        {pkg.name}
                      </span>
                    </div>
                    <p className="text-lg font-bold text-amber-700">
                      {formatPrice(pkg.price)}
                      <span className="text-sm font-normal text-stone-500">
                        /malam
                      </span>
                    </p>
                  </div>
                </div>
              </button>

              {pkg.selected &&
              <div className="px-4 pb-4 pt-2 border-t border-emerald-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-emerald-800">Jumlah:</span>
                    <div className="flex items-center gap-2">
                      <button
                      type="button"
                      onClick={() => handleQuantityChange(pkg.id, -1)}
                      disabled={pkg.quantity <= 1}
                      className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center hover:bg-emerald-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      aria-label="Kurangi jumlah">

                        <MinusIcon className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-semibold text-emerald-900">
                        {pkg.quantity}
                      </span>
                      <button
                      type="button"
                      onClick={() => handleQuantityChange(pkg.id, 1)}
                      className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center hover:bg-emerald-200 transition-colors"
                      aria-label="Tambah jumlah">

                        <PlusIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-right text-sm text-emerald-700 mt-2">
                    Subtotal:{' '}
                    <span className="font-semibold">
                      {formatPrice(pkg.price * pkg.quantity)}
                    </span>
                  </p>
                </div>
              }
            </div>);

        })}
      </div>

      {totalPrice > 0 &&
      <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 text-white">
          <div className="flex items-center justify-between">
            <span className="text-emerald-100">Total Estimasi:</span>
            <span className="text-2xl font-bold">
              {formatPrice(totalPrice)}
            </span>
          </div>
          <p className="text-emerald-200 text-sm mt-1">
            *Harga per malam untuk semua paket yang dipilih
          </p>
        </div>
      }
    </div>);

}