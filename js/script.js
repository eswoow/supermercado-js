function calcValor() {
    let produto = document.getElementById("produto").value;
    let preco = document.getElementById("precoRS").value;
    let textResultado = document.getElementById("textResultado");
    let valor50porcecnto = preco * 0.5;
    let valor2produtos = preco * 2;
    let valorFinal = valor50porcecnto + valor2produtos;
    
    textResultado.innerHTML = `${produto} - Promoção: Leve 3 por R$ ${valorFinal.toFixed(2)} <br><br> O 3º produto custa apenas R$: ${valor50porcecnto.toFixed(2)}`;
}