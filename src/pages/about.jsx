import { FaGithub, FaCode, FaUsers, FaSearch } from 'react-icons/fa'

function About() {
    return (
        <div className="min-h-screen pb-20">
            <div className="text-center mb-12 pt-8">
                <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-green-500 to-green-600 bg-clip-text text-transparent mb-4">
                    About GitHub Finder
                </h1>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                    A modern web application to discover and explore GitHub users
                </p>
            </div>

            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                        <FaCode className="text-green-500" />
                        What is GitHub Finder?
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed mb-4">
                        GitHub Finder is a powerful tool that allows you to search and discover GitHub users effortlessly. 
                        Whether you're looking for developers, exploring profiles, or finding new collaborators, 
                        GitHub Finder makes it easy to navigate the GitHub ecosystem.
                    </p>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        Built with React and modern web technologies, this application provides a clean, 
                        intuitive interface for searching and viewing GitHub user profiles.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 mb-4">
                            <FaSearch className="text-2xl text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">Easy Search</h3>
                        <p className="text-gray-600">
                            Quickly search for GitHub users by username with our intuitive search interface.
                        </p>
                    </div>

                    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 mb-4">
                            <FaUsers className="text-2xl text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">User Profiles</h3>
                        <p className="text-gray-600">
                            View detailed information about GitHub users including their repositories and activity.
                        </p>
                    </div>

                    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 mb-4">
                            <FaGithub className="text-2xl text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">GitHub API</h3>
                        <p className="text-gray-600">
                            Powered by the official GitHub API for accurate and up-to-date information.
                        </p>
                    </div>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-2xl shadow-lg p-8 border border-green-200">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Technologies Used</h2>
                    <div className="flex flex-wrap gap-3">
                        <span className="px-4 py-2 bg-white rounded-lg text-gray-700 font-medium shadow-sm">React</span>
                        <span className="px-4 py-2 bg-white rounded-lg text-gray-700 font-medium shadow-sm">React Router</span>
                        <span className="px-4 py-2 bg-white rounded-lg text-gray-700 font-medium shadow-sm">Tailwind CSS</span>
                        <span className="px-4 py-2 bg-white rounded-lg text-gray-700 font-medium shadow-sm">Context API</span>
                        <span className="px-4 py-2 bg-white rounded-lg text-gray-700 font-medium shadow-sm">GitHub API</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About