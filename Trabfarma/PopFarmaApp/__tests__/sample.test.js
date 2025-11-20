test("soma simples", () => {
  expect(1 + 1).toBe(2);
});
// __tests__/sample.test.js

// Funções de exemplo para testar
const somar = (a, b) => a + b;
const ehEmailValido = (email) => /\S+@\S+\.\S+/.test(email);
const inverterString = (str) => str.split("").reverse().join("");
const contarPalavras = (str) => str.trim().split(/\s+/).length;

const usuario = {
  nome: "João",
  idade: 25,
};

const atualizarIdade = (obj, novaIdade) => {
  return { ...obj, idade: novaIdade };
};

const loginMock = async (user, pass) => {
  if (user === "admin" && pass === "123") {
    return { status: "ok" };
  }
  throw new Error("Credenciais inválidas");
};

// ---- Testes ---- //

describe("Testes Unitários", () => {
  test("Soma dois números corretamente", () => {
    expect(somar(2, 3)).toBe(5);
  });

  test("Valida email corretamente", () => {
    expect(ehEmailValido("teste@email.com")).toBe(true);
    expect(ehEmailValido("email_invalido")).toBe(false);
  });

  test("Inverte string corretamente", () => {
    expect(inverterString("abc")).toBe("cba");
  });

  test("Conta palavras corretamente", () => {
    expect(contarPalavras("Olá mundo")).toBe(2);
  });

  test("Verifica idade inicial do usuário", () => {
    expect(usuario.idade).toBe(25);
  });

  test("Atualiza idade do usuário", () => {
    const atualizado = atualizarIdade(usuario, 30);
    expect(atualizado.idade).toBe(30);
  });

  test("Falha ao inverter string vazia", () => {
    expect(inverterString("")).toBe("");
  });

  test("Soma números negativos", () => {
    expect(somar(-5, -10)).toBe(-15);
  });

  test("Login com credenciais corretas", async () => {
    const resposta = await loginMock("admin", "123");
    expect(resposta.status).toBe("ok");
  });

  test("Login com credenciais erradas deve falhar", async () => {
    await expect(loginMock("user", "wrong")).rejects.toThrow(
      "Credenciais inválidas"
    );
  });
});
