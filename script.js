
document.getElementById('saque').addEventListener('click', function() {
    
    const valorInput = document.getElementById('inputN').value;
    let valor = parseInt(valorInput);

    if (isNaN(valor) || valor <= 0) {
        alert('Digite um valor válido maior que zero!');
        return;
    }

    const notas = [50, 20, 10, 1];
    const resultados = {};

    for (let i = 0; i < notas.length; i++) {
        resultados[notas[i]] = Math.floor(valor / notas[i]);
        valor = valor % notas[i];
    }


    
    document.getElementById('nota50').innerText = `50 BIRU BIRU: ${resultados[50]}`;
    document.getElementById('nota20').innerText = `20 BIRU BIRU: ${resultados[20]}`;
    document.getElementById('nota10').innerText = `10 BIRU BIRU: ${resultados[10]}`;
    document.getElementById('nota1').innerText = `1 BIRU BIRU: ${resultados[1]}`;
});