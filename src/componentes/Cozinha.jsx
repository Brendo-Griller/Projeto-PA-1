import React from 'react';
import './Cozinha.css'; // Importando o novo arquivo CSS

function Cozinha({ pedidos, onAtualizarStatus }) {
  return (
    <div className="cozinha-container">
      <h2>👨‍🍳 Pedidos para a Cozinha</h2>
      
      {pedidos.length === 0 ? (
        <p>Sem pedidos no momento.</p>
      ) : (
        <div className="cozinha-grid">
          {pedidos.map(pedido => (
            <div key={pedido.id} className="cozinha-card">
              
              <h3>Pedido #{pedido.id} <small>({pedido.hora})</small></h3>
              <p>Status Atual: <strong>{pedido.status}</strong></p>
              
              <ul className="cozinha-itens-lista">
                {pedido.itens.map((item, i) => (
                  <li key={i}>{item.quantidade}x {item.nome}</li>
                ))}
              </ul>

              <div className="cozinha-botoes">
                {pedido.status === 'Recebido' && (
                  <button onClick={() => onAtualizarStatus(pedido.id, 'Em Preparo')}>
                    👨‍🍳 Iniciar Preparo
                  </button>
                )}
                {pedido.status === 'Em Preparo' && (
                  <button onClick={() => onAtualizarStatus(pedido.id, 'Pronto')}>
                    ✅ Marcar como Pronto
                  </button>
                )}
                {pedido.status === 'Pronto' && (
                  <button onClick={() => onAtualizarStatus(pedido.id, 'Saiu para Entrega')}>
                    🛵 Enviar para Entrega
                  </button>
                )}
              </div>
              
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Cozinha;