import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Layout from './components/Layout';
import Home from './pages/Home';
import CreateEmployee from './pages/employee/CreateEmployee';
import SearchEmployee from './pages/employee/SearchEmployee';
import Tabs from './pages/more/Tabs';
import Menu from './pages/more/Menu';
import Autocomplete from './pages/more/Autocomplete';
import Collapsible from './pages/more/Collapsible';
import Images from './pages/more/Images';
import Slider from './pages/more/Slider';
import Tooltips from './pages/more/Tooltips';
import Popups from './pages/more/Popups';
import Links from './pages/more/Links';
import CssProperties from './pages/more/CssProperties';
import IFrames from './pages/more/IFrames';

function PrivateRoute({ children }) {
  const { token } = useAuth();
  return token ? children : <Navigate to='/login' />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/login' element={<Login />} />
          <Route path='/' element={<PrivateRoute><Layout /></PrivateRoute>}>
            <Route index element={<Home />} />
            <Route path='employee/create' element={<CreateEmployee />} />
            <Route path='employee/search' element={<SearchEmployee />} />
            <Route path='employee/edit/:id' element={<CreateEmployee />} />
            <Route path='more/tabs' element={<Tabs />} />
            <Route path='more/menu' element={<Menu />} />
            <Route path='more/autocomplete' element={<Autocomplete />} />
            <Route path='more/collapsible' element={<Collapsible />} />
            <Route path='more/images' element={<Images />} />
            <Route path='more/slider' element={<Slider />} />
            <Route path='more/tooltips' element={<Tooltips />} />
            <Route path='more/popups' element={<Popups />} />
            <Route path='more/links' element={<Links />} />
            <Route path='more/css' element={<CssProperties />} />
            <Route path='more/iframes' element={<IFrames />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}