"use client";

import { X, ChevronRight } from "lucide-react";

interface WalletOption {
  name: string;
  icon: string;
  installed?: boolean;
  onClick: () => void;
}

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  wallets: WalletOption[];
}

export default function WalletModal({ isOpen, onClose, wallets }: WalletModalProps) {
  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" onClick={handleBackdropClick}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      
      <div className="relative bg-[#1E1E1E] rounded-2xl w-full max-w-md mx-4 shadow-2xl border border-gray-700">
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <button className="text-gray-400 hover:text-white">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="2" fill="none"/>
                <text x="10" y="14" fontSize="12" textAnchor="middle" fill="currentColor">?</text>
              </svg>
            </button>
            <h2 className="text-xl font-semibold text-white">Connect Wallet</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-4">
          {wallets.map((wallet, index) => (
            <button
              key={index}
              onClick={wallet.onClick}
              className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-gray-800/50 transition-colors group mb-2"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-2xl">
                  {wallet.icon}
                </div>
                <span className="text-white font-medium">{wallet.name}</span>
              </div>
              <div className="flex items-center gap-2">
                {wallet.installed && (
                  <span className="text-xs px-2 py-1 rounded bg-green-500/20 text-green-400 font-medium">
                    INSTALLED
                  </span>
                )}
                <ChevronRight className="text-gray-400 group-hover:text-white transition-colors" size={20} />
              </div>
            </button>
          ))}

          <button className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-gray-800/50 transition-colors mt-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <circle cx="10" cy="10" r="2" fill="white"/>
                  <circle cx="10" cy="4" r="2" fill="white"/>
                  <circle cx="10" cy="16" r="2" fill="white"/>
                </svg>
              </div>
              <span className="text-white font-medium">Search Wallet</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">120+</span>
              <ChevronRight className="text-gray-400" size={20} />
            </div>
          </button>
        </div>

        <div className="p-6 border-t border-gray-700 text-center text-sm text-gray-400">
          By connecting a wallet, you agree to the Terms of Service
        </div>
      </div>
    </div>
  );
}
