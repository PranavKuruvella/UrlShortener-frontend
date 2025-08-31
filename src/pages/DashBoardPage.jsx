import React from 'react'
import UrlForm from '../components/UrlForm'
import UserUrl from '../components/UserUrl'

const DashBoardPage = () => {
  return (
    <div className="min-h-screen bg-white p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-black mb-2">
            Dashboard
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Manage your shortened URLs and track their performance
          </p>
        </div>

        {/* URL Form Section - Centered */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="w-full max-w-2xl">
            <UrlForm/>
          </div>
        </div>

        {/* URLs List Section */}
        <div className="w-full">
          <UserUrl/>
        </div>
      </div>
    </div>
  )
}

export default DashBoardPage
