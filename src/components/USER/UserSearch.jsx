import { useState } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";
import useGithub from "../../context/github/useGithub";

function UserSearch() {
    const { searchUsers, clearUsers, users } = useGithub();
    const [text, setText] = useState('');
    
    const onChange = (e) => setText(e.target.value);
    
    const onSubmit = (e) => {
        e.preventDefault();
        if (text.trim() === '') {
            return;
        } else {
            searchUsers(text);
            setText('');
        }
    }

    const handleClear = () => {
        clearUsers();
        setText('');
    }

    return (
        <div className="mb-12">
            <form onSubmit={onSubmit} className="max-w-2xl mx-auto">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                        <FaSearch className="text-gray-400 text-lg" />
                    </div>
                    <input 
                        type="text" 
                        placeholder="Search GitHub users by username..." 
                        value={text} 
                        onChange={onChange} 
                        className="w-full pl-12 pr-24 py-4 text-base rounded-xl border-2 border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200" 
                    />
                    <button 
                        type="submit" 
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 btn btn-sm bg-green-500 text-white hover:bg-green-600 p-2 rounded-lg m-4"
                    >
                        Search
                    </button>
                </div>
            </form>
            {users && users.length > 0 && (
                <div className="flex justify-center mt-6">
                    <button 
                        onClick={handleClear}
                        className="flex items-center gap-2 px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
                    >
                        <FaTimes className="text-sm" />
                        Clear Results
                    </button>
                </div>
            )}
        </div>
    );
}
export default UserSearch;