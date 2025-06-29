"use client"

––– WalletCreationModal.tsx –––
\`\`\`ts

interface WalletCreationModalProps {
  isOpen: boolean
  onClose: () => void
}

const WalletCreationModal: React.FC<WalletCreationModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div className="mt-3 text-center">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Create New Wallet</h3>
          <div className="mt-2 px-7 py-3">
            <p className="text-sm text-gray-500">This will create a new wallet. Please keep your seed phrase safe.</p>
          </div>
          <div className="items-center px-4 py-3">
            <button
              className="px-4 py-2 bg-green-500 text-white text-base font-medium rounded-md w-full shadow-sm hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-300"
              onClick={onClose}
            >
              Create
            </button>
            <button
              className="px-4 py-2 bg-gray-200 text-gray-800 text-base font-medium rounded-md w-full shadow-sm hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300 mt-2"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export { WalletCreationModal }
\`\`\`

––– SendTransactionModal.tsx –––
\`\`\`ts
import { memo } from "react"

interface SendTransactionModalProps {
  isOpen: boolean
  onClose: () => void
}

const SendTransactionModal: React.FC<SendTransactionModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div className="mt-3 text-center">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Send Transaction</h3>
          <div className="mt-2 px-7 py-3">
            <p className="text-sm text-gray-500">Enter the recipient address and amount to send.</p>
          </div>
          <div className="items-center px-4 py-3">
            <button
              className="px-4 py-2 bg-blue-500 text-white text-base font-medium rounded-md w-full shadow-sm hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
              onClick={onClose}
            >
              Send
            </button>
            <button
              className="px-4 py-2 bg-gray-200 text-gray-800 text-base font-medium rounded-md w-full shadow-sm hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300 mt-2"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export { SendTransactionModal }
export default memo(SendTransactionModal)
\`\`\`

––– TransactionHistoryModal.tsx –––
\`\`\`ts
import type React from "react"

interface TransactionHistoryModalProps {
  isOpen: boolean
  onClose: () => void
}

const TransactionHistoryModal: React.FC<TransactionHistoryModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div className="mt-3 text-center">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Transaction History</h3>
          <div className="mt-2 px-7 py-3">
            <p className="text-sm text-gray-500">View your transaction history here.</p>
          </div>
          <div className="items-center px-4 py-3">
            <button
              className="px-4 py-2 bg-gray-200 text-gray-800 text-base font-medium rounded-md w-full shadow-sm hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300 mt-2"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export { TransactionHistoryModal }
export default TransactionHistoryModal
\`\`\`
