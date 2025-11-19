import UserResult from "../components/USER/userresult";
import UserSearch from "../components/USER/UserSearch";
import { FaGithub } from "react-icons/fa";

function Home() {   
    return (
        <div className="min-h-screen pb-20">
            <div className="text-center mb-12 pt-8">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-green-600 mb-6 shadow-lg">
                    <FaGithub className="text-4xl text-white" />
                </div>
                <h1 className="text-5xl text-green-200 md:text-6xl font-bold bg-gradient-to-r from-green-500 to-green-600 bg-clip-text text-transparent mb-4">
                    GitHub Finder
                </h1>
                <p className="text-white text-lg max-w-2xl mx-auto">
                    Discover and explore GitHub users. Search by username to find profiles, repositories, and more.
                </p>
            </div>
            <UserSearch />
            <UserResult />
        </div>
    );
}

export default Home;