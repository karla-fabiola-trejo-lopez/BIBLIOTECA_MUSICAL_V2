import { sumArray, countWords, findMax, isDivisible } from "../functions";

describe("sumArray", () => {
  it("suma todos los números del arreglo", () => {
    expect(sumArray([1, 2, 3, 4])).toBe(10);
  });

  it("devuelve 0 cuando el arreglo está vacío", () => {
    expect(sumArray([])).toBe(0);
  });

  it("maneja números negativos", () => {
    expect(sumArray([-1, -2, -3])).toBe(-6);
  });
});

describe("countWords", () => {
  it("cuenta las palabras de una cadena", () => {
    expect(countWords("hola mundo desde jest")).toBe(4);
  });

  it("devuelve 0 para una cadena vacía", () => {
    expect(countWords("")).toBe(0);
  });

  it("devuelve 0 para null o undefined", () => {
    expect(countWords(null)).toBe(0);
    expect(countWords(undefined)).toBe(0);
  });

  it("ignora espacios repetidos", () => {
    expect(countWords("hola    mundo")).toBe(2);
  });
});

describe("findMax", () => {
  it("devuelve el número más grande del arreglo", () => {
    expect(findMax([3, 9, 2, 7])).toBe(9);
  });

  it("devuelve null cuando el arreglo está vacío", () => {
    expect(findMax([])).toBeNull();
  });

  it("maneja números negativos", () => {
    expect(findMax([-5, -1, -10])).toBe(-1);
  });
});

describe("isDivisible", () => {
  it("devuelve true cuando el número es divisible", () => {
    expect(isDivisible(10, 2)).toBe(true);
  });

  it("devuelve false cuando el número no es divisible", () => {
    expect(isDivisible(10, 3)).toBe(false);
  });

  it("devuelve un mensaje cuando el divisor es cero", () => {
    expect(isDivisible(10, 0)).toBe("No se puede dividir entre cero");
  });
});
