import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home/Home';
import Layout from './components/Layout/Layout';
import AdminPage from './pages/Admin/adminpage';
import MovieDetails from './pages/MovieDetails/MovieDetails';

function App() {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="admin" element={<AdminPage/>}/>
        <Route path="details/:movieId" element={<MovieDetails />} />
      </Routes>
  );
}

export default App;
