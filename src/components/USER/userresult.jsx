import UserItem from "./UserItem";
import useGithub from "../../context/github/useGithub";
import { FaSearch, FaGithub } from "react-icons/fa";

function UserResult() {
    const { users, loading } = useGithub();

    if (loading) {
        return (
            <div className="text-center py-16">
                <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-green-500 border-t-transparent mb-4"></div>
                <p className="text-gray-600 text-lg font-medium">Loading users...</p>
                <p className="text-gray-400 text-sm mt-2">Please wait while we fetch the data</p>
            </div>
        );
    }

    if (!users || users.length === 0) {
        return (
            <div className="text-center py-16">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-6">
                    <FaSearch className="text-4xl text-gray-400" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Search for users to find</h3>
                <p className="text-gray-600 text-lg mb-1">Try searching for a GitHub username</p>
                <p className="text-gray-400 text-sm">Enter a username in the search bar above</p>
            </div>
        );
    }

    return (
        <div className="mb-8">
            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                    <FaGithub className="text-green-200" />
                    <span className="text-green-200">Found {users.length} {users.length === 1 ? 'user' : 'users'}</span>
                </h2>
            </div>
            <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                {users.map((user, index) => (
                    <UserItem key={user?.id || user?.login || index} user={user} />
                ))}
            </div>
        </div>
    );
}
export default UserResult