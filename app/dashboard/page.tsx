import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Dashboard",
}

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col p-6 bg-transparent">
      <div className="pt-20">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h1>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="glass-card">
            <Link href="/dashboard/invoices">
              <div className="flex h-full flex-col justify-between rounded-xl p-6">
                <div className="flex justify-between text-gray-900 dark:text-gray-100">
                  <p className="text-sm">Invoices</p>
                </div>
              </div>
            </Link>
          </div>
          <div className="glass-card">
            <Link href="/dashboard/customers">
              <div className="flex h-full flex-col justify-between rounded-xl p-6">
                <div className="flex justify-between text-gray-900 dark:text-gray-100">
                  <p className="text-sm">Customers</p>
                </div>
              </div>
            </Link>
          </div>
          <div className="glass-card">
            <Link href="/dashboard/revenue">
              <div className="flex h-full flex-col justify-between rounded-xl p-6">
                <div className="flex justify-between text-gray-900 dark:text-gray-100">
                  <p className="text-sm">Revenue</p>
                </div>
              </div>
            </Link>
          </div>
          <div className="glass-card">
            <Link href="/dashboard/settings">
              <div className="flex h-full flex-col justify-between rounded-xl p-6">
                <div className="flex justify-between text-gray-900 dark:text-gray-100">
                  <p className="text-sm">Settings</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
