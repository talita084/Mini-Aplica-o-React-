import { useState } from 'react'

function ListaAlunos() {
const [alunos, setAlunos] = useState(["Ana"
,
"João"])
const [novoAluno, setNovoAluno] = useState("")

const adicionarAluno = () => {
if (novoAluno.trim() === "") return
setAlunos([...alunos, novoAluno])
setNovoAluno("")
}
return (
<div>
<h2>Lista de Alunos</h2>
<input
type="text"
placeholder="Digite o nome"
value={novoAluno}
onChange={(e) => setNovoAluno(e.target.value)}
/>
<button onClick={adicionarAluno}>Adicionar</button>

<ul>
{alunos.map((aluno, index) => (
<li key={index}>{aluno}</li>
))}
</ul>
</div>
)
}
export default ListaAlunos