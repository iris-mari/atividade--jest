const sum = require('./sum');

describe('Função sum', () => {
  test('soma 1 + 2 e retorna 3', () => {
    expect(sum(1, 2)).toBe(3);
  });

  test('soma números negativos corretamente', () => {
    expect(sum(-5, -7)).toBe(-12);
  });

  test('lança erro se algum parâmetro não for número', () => {
    expect(() => sum(1, '2')).toThrow('Os parâmetros devem ser números.');
  });

  test('soma com zero corretamente', () => {
    expect(sum(0, 5)).toBe(5);
  });

  test('soma números com ponto flutuante', () => {
    expect(sum(1.5, 2.5)).toBe(4);
  });

  test('soma números grandes corretamente', () => {
    expect(sum(1000, 2000)).toBe(3000);
  });
});