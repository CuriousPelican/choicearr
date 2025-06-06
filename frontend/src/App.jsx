import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Layout from './components/Layout/Layout';
import Counter from './pages/Counter/Counter';
import Users from './pages/Users/Users';
import AdminPage from './pages/Admin/adminpage';
import MovieDetails from './pages/MovieDetails/MovieDetails';
import Register from './pages/Register/register';
import Login from './pages/Login /login';
function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="counter" element={<Counter />} />
        <Route path="users" element={<Users />} />
        <Route path="about" element={<About />} />
        <Route path="admin" element={<AdminPage/>}/>
        <Route path="details/:movieId" element={<MovieDetails />} />
        <Route path="register" element={<Register/>}/>
        <Route path="login" element={<Login/>}/>
      </Routes>
    </Layout>
  );
}

export default App;
