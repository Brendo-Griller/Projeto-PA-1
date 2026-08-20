import { useState } from 'react';
import './Login.css';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [mostrarDica, setMostrarDica] = useState(false); // Ativa o painel de usuários

  function entrar() {
    if (usuario === "admin" && senha === "123") {
      localStorage.setItem("usuario", usuario);
      localStorage.setItem("perfil", "cozinha");
      navigate("/pedido");
    } 
    else if (usuario === "cliente" && senha === "123") {
      localStorage.setItem("usuario", usuario);
      localStorage.setItem("perfil", "cliente");
      navigate("/home");
    } 
    else {
      setMensagem("Usuário ou senha inválidos.");
    }
  }

  // Preenche os campos automaticamente ao clicar na dica
  function preencherCampos(user, pass) {
    setUsuario(user);
    setSenha(pass);
  }

  return (
    <>
      <section className="login-container">
        <h2>Login</h2>
        
        <input 
          type="text" 
          placeholder="Usuário" 
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
        />
        
        <input 
          type="password" 
          placeholder="Senha" 
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        
        <button onClick={entrar}>Enviar</button>
        
        <p>{mensagem}</p>
        
        <p>Esqueceu a senha?</p>

        {/* Botão interativo */}
        <button 
          type="button" 
          className="btn-dica" 
          onClick={() => setMostrarDica(!mostrarDica)}
        >
          {mostrarDica ? "Ocultar Usuários" : "Ver Usuários e Senhas"}
        </button>

        {/* Painel que aparece ao clicar */}
        {mostrarDica && (
          <div className="credenciais-box">
            <h4>Clique para preencher:</h4>
            <div className="credencial-item" onClick={() => preencherCampos('admin', '123')}>
              <strong>Cozinha:</strong> admin / 123
            </div>
            <div className="credencial-item" onClick={() => preencherCampos('cliente', '123')}>
              <strong>Cliente:</strong> cliente / 123
            </div>
          </div>
        )}
      </section>
    </>
  );
}

export default Login;
