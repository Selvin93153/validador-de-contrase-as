import { validarPassword } from "./validadorPassword";

describe("Pruebas de validación de contraseñas con letras y números", () => {
  test("C1: Vacía", () => {
    expect(validarPassword("")).toBe("Inválida: contraseña vacía");
  });

  test("C2: Muy corta (<6)", () => {
    expect(validarPassword("a1b")).toBe("Rechazada: muy corta");
  });

  test("C3: Muy larga (>12)", () => {
    expect(validarPassword("abc1234567890")).toBe("Rechazada: muy larga");
  });

  test("C4: Longitud válida sin número", () => {
    expect(validarPassword("abcdef")).toBe("Rechazada: debe contener letras y números");
  });

  test("C5: Longitud válida sin letra", () => {
    expect(validarPassword("123456")).toBe("Rechazada: debe contener letras y números");
  });

  test("C6: Longitud válida con letras y números", () => {
    expect(validarPassword("abc123")).toBe("Aceptada");
  });

  // Valores frontera
  test("Longitud = 5 → muy corta", () => {
    expect(validarPassword("ab12c")).toBe("Rechazada: muy corta");
  });

  test("Longitud = 6 → válida si cumple requisitos", () => {
    expect(validarPassword("ab123c")).toBe("Aceptada");
  });

  test("Longitud = 12 → válida si cumple requisitos", () => {
    expect(validarPassword("abc123abc123")).toBe("Aceptada");
  });

  test("Longitud = 12 pero sin número → rechazada", () => {
    expect(validarPassword("abcdefghijkl")).toBe("Rechazada: debe contener letras y números");
  });
});
