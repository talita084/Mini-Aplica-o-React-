function SaudacaoComBotao() {
function dizerOla(nome) {
alert(`Olá, ${nome}!`)
}
return (
<div>
<button onClick={() => dizerOla("Ana")}>Cumprimentar Ana</button>
<button onClick={() => dizerOla("João")}>Cumprimentar João</button>
</div>
)
}
export default SaudacaoComBotao