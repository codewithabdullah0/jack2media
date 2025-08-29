import logo from './logo.svg';
import './App.css';
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import Footer from './Components/Footer';
import About from './Components/About';
import Account from './Components/Account';
import PPC from './Components/PPC';
import Listing from './Components/Listing';
import EBC from './Components/EBC';
import Audit from './Components/Audit';
import ScrollToTop from './Components/ScrollToTop'


import { BrowserRouter, Route, Routes } from "react-router-dom";
import DesignServices from './Components/DesignServices';






function App() {
  return (
    <div>
      <BrowserRouter>
       <ScrollToTop></ScrollToTop>

        <Navbar></Navbar>
        <Routes>

          <Route path='/' element={<Home></Home>} />
          <Route path='/about' element={<About></About>} />

          <Route path='/account-management' element={<Account></Account>} />

          <Route path='/ppc' element={<PPC></PPC>} />

          <Route path='/ebc' element={<EBC></EBC>} />
          <Route path='/listing' element={<Listing></Listing>} />
          <Route path='/design-service' element={<Audit></Audit>} />
          <Route path='/audit-service' element={<DesignServices></DesignServices>} />

          
        </Routes>

        <Footer></Footer>
      </BrowserRouter>
    </div>
  );
}

export default App;
