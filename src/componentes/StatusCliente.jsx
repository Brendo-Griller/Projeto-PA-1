import React from 'react';

function StatusCliente({ pedidos }) {
  return (
    <div>
      <h2>🛵 Status dos Seus Pedidos</h2>
      {pedidos.length === 0 ? (
        <p>Você ainda não realizou nenhum pedido.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {pedidos.map(pedido => (
            <div key={pedido.id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
              <h3>Pedido #{pedido.id}</h3>
              <p>Horário: {pedido.hora}</p>
              <h4>Status: <span style={{ color: 'orange' }}>{pedido.status}</span></h4>
              
              <ul>
                {pedido.itens.map((item, i) => (
                  <li key={i}>{item.quantidade}x {item.nome}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default StatusCliente;