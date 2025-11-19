import { FaGithub } from 'react-icons/fa'
import { Link, useLocation } from 'react-router-dom'
import PropTypes from 'prop-types'

function Navbar({ title }) {
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path

  return (
    <nav className='sticky top-0 z-50 mb-12 shadow-lg bg-white border-b border-gray-200 backdrop-blur-sm bg-white/95'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-16'>
          {/* Logo Section */}
          <div className='flex-shrink-0'>
            <Link to='/' className='flex items-center gap-3 hover:opacity-80 transition-opacity'>
              <div className='p-2 bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-md hover:shadow-lg transition-shadow'>
                <FaGithub className='text-2xl text-green-800' />
              </div>
              <span className='text-xl text-green-500 font-bold bg-gradient-to-r from-green-500 to-green-400 bg-clip-text hidden sm:block'>
               GitHub Finder
              </span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className='flex items-center gap-2'>
            <Link 
              to='/' 
              className={`px-4 py-2 rounded-lg text-green-500 font-medium transition-all duration-200 ${
                isActive('/') 
                  ? 'bg-gradient-to-r from-green-500 to-green-600 text-green-500 shadow-md' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              Home
            </Link>
            <Link 
              to='/about' 
              className={`px-4 py-2 rounded-lg text-green-500 font-medium transition-all duration-200 ${
                isActive('/about') 
                  ? 'bg-gradient-to-r   from-green-500 to-green-600 text-green-500 shadow-md' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              About
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

Navbar.defaultProps = {
  title: 'Github Finder',
}

Navbar.propTypes = {
  title: PropTypes.string,
}

export default Navbar