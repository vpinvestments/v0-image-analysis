"use client"

interface TransactionHistoryModalProps {
  isOpen: boolean
  onClose: () => void
  transactions: any[] // Replace 'any' with a more specific type if possible
}

const TransactionHistoryModal: React.FC<TransactionHistoryModalProps> = ({ isOpen, onClose, transactions }) => {
  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 overflow-auto bg-gray-500 bg-opacity-75">
      <div className="relative w-auto mx-auto max-w-3xl mt-20">
        <div className="bg-white rounded shadow-lg">
          <div className="flex items-start justify-between p-5 border-b border-solid border-gray-300 rounded-t">
            <h3 className="text-xl font-semibold">Transaction History</h3>
            <button
              className="p-1 ml-auto bg-transparent border-0 text-black opacity-5 float-right text-3xl leading-none font-semibold outline-none focus:outline-none"
              onClick={onClose}
            >
              <span className="bg-transparent text-black opacity-5 h-6 w-6 text-2xl block outline-none focus:outline-none">
                ×
              </span>
            </button>
          </div>
          <div className="relative p-6 flex-auto">
            {transactions.length > 0 ? (
              <ul>
                {transactions.map((transaction, index) => (
                  <li key={index} className="py-2 border-b">
                    {/* Display transaction details here */}
                    <p>Transaction ID: {transaction.id}</p>
                    <p>Amount: {transaction.amount}</p>
                    <p>Type: {transaction.type}</p>
                    {/* Add more details as needed */}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No transactions found.</p>
            )}
          </div>
          <div className="flex items-center justify-end p-6 border-t border-solid border-gray-300 rounded-b">
            <button
              className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
              type="button"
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

// components/wallet/WalletCreationModal.tsx
import { useState } from "react"

interface WalletCreationModalProps {
  isOpen: boolean
  onClose: () => void
  onCreate: (walletName: string) => void
}

const WalletCreationModal: React.FC<WalletCreationModalProps> = ({ isOpen, onClose, onCreate }) => {
  const [walletName, setWalletName] = useState("")

  if (!isOpen) {
    return null
  }

  const handleCreate = () => {
    onCreate(walletName)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 overflow-auto bg-gray-500 bg-opacity-75">
      <div className="relative w-auto mx-auto max-w-3xl mt-20">
        <div className="bg-white rounded shadow-lg">
          <div className="flex items-start justify-between p-5 border-b border-solid border-gray-300 rounded-t">
            <h3 className="text-xl font-semibold">Create New Wallet</h3>
            <button
              className="p-1 ml-auto bg-transparent border-0 text-black opacity-5 float-right text-3xl leading-none font-semibold outline-none focus:outline-none"
              onClick={onClose}
            >
              <span className="bg-transparent text-black opacity-5 h-6 w-6 text-2xl block outline-none focus:outline-none">
                ×
              </span>
            </button>
          </div>
          <div className="relative p-6 flex-auto">
            <div className="mb-4">
              <label htmlFor="walletName" className="block text-gray-700 text-sm font-bold mb-2">
                Wallet Name:
              </label>
              <input
                type="text"
                id="walletName"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter wallet name"
                value={walletName}
                onChange={(e) => setWalletName(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center justify-end p-6 border-t border-solid border-gray-300 rounded-b">
            <button
              className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
              type="button"
              onClick={onClose}
            >
              Close
            </button>
            <button
              className="bg-green-500 text-white active:bg-green-600 font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
              type="button"
              onClick={handleCreate}
            >
              Create Wallet
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WalletCreationModal
export { WalletCreationModal }

// components/wallet/SendTransactionModal.tsx
import type React from "react"
import { useState } from "react"

interface SendTransactionModalProps {
  isOpen: boolean
  onClose: () => void
  onSend: (recipient: string, amount: number) => void
}

const SendTransactionModal: React.FC<SendTransactionModalProps> = ({ isOpen, onClose, onSend }) => {
  const [recipient, setRecipient] = useState("")
  const [amount, setAmount] = useState<number | "">("")

  if (!isOpen) {
    return null
  }

  const handleSend = () => {
    if (typeof amount === "number") {
      onSend(recipient, amount)
      onClose()
    } else {
      // Handle the case where amount is not a number (e.g., show an error message)
      alert("Please enter a valid amount.")
    }
  }

  return (
    <div className="fixed inset-0 z-50 overflow-auto bg-gray-500 bg-opacity-75">
      <div className="relative w-auto mx-auto max-w-3xl mt-20">
        <div className="bg-white rounded shadow-lg">
          <div className="flex items-start justify-between p-5 border-b border-solid border-gray-300 rounded-t">
            <h3 className="text-xl font-semibold">Send Transaction</h3>
            <button
              className="p-1 ml-auto bg-transparent border-0 text-black opacity-5 float-right text-3xl leading-none font-semibold outline-none focus:outline-none"
              onClick={onClose}
            >
              <span className="bg-transparent text-black opacity-5 h-6 w-6 text-2xl block outline-none focus:outline-none">
                ×
              </span>
            </button>
          </div>
          <div className="relative p-6 flex-auto">
            <div className="mb-4">
              <label htmlFor="recipient" className="block text-gray-700 text-sm font-bold mb-2">
                Recipient Address:
              </label>
              <input
                type="text"
                id="recipient"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter recipient address"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
              />
            </div>
            <div className="mb-4">
              <label htmlFor="amount" className="block text-gray-700 text-sm font-bold mb-2">
                Amount:
              </label>
              <input
                type="number"
                id="amount"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => {
                  const value = e.target.value
                  setAmount(value === "" ? "" : Number(value))
                }}
              />
            </div>
          </div>
          <div className="flex items-center justify-end p-6 border-t border-solid border-gray-300 rounded-b">
            <button
              className="text-red-500 background-transparent font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
              type="button"
              onClick={onClose}
            >
              Close
            </button>
            <button
              className="bg-green-500 text-white active:bg-green-600 font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
              type="button"
              onClick={handleSend}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SendTransactionModal
export { SendTransactionModal }
