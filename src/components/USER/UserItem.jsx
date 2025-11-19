import { Link } from 'react-router-dom'
import { FaUser, FaArrowRight } from 'react-icons/fa'

function UserItem({ user }) {
  if (!user || !user.login) {
    return null;
  }

  return (
    <div className='group relative bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-green-300'>
      <div className='p-6'>
        <div className='flex items-center space-x-4 mb-4'>
          <div className='relative'>
            <div className='absolute inset-0 bg-gradient-to-br from-green-400 to-green-600 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300'></div>
            <img 
              src={user.avatar_url || 'https://via.placeholder.com/64'} 
              alt={`${user.login}'s avatar`}
              className='w-16 h-16 rounded-full border-2 border-gray-200 group-hover:border-green-400 transition-all duration-300 shadow-md object-cover'
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/64';
              }}
            />
          </div>
          <div className='flex-1 min-w-0'>
            <h3 className='text-lg font-bold text-gray-800 truncate group-hover:text-green-600 transition-colors duration-200'>
              {user.login}
            </h3>
            {user.type && (
              <p className='text-sm text-gray-500 flex items-center gap-1 mt-1'>
                <FaUser className='text-xs' />
                {user.type}
              </p>
            )}
          </div>
        </div>
        <Link
          to={`/user/${user.login}`}
          className='flex items-center justify-between text-green-500 w-full px-4 py-2.5 bg-gradient-to-r from-green-500 to-green-600 text-white font-medium rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-sm hover:shadow-md group/link'
        >
          <span className='text-green-500'>View Profile</span>
          <FaArrowRight className='text-sm text-green-500 group-hover/link:translate-x-1 transition-transform duration-200' />
        </Link>
      </div>
    </div>
  )
}

export default UserItem

