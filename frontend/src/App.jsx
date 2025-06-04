import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Layout from './components/Layout/Layout';
import Counter from './pages/Counter/Counter';
import Users from './pages/Users/Users';
<<<<<<< HEAD
import AdminPage from './pages/Admin/adminpage';
=======
import MovieDetails from './pages/MovieDetails/MovieDetails';

>>>>>>> 11a32c1 (tailwind+moviedetails-creation)
function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="counter" element={<Counter />} />
        <Route path="users" element={<Users />} />
        <Route path="about" element={<About />} />
<<<<<<< HEAD
        <Route path="admin" element={<AdminPage/>}/>
=======
        <Route path="details/:movieId" element={<MovieDetails />} />
>>>>>>> 11a32c1 (tailwind+moviedetails-creation)
      </Routes>
    </Layout>
  );
}

export default App;
