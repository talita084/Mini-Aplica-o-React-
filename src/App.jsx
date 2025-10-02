import './App.css'
import Mensagem from './components/Mensagem'
import ListaAlunos from './components/ListaAlunos'
import Botao from './components/Botao'
import Saudacao from './components/Saudacao'
import CartaoPerfil from './components/CartaoPerfil'
import Alerta from './components/Alerta'
import Condicional from './components/Condicional'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {
return (
<>
<div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      
      {/* Div exclusiva para o Header */}
      <div>
        <Header title="Meu App React" />
      </div>

      {/* Conteúdo principal */}
      <div>
        <p>Olá, sejam bem vindos! Me chamo Talita Almeida.</p>
        <p> Esse é uma Mini Aplicação React com Versionamento no GitHub.
        </p>
      </div>

      {/* Div exclusiva para o Footer */}
      <div>
        <Footer disciplina="Frontend e Framework" curso="ADS - UniNassau" />
      </div>
    </div>

<div>
<h1></h1>
<ListaAlunos />
</div>

<div>
<h1>Eventos no React</h1>
<Botao />
</div>

<div>
<Saudacao nome="Ana" />
<Saudacao nome="João" />
<Saudacao nome="Carlos" />
</div>

<div>
<Mensagem nome="Ana" curso="ADS" />
<Mensagem nome="João" curso="Engenharia de Software" />
<Mensagem nome="Maria" curso="Sistemas para Internet" />
</div>

<div>
<CartaoPerfil nome="Maria" curso="ADS" idade={20} />
<CartaoPerfil nome="José" curso="Engenharia" idade={25} />
<CartaoPerfil nome="Ana" curso="Design" idade={22} />
</div>



<div>
<Alerta tipo="sucesso" />
<Alerta tipo="erro" />
<Alerta tipo="aviso" />
</div>



</>
)
}


export default App