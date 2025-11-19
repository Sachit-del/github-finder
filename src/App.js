import './App.css';
import Navbar from './components/Navbar';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Footer from './components/footer';
import Home from './pages/home';
import About from './pages/about';
import User from './pages/user';
import { GithubProvider } from './context/github/GithubContext';

function App() {
  return (
    <GithubProvider>
      <Router>            
        <Navbar />
        <main className='container mx-auto px-4 sm:px-6 lg:px-8'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/user/:login' element={<User />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </GithubProvider>
  );
}

  export default App;
