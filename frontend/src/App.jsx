import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home/Home';
import Layout from './components/Layout/Layout';
import AdminPage from './pages/Admin/adminpage';
import MovieDetails from './pages/MovieDetails/MovieDetails';
import Register from './pages/Register/register';
import Login from './pages/Login /login';
function App() {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="admin" element={<AdminPage/>}/>
        <Route path="details/:movieId" element={<MovieDetails />} />
        <Route path="register" element={<Register/>}/>
        <Route path="login" element={<Login/>}/>
      </Routes>
  );
}

export default App;
