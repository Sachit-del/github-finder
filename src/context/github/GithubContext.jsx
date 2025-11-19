import { createContext, useCallback, useMemo, useReducer } from 'react'
import githubReducer from './GithubReducer'

const GithubContext = createContext()

export const GithubProvider = ({ children }) => {
  const initialState = {
    users: [],
    user: {},
    repos: [],
    loading: false,
  }

  const [state, dispatch] = useReducer(githubReducer, initialState)

  // Set loading
  const setLoading = useCallback(() => dispatch({ type: 'SET_LOADING' }), [])

  // Get initial users (testing purposes)
  const fetchUsers = useCallback(async () => {
    setLoading()

    try {
      const response = await fetch(
        `${process.env.REACT_APP_GITHUB_URL}/users`,
        {
          headers: {
            Authorization: `token ${process.env.REACT_APP_GITHUB_TOKEN}`,
          },
        }
      )

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      const users = Array.isArray(data) ? data : []

      dispatch({
        type: 'GET_USERS',
        payload: users,
      })
    } catch (error) {
      console.error('Error fetching users:', error)
      dispatch({
        type: 'GET_USERS',
        payload: [],
      })
    }
  }, [setLoading])

  // Search users
  const searchUsers = useCallback(async (text) => {
    setLoading()

    try {
      const params = new URLSearchParams({
        q: text,
      })

      const response = await fetch(
        `${process.env.REACT_APP_GITHUB_URL}/search/users?${params}`,
        {
          headers: {
            Authorization: `token ${process.env.REACT_APP_GITHUB_TOKEN}`,
          },
        }
      )

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      const items = data?.items || []

      dispatch({
        type: 'GET_USERS',
        payload: items,
      })
    } catch (error) {
      console.error('Error searching users:', error)
      dispatch({
        type: 'GET_USERS',
        payload: [],
      })
    }
  }, [setLoading])

  // Get single user
  const getUser = useCallback(async (login) => {
    setLoading()

    try {
      const response = await fetch(
        `${process.env.REACT_APP_GITHUB_URL}/users/${login}`,
        {
          headers: {
            Authorization: `token ${process.env.REACT_APP_GITHUB_TOKEN}`,
          },
        }
      )

      if (response.status === 404) {
        window.location = '/notfound'
      } else {
        const data = await response.json()

        dispatch({
          type: 'GET_USER',
          payload: data,
        })
      }
    } catch (error) {
      console.error('Error fetching user:', error)
    }
  }, [setLoading])

  // Get user repos
  const getUserRepos = useCallback(async (login) => {
    setLoading()

    try {
      const params = new URLSearchParams({
        sort: 'created',
        per_page: 10,
      })

      const response = await fetch(
        `${process.env.REACT_APP_GITHUB_URL}/users/${login}/repos?${params}`,
        {
          headers: {
            Authorization: `token ${process.env.REACT_APP_GITHUB_TOKEN}`,
          },
        }
      )

      const data = await response.json()

      dispatch({
        type: 'GET_REPOS',
        payload: data,
      })
    } catch (error) {
      console.error('Error fetching repos:', error)
      dispatch({
        type: 'GET_REPOS',
        payload: [],
      })
    }
  }, [setLoading])

  // Clear users from state
  const clearUsers = useCallback(() => dispatch({ type: 'CLEAR_USERS' }), [])

  const contextValue = useMemo(
    () => ({
      users: state.users,
      user: state.user,
      repos: state.repos,
      loading: state.loading,
      searchUsers,
      clearUsers,
      getUser,
      getUserRepos,
      fetchUsers,
    }),
    [
      state.users,
      state.user,
      state.repos,
      state.loading,
      searchUsers,
      clearUsers,
      getUser,
      getUserRepos,
      fetchUsers,
    ]
  )

  return <GithubContext.Provider value={contextValue}>{children}</GithubContext.Provider>
}

export default GithubContext
