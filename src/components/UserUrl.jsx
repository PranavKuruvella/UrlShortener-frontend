import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import { getAllUserUrls } from '../api/user.api'

const UserUrl = () => {
  const { isAuthenticated } = useSelector((state) => state.auth)
  
  const { data: urls, isLoading, isError, error } = useQuery({
    queryKey: ['userUrls'],
    queryFn: getAllUserUrls,
    refetchInterval: 30000, // Refetch every 30 seconds to update click counts
    staleTime: 0, // Consider data stale immediately so it refetches when invalidated
    enabled: isAuthenticated, // Only fetch when user is authenticated
  })

  const [copiedId, setCopiedId] = useState(null)

  const handleCopy = (url, id) => {
    navigator.clipboard.writeText(url)
    setCopiedId(id)

    // Reset the copied state after 2 seconds
    setTimeout(() => {
      setCopiedId(null)
    }, 2000)
  }

  if (isLoading) {
    return (
      <div className="flex justify-center my-4 sm:my-6 md:my-8">
        <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="bg-red-100 border border-red-400 text-red-700 px-3 sm:px-4 py-2 sm:py-3 rounded my-3 sm:my-4 text-sm sm:text-base">
        Error loading your URLs: {error.message}
      </div>
    )
  }

  if (!urls || !urls.urls || urls.urls.length === 0) {
    return (
      <div className="text-center text-gray-500 my-4 sm:my-6 p-3 sm:p-4 bg-gray-50 rounded-lg border border-gray-200">
        <svg
          className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 mx-auto text-gray-400 mb-2 sm:mb-3"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
        </svg>
        <p className="text-base sm:text-lg font-medium">No URLs found</p>
        <p className="mt-1 text-sm sm:text-base">You haven't created any shortened URLs yet.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg mt-3 sm:mt-4 md:mt-5 shadow-lg border border-gray-200 overflow-hidden">
      {/* Mobile Card View */}
      <div className="block md:hidden">
        <div className="max-h-80 sm:max-h-96 overflow-y-auto shadow-inner">
          {urls.urls
            .slice()
            .reverse()
            .map((url) => (
              <div key={url._id} className="border-b border-gray-200 p-3 sm:p-4">
                <div className="space-y-2 sm:space-y-3">
                  <div>
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Original URL</p>
                    <p className="text-sm text-gray-900 break-all">{url.full_url}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Short URL</p>
                    <a
                      href={`http://localhost:3000/${url.short_url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:text-blue-900 hover:underline break-all"
                    >
                      {`localhost:3000/${url.short_url}`}
                    </a>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Clicks</p>
                      <span className="inline-block px-2 py-1 text-xs font-semibold text-blue-800 bg-blue-100 rounded-full">
                        {url.clicks}
                      </span>
                    </div>
                    <button
                      onClick={() => handleCopy(`http://localhost:3000/${url.short_url}`, url._id)}
                      className={`inline-flex items-center px-2 sm:px-3 py-1 sm:py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm ${
                        copiedId === url._id
                          ? 'bg-green-600 text-white hover:bg-green-700'
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200`}
                    >
                      {copiedId === url._id ? (
                        <>
                          <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                          </svg>
                          Copied!
                        </>
                      ) : (
                        <>
                          <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path>
                          </svg>
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
      
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto h-80">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 sticky top-0 z-10 shadow-sm">
            <tr>
              <th
                scope="col"
                className="px-3 md:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Original URL
              </th>
              <th
                scope="col"
                className="px-3 md:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Short URL
              </th>
              <th
                scope="col"
                className="px-3 md:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Clicks
              </th>
              <th
                scope="col"
                className="px-3 md:px-4 lg:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {urls.urls
              .slice()
              .reverse()
              .map((url) => (
                <tr key={url._id} className="hover:bg-gray-50">
                  <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4">
                    <div className="text-xs md:text-sm text-gray-900 truncate max-w-xs lg:max-w-sm">{url.full_url}</div>
                  </td>
                  <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4">
                    <div className="text-xs md:text-sm">
                      <a
                        href={`http://localhost:3000/${url.short_url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-900 hover:underline"
                      >
                        {`localhost:3000/${url.short_url}`}
                      </a>
                    </div>
                  </td>
                  <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4">
                    <span className="inline-block px-2 md:px-3 py-1 text-xs md:text-sm font-semibold text-blue-800 bg-blue-100 rounded-full">
                      {url.clicks}
                    </span>
                  </td>
                  <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4 text-xs md:text-sm font-medium">
                    <button
                      onClick={() => handleCopy(`http://localhost:3000/${url.short_url}`, url._id)}
                      className={`inline-flex items-center px-2 md:px-3 py-1 md:py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm ${
                        copiedId === url._id
                          ? 'bg-green-600 text-white hover:bg-green-700'
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200`}
                    >
                      {copiedId === url._id ? (
                        <>
                          <svg className="w-3 h-3 md:w-4 md:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                          </svg>
                          <span className="hidden md:inline">Copied!</span>
                          <span className="md:hidden">✓</span>
                        </>
                      ) : (
                        <>
                          <svg className="w-3 h-3 md:w-4 md:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path>
                          </svg>
                          <span className="hidden md:inline">Copy URL</span>
                          <span className="md:hidden">Copy</span>
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default UserUrl
