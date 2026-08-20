import React from 'react';
import './TelaCliente.css'; // Não esqueça de importar o CSS

function TelaCliente({ pedidosDoCliente }) {
  
  // Função auxiliar para definir a classe do status
  const getStatusClass = (status) => {
    switch (status) {
      case 'Pronto':
        return 'status-pronto';
      case 'Em Preparo':
        return 'status-em-preparo';
      case 'Saiu para Entrega':
        return 'status-saiu-entrega';
      default:
        return 'status-padrao';
    }
  };

  return (
    <div className="container-pedidos">
      <h2>Acompanhe seu Pedido 🛵</h2>

      {pedidosDoCliente.length === 0 ? (
        <p>Você ainda não fez nenhum pedido.</p>
      ) : (
        <div className="lista-pedidos-cliente">
          {pedidosDoCliente.map(pedido => (
            <div key={pedido.id} className="card-pedido-cliente">
              
              <div className="card-header">
                <h3>Pedido #{pedido.id}</h3>
                <span className={`status-badge ${getStatusClass(pedido.status)}`}>
                  {pedido.status}
                </span>
              </div>
              
              <p className="card-total">
                Total: <strong>R$ {pedido.total}</strong>
              </p>
              
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TelaCliente;