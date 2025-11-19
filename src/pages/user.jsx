import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  FaArrowLeft,
  FaExternalLinkAlt,
  FaCodeBranch,
  FaUsers,
  FaUserFriends,
  FaUser,
} from 'react-icons/fa'
import useGithub from '../context/github/useGithub'
import UserRepos from '../components/USER/UserRepos'

const StatBadge = ({ label, value, Icon }) => (
  <div className='flex flex-1 flex-col items-center rounded-xl bg-white/70 p-4 text-center shadow-sm backdrop-blur'>
    <Icon className='mb-2 text-green-500' />
    <p className='text-2xl font-semibold text-gray-900'>{value ?? 0}</p>
    <p className='text-sm uppercase tracking-widest text-gray-500'>{label}</p>
  </div>
)

function User() {
  const { login } = useParams()
  const { user, repos, loading, getUser, getUserRepos } = useGithub()

  useEffect(() => {
    if (login) {
      getUser(login)
      getUserRepos(login)
    }
  }, [login, getUser, getUserRepos])

  if (loading || !user?.login) {
    return (
      <div className='flex min-h-[60vh] items-center justify-center'>
        <div className='h-16 w-16 animate-spin rounded-full border-4 border-green-500 border-t-transparent' />
      </div>
    )
  }

  const {
    avatar_url,
    name,
    type,
    bio,
    blog,
    location,
    twitter_username,
    followers,
    following,
    public_repos,
    public_gists,
    html_url,
  } = user

  const safeBlog =
    blog && (blog.startsWith('http://') || blog.startsWith('https://'))
      ? blog
      : blog
      ? `https://${blog}`
      : null

  return (
    <div className='py-10'>
      <Link
        to='/'
        className='mb-8 inline-flex items-center gap-2 text-sm font-semibold text-green-600 transition hover:text-green-700'
      >
        <FaArrowLeft /> Back to search
      </Link>

      <div className='grid gap-10 rounded-3xl bg-white/60 p-8 shadow-xl backdrop-blur md:grid-cols-[320px,1fr]'>
        <div className='space-y-4 text-center md:text-left'>
          <img
            src={avatar_url}
            alt={name || login}
            className='mx-auto h-64 w-64 rounded-3xl object-cover shadow-lg md:mx-0'
          />
          <div>
            <p className='text-sm font-semibold uppercase text-gray-500'>{type}</p>
            <h1 className='text-3xl font-bold text-gray-900'>{name || login}</h1>
            <p className='text-gray-500'>@{login}</p>
          </div>
          {location && <p className='text-gray-600'>📍 {location}</p>}
          <div className='flex flex-wrap gap-3'>
            <a
              href={html_url}
              target='_blank'
              rel='noreferrer'
              className='flex-1 rounded-xl bg-green-600 px-4 py-2 text-center text-white shadow hover:bg-green-700'
            >
              View on GitHub
            </a>
            {safeBlog && (
              <a
                href={safeBlog}
                target='_blank'
                rel='noreferrer'
                className='flex flex-1 items-center justify-center gap-2 rounded-xl border border-green-200 px-4 py-2 text-green-700 hover:border-green-400'
              >
                <FaExternalLinkAlt className='text-sm' />
                Website
              </a>
            )}
          </div>
          {twitter_username && (
            <a
              href={`https://twitter.com/${twitter_username}`}
              target='_blank'
              rel='noreferrer'
              className='inline-flex items-center gap-2 text-sm font-semibold text-sky-500 hover:text-sky-600'
            >
              @{twitter_username}
            </a>
          )}
        </div>

        <div className='space-y-8'>
          {bio && (
            <section className='rounded-2xl bg-white p-6 shadow'>
              <h2 className='text-xl font-semibold text-gray-900'>Bio</h2>
              <p className='mt-3 text-gray-600'>{bio}</p>
            </section>
          )}

          <section className='grid gap-4 rounded-2xl bg-white p-6 shadow sm:grid-cols-2'>
            <StatBadge label='Followers' value={followers} Icon={FaUsers} />
            <StatBadge label='Following' value={following} Icon={FaUserFriends} />
            <StatBadge label='Repos' value={public_repos} Icon={FaCodeBranch} />
            <StatBadge label='Gists' value={public_gists} Icon={FaUser} />
          </section>

          <UserRepos repos={repos} />
        </div>
      </div>
    </div>
  )
}

export default User


