import { FaGithub, FaHeart } from 'react-icons/fa'

function Footer() {
  const footerYear = new Date().getFullYear()

  return (
    <footer className="footer bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200 text-gray-700 py-8 mt-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 text-gray-600">
            <FaGithub className="text-2xl text-green-500" />
            <span className="font-semibold">GitHub Finder</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span>Made with</span>
            <FaHeart className="text-red-500 animate-pulse" />
            <span>© {footerYear} All rights reserved</span>
          </div>
          <p className="text-xs text-gray-500">
            Search and discover GitHub users easily
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
