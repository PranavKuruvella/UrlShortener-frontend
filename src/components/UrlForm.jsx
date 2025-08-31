import React, { useState } from 'react'
import { createShortUrl } from '../api/shortUrl.api'
import { useSelector } from 'react-redux'
import { useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'

const UrlForm = () => {
  const [url, setUrl] = useState("")
  const [customSlug, setCustomSlug] = useState("")
  const [shortUrl, setShortUrl] = useState("")
  const [copied, setCopied] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const { isAuthenticated } = useSelector((state) => state.auth)
  const queryClient = useQueryClient()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!url.trim()) {
      setError("Please enter a valid URL")
      return
    }

    setLoading(true)
    setError("")
    setShortUrl("")

    try {
      const response = await createShortUrl(url, customSlug)
      setShortUrl(response)
      await queryClient.invalidateQueries({
        queryKey: ['userUrls'],
        exact: true,
        refetchType: 'active',
      })
    } catch (err) {
      setError(err?.message || "Something went wrong.")
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      alert("Failed to copy")
    }
  }

  return (
    <div className="bg-white rounded-xl sm:rounded-[2rem] shadow-2xl border border-gray-200 w-full max-w-xs sm:max-w-md md:max-w-lg lg:max-w-2xl px-4 sm:px-6 md:px-8 lg:px-10 py-6 sm:py-8 md:py-10 lg:py-12">
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#1a2c45] mb-2">Shorten a long link</h1>
      <p className="text-[#1a2c45] mb-4 sm:mb-6 text-sm sm:text-base">No credit card required.</p>

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        <div>
          <label className="block text-sm sm:text-base md:text-lg font-semibold text-[#1a2c45] mb-2">
            Paste your long link here
          </label>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com/my-long-url"
            required
            disabled={loading}
            className="w-full px-3 sm:px-4 md:px-5 py-2 sm:py-3 text-gray-800 placeholder-gray-400 border border-gray-300 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm sm:text-base"
          />
        </div>



        {isAuthenticated && (
          <div>
            <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2">
              Custom slug (optional)
            </label>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
              <span className="text-gray-500 text-xs sm:text-sm whitespace-nowrap">localhost:3000/</span>
              <input
                type="text"
                value={customSlug}
                onChange={(e) => setCustomSlug(e.target.value)}
                placeholder="your-slug"
                className="w-full sm:flex-1 px-3 sm:px-4 py-2 border border-gray-300 rounded-md text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !url.trim()}
          className="w-full bg-[#0064FF] hover:bg-[#0050cc] text-white font-semibold text-sm sm:text-base md:text-lg py-2 sm:py-3 rounded-lg sm:rounded-xl flex items-center justify-center gap-2 transition disabled:opacity-50"
        >
          {loading ? 'Generating...' : 'Get your link for free'}
          {!loading && <span className="text-lg sm:text-xl">→</span>}
        </button>

        {error && (
          <div className="text-sm text-red-600 bg-red-100 border border-red-300 rounded-md px-4 py-2">
            {error}
          </div>
        )}
      </form>

      {shortUrl && (
        <div className="mt-4 sm:mt-6 md:mt-8 bg-gray-50 border border-gray-200 rounded-lg sm:rounded-xl p-3 sm:p-4">
          <p className="text-xs sm:text-sm font-semibold text-gray-800 mb-2">Your short link:</p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <input
              type="text"
              readOnly
              value={shortUrl}
              className="flex-1 px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-md bg-white text-gray-800"
            />
            <button
              onClick={handleCopy}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-all duration-200 whitespace-nowrap ${
                copied
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
              }`}
            >
              {copied ? '✓ Copied' : 'Copy'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default UrlForm
