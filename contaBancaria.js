function Depositar(saldoAtual, valor) {
  return saldoAtual + valor;
};

function Sacar(valor, saldoAtual) {
  return saldoAtual - valor;
};

function Transferir(saldoOrigem, saldoDestino, saldo){
    return {
        saldoOrigem: saldoOrigem - saldo,
        saldoDestino: saldoDestino + saldo,
  };
};

module.exports = { Depositar, Sacar, Transferir };


