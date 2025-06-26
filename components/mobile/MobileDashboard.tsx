import type React from "react"
const MobileDashboard: React.FC = () => {
  return (
    <div className="bg-gray-800 min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-gray-900 p-4">
        <h1 className="text-2xl font-semibold text-white">Mobile Dashboard</h1>
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4">
        {/* Section 1 */}
        <section className="mb-4">
          <h2 className="text-xl font-semibold text-white mb-2">Section 1</h2>
          <div className="bg-gray-700 p-4 rounded-md">
            <p className="text-white">This is the content for section 1.</p>
          </div>
        </section>

        {/* Section 2 */}
        <section className="mb-4">
          <h2 className="text-xl font-semibold text-white mb-2">Section 2</h2>
          <div className="bg-gray-700 p-4 rounded-md">
            <p className="text-white">This is the content for section 2.</p>
          </div>
        </section>

        {/* Section 3 */}
        <section className="mb-4">
          <h2 className="text-xl font-semibold text-white mb-2">Section 3</h2>
          <div className="bg-gray-700 p-4 rounded-md">
            <p className="text-white">This is the content for section 3.</p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 p-4 text-center">
        <p className="text-white">&copy; 2023 Mobile Dashboard</p>
      </footer>
    </div>
  )
}

export { MobileDashboard }
export default MobileDashboard
