const relogio = document.querySelector(".relogio");
function mostrarHoraAtual() {
        const data =  new Date();
        const hora = data.getHours();
        const minuto = data.getMinutes();
        const segundo = data.getSeconds();
        relogio.innerHTML = hora + ":" + minuto + ":" + segundo; 
        
}
mostrarHoraAtual();
 setInterval(() => {
        mostrarHoraAtual();
 }, 1000);

 //var nome ="10"
//let nome = 10 
//const= não permite altera o valor
