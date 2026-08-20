import { useState } from 'react';
import './CardProd.css';

function CardProd({ nome, valor, imagem, quantidade, onAdd, onRemove, categoria,}) {
  
  // Função exclusiva para o novo botão de adicionar
  const handleAdicionarAoCarrinho = () => {
    if (quantidade === 0) {
      alert("Selecione ao menos 1 item no botão + antes de adicionar!");
      return;
    }
    // Como a quantidade já foi escolhida no +, usamos ela direto no alerta
    alert(`${quantidade} ${nome} adicionado ao carrinho`);
  };

  return (
    <div className="card-prod">
      <h3>{nome}</h3>
      <p>{valor}</p>
      <p>{categoria}</p>
      
      {/* Container da imagem do produto */}
      <div className="container-img-prod">
        <img src={imagem} alt={nome} className="img-produto" />
      </div>

      {/* Botões de controle integrados no card */}
      <div className="contador-inline">
        <button className="btn-circulo btn-light" onClick={onRemove}>-</button>
        <span className="quantidade">{quantidade}</span>
        {/* O botão + volta a apenas alterar o número, sem disparar alerta */}
        <button className="btn-circulo btn-dark" onClick={onAdd}>+</button>
      </div>

      {/* NOVO BOTÃO: Fica abaixo do contador e dispara o alerta */}
      <button className="btn-adicionar" onClick={handleAdicionarAoCarrinho}>
        Adicionar ao Carrinho
      </button>

    </div>
  );
}

export default CardProd;