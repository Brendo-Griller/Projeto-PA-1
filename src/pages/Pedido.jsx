import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Cozinha from '../componentes/Cozinha';
import Header from '../componentes/Header';
import '../App.css';

function Pedido() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState('');

  // 3. Estado da Lista Global de Pedidos (Persistido no Local Storage)
  const [pedidos, setPedidos] = useState(() => {
    const pedidosSalvos = localStorage.getItem('pedidosHamburgueria');
    return pedidosSalvos ? JSON.parse(pedidosSalvos) : [];
  });

  // Salva a lista de pedidos no navegador sempre que um pedido mudar/for criado
  useEffect(() => {
    localStorage.setItem('pedidosHamburgueria', JSON.stringify(pedidos));
  }, [pedidos]);

  useEffect(() => {
    const perfil = localStorage.getItem('perfil');
    if (perfil === 'cozinha') {
      setUsuario(localStorage.getItem('usuario'));
    } else {
      navigate('/');
    }
  }, [navigate]);

  const atualizarStatusPedido = (idPedido, novoStatus) => {
    setPedidos(pedidosAnteriores =>
      pedidosAnteriores.map(pedido =>
        pedido.id === idPedido ? { ...pedido, status: novoStatus } : pedido
      )
    );
  };

  const handleLogout = () => {
    localStorage.removeItem('usuario');
    localStorage.removeItem('perfil');
    navigate('/');
  };

  if (!usuario) return null;

  return (
    <div className="app-container">
      <Header titulo="lanchonete" subtitulo="Painel da Cozinha" />
      <main className="main-content">
        <section className="painel-pedidos tela-cheia">
          
          <div className="user-greeting">
            <h2>Olá, {usuario}!</h2>
            <button 
              onClick={handleLogout}
              className="btn-logout"
            >
              Sair (Logout)
            </button>
          </div>

          <div className="fade-in">
            <Cozinha 
              pedidos={pedidos} 
              onAtualizarStatus={atualizarStatusPedido} 
            />
          </div>

        </section>
      </main>
    </div>
  );
}

export default Pedido;