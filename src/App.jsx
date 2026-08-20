import {Routes , Route} from "react-router-dom";

import Home from "./pages/Home";
import Carrinho from "./pages/Carrinho";
import Pedido from "./pages/Pedido";
import Login from "./pages/Login";


function App() {
  // 1. Estado para controlar o Login
  

  return (
  <>
  <Routes>
    <Route path="/" element={<Login />}/>
    <Route path="/carrinho" element={<Carrinho />}/>
    <Route path="/pedido" element={<Pedido />}/>
    <Route path="/home" element={<Home />}/>
  </Routes>
  </>
  );
}

export default App;