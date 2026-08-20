import { useState, useEffect } from 'react';
import Header from './componentes/Header';
import Login from './componentes/Login';
import CardProd from './componentes/CardProd';
import Funcionario from './componentes/Funcionario';
import Calculadora from './componentes/Calculadora';
import Carrinho from './componentes/Carrinho';
import Pagamento from './componentes/Pagamento';
import Cozinha from './componentes/Cozinha'; // NOVO
import StatusCliente from './componentes/StatusCliente'; // NOVO
import './App.css';

function App() {
  // 1. Estado para controlar o Login
  const [isLogado, setIsLogado] = useState(false);

  // 2. Estado para controlar a tela atual:
  // Opções: 'cardapio', 'carrinho', 'pagamento', 'cozinha', 'statusCliente'
  const [telaAtual, setTelaAtual] = useState('cardapio');

  // 3. Estado da Lista Global de Pedidos (Persistido no Local Storage)
  const [pedidos, setPedidos] = useState(() => {
    const pedidosSalvos = localStorage.getItem('pedidosHamburgueria');
    return pedidosSalvos ? JSON.parse(pedidosSalvos) : [];
  });

  // Salva a lista de pedidos no navegador sempre que um pedido mudar/for criado
  useEffect(() => {
    localStorage.setItem('pedidosHamburgueria', JSON.stringify(pedidos));
  }, [pedidos]);

  // 4. Estado dos produtos com Local Storage (Persistência)
  const [produtos, setProdutos] = useState(() => {
    const dadosSalvos = localStorage.getItem('carrinhoHamburgueria');
    if (dadosSalvos) {
      return JSON.parse(dadosSalvos);
    }
    return [
      { id: 1, nome: "X-Burguer", valor: "R$ 25,90", categoria: "Lanche", count: 0, imagem: "/imagem/lanche-1.png" },
      { id: 2, nome: "X-Salada", valor: "R$ 25,90", categoria: "Lanche", count: 0, imagem: "imagem/lanche-2.avif" },
      { id: 3, nome: "X-Bacon-Duplo", valor: "R$ 33,90", categoria: "Lanche", count: 0, imagem: "imagem/X-Bacon-Duplo.jpg" },
      { id: 4, nome: "Batata-Pequena", valor: "R$ 12,00", categoria: "Fritas", count: 0, imagem: "imagem/Batata.png" },
      { id: 5, nome: "Coca-cola", valor: "R$ 6,00", categoria: "Bebida", count: 0, imagem: "imagem/refri.avif" },
      { id: 6, nome: "Fanta-laranja", valor: "R$ 6,00", categoria: "Bebida", count: 0, imagem: "imagem/Fanta-laranja.jpg" },
      { id: 7, nome: "Guarana", valor: "R$ 6,00", categoria: "Bebida", count: 0, imagem: "imagem/Guarana-Antarctica.png" },
      { id: 8, nome: "Sprite", valor: "R$ 6,00", categoria: "Bebida", count: 0, imagem: "imagem/Sprite.png" }
    ];
  });

  useEffect(() => {
    localStorage.setItem('carrinhoHamburgueria', JSON.stringify(produtos));
  }, [produtos]);

  // Função para alterar quantidade de produtos no cardápio
  const alterarQuantidade = (id, delta) => {
    setProdutos(produtos.map(prod => {
      if (prod.id === id) {
        const novoValor = prod.count + delta;
        return { ...prod, count: novoValor >= 0 ? novoValor : 0 };
      }
      return prod;
    }));
  };

  // Função para limpar as contagens dos produtos
  const limparPedido = () => {
    setProdutos(produtos.map(prod => ({ ...prod, count: 0 })));
  };

  // FUNÇÃO NOVA: Gera um novo pedido e adiciona na lista de pedidos
  const finalizarPedidoComSucesso = () => {
    const itensComprados = produtos
      .filter(p => p.count > 0)
      .map(p => ({
        id: p.id,
        nome: p.nome,
        quantidade: p.count,
        imagem: p.imagem
      }));

    if (itensComprados.length === 0) return;

    // Cria um objeto de pedido com ID único e hora
    const novoPedido = {
      id: Math.floor(1000 + Math.random() * 9000), // Ex: Pedido #4829
      hora: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      itens: itensComprados,
      status: 'Recebido' // Status inicial
    };

    // Adiciona o novo pedido no topo da lista
    setPedidos(pedidosAnteriores => [novoPedido, ...pedidosAnteriores]);
    
    // Limpa o carrinho e leva o cliente para a tela de Acompanhamento
    limparPedido();
    setTelaAtual('statusCliente');
  };

  // FUNÇÃO NOVA: Atualiza o status do pedido (chamada pela Cozinha)
  const atualizarStatusPedido = (idPedido, novoStatus) => {
    setPedidos(pedidosAnteriores =>
      pedidosAnteriores.map(pedido =>
        pedido.id === idPedido ? { ...pedido, status: novoStatus } : pedido
      )
    );
  };

  const totalItensCarrinho = produtos.reduce((total, prod) => total + prod.count, 0);

  return (
    <div className="app-container">
      <Header titulo="lanchonete" subtitulo="O melhor da Região" />

      <main className="main-content">
        {!isLogado && (
          <aside className="sidebar-login">
            <Login onEntrar={() => setIsLogado(true)} />
          </aside>
        )}

        <section className={`painel-pedidos ${isLogado ? 'tela-cheia' : ''}`}>
          <Funcionario nome="João" cargo="Atendente" />

          {/* MENUS DE NAVEGAÇÃO / ATALHOS */}
          <div className="menu-navegacao" style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <button 
              style={{ fontWeight: telaAtual === 'cardapio' ? 'bold' : 'normal' }}
              onClick={() => setTelaAtual('cardapio')}
            >
              🍔 Cardápio
            </button>
            <button 
              style={{ fontWeight: telaAtual === 'cozinha' ? 'bold' : 'normal' }}
              onClick={() => setTelaAtual('cozinha')}
            >
              👨‍🍳 Painel da Cozinha ({pedidos.filter(p => p.status !== 'Saiu para Entrega').length})
            </button>
            <button 
              style={{ fontWeight: telaAtual === 'statusCliente' ? 'bold' : 'normal' }}
              onClick={() => setTelaAtual('statusCliente')}
            >
              🛵 Meus Pedidos ({pedidos.length})
            </button>
          </div>

          {/* TELA 1: CARDÁPIO */}
          {telaAtual === 'cardapio' && (
            <div className="fade-in">
              <div className="produtos-grid">
                {produtos.map(prod => (
                  <CardProd
                    key={prod.id}
                    nome={prod.nome}
                    categoria={prod.categoria}
                    valor={prod.valor}
                    imagem={prod.imagem}
                    quantidade={prod.count}
                    onAdd={() => alterarQuantidade(prod.id, 1)}
                    onRemove={() => alterarQuantidade(prod.id, -1)}
                  />
                ))}
              </div>

              <div className="area-finalizar">
                <Calculadora
                  qtdXBurguer={produtos[0].count}
                  qtdSalada={produtos[1].count}
                  qtdRefri={produtos[4].count}
                />
                <div className="botoes-acao" style={{ display: 'flex', gap: '15px' }}>
                  <button className="btn-limpar" onClick={limparPedido}>Limpar Pedido</button>
                  <button className="btn-avancar" onClick={() => setTelaAtual('carrinho')}>
                    Ir para o Carrinho {totalItensCarrinho > 0 ? `(${totalItensCarrinho})` : ''}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TELA 2: CARRINHO */}
          {telaAtual === 'carrinho' && (
            <div className="fade-in">
              <Carrinho 
                produtos={produtos} 
                onVoltar={() => setTelaAtual('cardapio')} 
                onAvancar={() => setTelaAtual('pagamento')} 
              />
            </div>
          )}

          {/* TELA 3: PAGAMENTO */}
          {telaAtual === 'pagamento' && (
            <div className="fade-in">
              <Pagamento
                produtos={produtos}
                onVoltar={() => setTelaAtual('carrinho')}
                onFinalizar={finalizarPedidoComSucesso}
              />
            </div>
          )}

          {/* TELA 4: COZINHA (NOVO) */}
          {telaAtual === 'cozinha' && (
            <div className="fade-in">
              <Cozinha 
                pedidos={pedidos} 
                onAtualizarStatus={atualizarStatusPedido} 
              />
            </div>
          )}

          {/* TELA 5: ACOMPANHAMENTO CLIENTE (NOVO) */}
          {telaAtual === 'statusCliente' && (
            <div className="fade-in">
              <StatusCliente 
                pedidos={pedidos} 
              />
            </div>
          )}

        </section>
      </main>
    </div>
  );
}

export default App;