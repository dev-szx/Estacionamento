class Estacionamento {

    constructor(valor){
        this.valor = valor;
    }

    calcular(){

        if(this.valor < 1){
            return {
                erro: true,
                mensagem: "Valor insuficiente!"
            };
        }

        if(this.valor >= 3){
            return {
                erro: false,
                tempo:120,
                troco:this.valor-3
            };
        }

        if(this.valor >= 1.75){
            return {
                erro:false,
                tempo:60,
                troco:this.valor-1.75
            };
        }

        return {
            erro:false,
            tempo:30,
            troco:this.valor-1
        };

    }

}

const botao = document.getElementById("calcular");

botao.addEventListener("click", function(){

    const valor = parseFloat(document.getElementById("valor").value);

    if(isNaN(valor)){
        document.getElementById("resultado").innerHTML =
        "<p>Digite um valor válido.</p>";
        return;
    }

    const estacionamento = new Estacionamento(valor);

    const resultado = estacionamento.calcular();

    if(resultado.erro){
        document.getElementById("resultado").innerHTML =
        `<p style="color:red;">${resultado.mensagem}</p>`;
    }else{

        let texto = `<p>Tempo: <strong>${resultado.tempo} minutos</strong></p>`;

        if(resultado.troco > 0){
            texto += `<p>Troco: <strong>R$ ${resultado.troco.toFixed(2)}</strong></p>`;
        }

        document.getElementById("resultado").innerHTML = texto;
    }

});