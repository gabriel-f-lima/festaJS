alert("Bem-vindo ao calculador de custos para festas!")

const convidadosAdultos = parseInt(prompt("Digite o número de convidados adultos: "))
const convidadosCriancas = parseInt(prompt("Digite o número de convidados crianças: "))
const horasFesta = parseInt(prompt("Digite a duração da festa em horas: "))

const salgadinhos = 0.489 //unidade
const docinhos = 2.145 //unidade
const refrigerante2L = 8.99 //unidade
const coposPessoa = 0.649 
const pratoPessoa = 0.998
const kitGarfoFaca = 1.598

// Valores que serão divididos entre os convidados adultos
const mesaCadeira = 4.497

const karaoke = 13.995 // valor por hora
const espacoFesta = 239.99 // valor por hora

const totalSalgadinhos = (salgadinhos * 18) * (convidadosAdultos + convidadosCriancas)
const totalDocinhos = (docinhos * 6) * (convidadosAdultos + convidadosCriancas)
const totalRefrigerante = refrigerante2L * (convidadosAdultos + convidadosCriancas) / 2
const totalCopos = coposPessoa * (convidadosAdultos + convidadosCriancas)
const totalPratos = pratoPessoa * (convidadosAdultos + convidadosCriancas)
const totalKitGarfoFaca = kitGarfoFaca *  (convidadosAdultos + convidadosCriancas)

const totalConvidados = convidadosAdultos + convidadosCriancas

const totalMesaCadeira = (totalConvidados / 4) * mesaCadeira
const totalKaraoke = karaoke * horasFesta
const totalEspacoFesta = espacoFesta * horasFesta

const custoporAdulto = (totalKaraoke / convidadosAdultos) + (totalEspacoFesta / convidadosAdultos) + (totalMesaCadeira / convidadosAdultos)

const custoTotal = totalSalgadinhos + totalDocinhos + totalRefrigerante + totalCopos + totalPratos + totalKitGarfoFaca

alert (`O custo da festa por adulto é de R$ ${custoporAdulto.toFixed(2)}
O custo total do organizador da festa é de R$ ${custoTotal.toFixed(2)}`)