import type React from "react"

const MobileHomePage: React.FC = () => {
  return (
    <div className="bg-gray-800 min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold text-white mb-4">Welcome to the Mobile Home Page</h1>
      <p className="text-lg text-white">This is a simple mobile home page example.</p>
      <div className="mt-8">
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">Learn More</button>
      </div>
    </div>
  )
}

export { MobileHomePage }
export default MobileHomePage
