ççimport React from 'react';
import './TelasPedidos.css'; // Crie esse arquivo para estilizar depois

function TelaCozinha({ pedidos, onAtualizarStatus }) {
  // Filtra para não mostrar na cozinha pedidos que já saíram para entrega
  const pedidosAtivos = pedidos.filter(
    pedido => pedido.status !== 'Saiu para Entrega' && pedido.status !== 'Entregue'
  );

  return (
    <div className="container-pedidos">
      <h2>Painel da Cozinha 👨‍🍳</h2>
      
      {pedidosAtivos.length === 0 ? (
        <p>Nenhum pedido na fila. Cozinha limpa!</p>
      ) : (
        <div className="grid-pedidos">
          {pedidosAtivos.map(pedido => (
            <div key={pedido.id} className="card-pedido-cozinha">
              <div className="cabecalho-pedido">
                <h3>Pedido #{pedido.id}</h3>
                <span className={`badge-status ${pedido.status.replace(/\s+/g, '').toLowerCase()}`}>
                  {pedido.status}
                </span>
              </div>

              <ul className="lista-itens-cozinha">
                {pedido.itens.map((item, index) => (
                  <li key={index}><strong>{item.quantidade}x</strong> {item.nome}</li>
                ))}
              </ul>

              <div className="botoes-status">
                {pedido.status === 'Recebido' && (
                  <button 
                    className="btn-preparo"
                    onClick={() => onAtualizarStatus(pedido.id, 'Em Preparo')}
                  >
                    Começar Preparo
                  </button>
                )}
                
                {pedido.status === 'Em Preparo' && (
                  <button 
                    className="btn-pronto"
                    onClick={() => onAtualizarStatus(pedido.id, 'Pronto')}
                  >
                    Marcar como Pronto
                  </button>
                )}

                {pedido.status === 'Pronto' && (
                  <button 
                    className="btn-entrega"
                    onClick={() => onAtualizarStatus(pedido.id, 'Saiu para Entrega')}
                  >
                    Despachar para Entrega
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

export default TelaCozinha;