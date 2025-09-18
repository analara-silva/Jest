const {Depositar, Sacar, Transferir} = require('./contaBancaria');

// Exercício 1: Depósito simples
// Verifique se, ao depositar 100 em uma conta com saldo inicial 0, o saldo final é 100.
// 👉 Usar toBe.

test('Exercicio 1: Depóstio simples', () => {
    const saldo = Depositar(0, 100);
    expect(saldo).toBe(100);
});

// Exercício 2: Saque simples
// Teste se, ao sacar 50 de uma conta com saldo 200, o saldo final é 150.
// 👉 Usar toBe.

test('Exercicio 2: Saque simples', () => {
  const saldo = Sacar(50, 200);
  expect(saldo).toBe(150);
});

// Exercício 3: Transferência entre contas
// Simule a transferência de 100 de uma conta com 500 para outra com 200.
// Verifique se o saldo da primeira fica 400 e o da segunda fica 300.
// 👉 Usar toBe.

test('Exercício 3: Transferência entre contas', () => {
  const { saldoOrigem, saldoDestino } = Transferir(500, 200, 100);
  expect(saldoOrigem).toBe(400);
  expect(saldoDestino).toBe(300);
});

// Exercício 4: Saldo maior que um valor
// Verifique se, após depositar 1000 em uma conta, o saldo fica maior que 500.
// 👉 Usar toBeGreaterThan.

test('Exercício 4: Saldo maior que um valor', () => {
  const saldo = Depositar(0, 1000);
  expect(saldo).toBeGreaterThan(500);
});

// Exercício 5: Saldo mínimo exigido
// Teste se, após uma operação, o saldo da conta é maior ou igual a 50 (saldo mínimo exigido).
// 👉 Usar toBeGreaterThanOrEqual.

test('Exercício 5: Saldo mínimo exigido', () => {
  const saldoInicial = 100;
  const saldoFinal = Sacar(30, saldoInicial);
  expect(saldoFinal).toBeGreaterThanOrEqual(50);
});

// Exercício 6: Conta no limite
// Verifique se, após sacar quase todo o dinheiro, o saldo fica menor que 10.
// 👉 Usar toBeLessThan.

test('Exercício 6: Conta no limite', () => {
  const saldoInicial = 50;
  const saldoFinal = Sacar(45, saldoInicial); // sobra só 5
  expect(saldoFinal).toBeLessThan(10);
});

// Exercício 7: Conta zerada
// Simule uma operação onde o cliente retira exatamente o valor que tinha (saldo = 300, saque = 300).
// Verifique se o saldo final é menor ou igual a 0.
// 👉 Usar toBeLessThanOrEqual.

test('Exercício 7: Conta zerada', () => {
  const saldoInicial = 300;
  const saldoFinal = Sacar(300, saldoInicial); // fica zerado
  expect(saldoFinal).toBeLessThanOrEqual(0);
});

// Exercício 8: Correção de arredondamento em juros
// Se uma conta rende juros de 0.1 + 0.2, verifique se o resultado está próximo de 0.3.
// 👉 Usar toBeCloseTo.

test('Exercício 8: Correção de arredondamento em juros', () => {
  const juros = 0.1 + 0.2;
  expect(juros).toBeCloseTo(0.3);
});

// Exercício 9: Saldo negativo proibido
// Tente simular um saque maior que o saldo (ex.: saldo 100, saque 150).
// Verifique se o resultado final é menor que 0.
// 👉 Usar toBeLessThan.

test('Exercício 9: Saldo negativo proibido', () => {
  const saldoInicial = 100;
  const saldoFinal = Sacar(150, saldoInicial); // fica -50
  expect(saldoFinal).toBeLessThan(0);
});
