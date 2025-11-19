import PropTypes from 'prop-types'
import { FaStar, FaCodeBranch, FaEye } from 'react-icons/fa'

function UserRepos({ repos }) {
  if (!repos?.length) {
    return (
      <section className='rounded-2xl bg-white p-6 text-center text-gray-500 shadow'>
        This user has no public repositories.
      </section>
    )
  }

  return (
    <section className='rounded-2xl bg-white p-6 shadow'>
      <h2 className='mb-6 text-xl font-semibold text-gray-900'>Public repositories</h2>
      <div className='grid gap-5 md:grid-cols-2'>
        {repos.map((repo) => (
          <article
            key={repo.id}
            className='group rounded-2xl border border-gray-100 p-5 transition hover:-translate-y-1 hover:border-green-200 hover:shadow-lg'
          >
            <div className='flex items-start justify-between gap-3'>
              <a
                href={repo.html_url}
                target='_blank'
                rel='noreferrer'
                className='text-lg font-semibold text-gray-900 transition group-hover:text-green-600'
              >
                {repo.name}
              </a>
              <span className='rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-600'>
                {repo.visibility || 'public'}
              </span>
            </div>
            {repo.description && (
              <p className='mt-2 text-sm text-gray-600'>{repo.description}</p>
            )}
            <div className='mt-4 flex flex-wrap gap-3 text-sm text-gray-500'>
              <span className='inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1'>
                <FaStar className='text-amber-400' /> {repo.stargazers_count}
              </span>
              <span className='inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1'>
                <FaCodeBranch className='text-green-500' /> {repo.forks_count}
              </span>
              <span className='inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1'>
                <FaEye className='text-blue-500' /> {repo.watchers_count}
              </span>
              {repo.language && (
                <span className='inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1'>
                  {repo.language}
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

UserRepos.propTypes = {
  repos: PropTypes.arrayOf(PropTypes.object),
}

export default UserRepos


