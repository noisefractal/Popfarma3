// __tests__/integration.test.js

// Mock de uma API fictícia
const api = {
  getUser: async (id) => {
    if (id === 1) {
      return { status: 200, data: { id: 1, nome: "João" } };
    }
    return { status: 404, data: null };
  },

  createUser: async (user) => {
    if (!user.nome) {
      return { status: 400, message: "Nome é obrigatório" };
    }
    return { status: 201, data: user };
  },
};

// Mock de um "banco de dados"
let bancoMock = [];

const salvarNoBanco = async (obj) => {
  bancoMock.push(obj);
  return true;
};

const buscarNoBanco = async () => bancoMock;

const limparBanco = async () => {
  bancoMock = [];
};

// ------------------------------
// Testes de Integração
// ------------------------------

describe("Testes de Integração", () => {
  beforeEach(async () => {
    await limparBanco();
  });

  test("Integração entre API e banco: salva usuário retornado pela API", async () => {
    const resposta = await api.getUser(1);
    expect(resposta.status).toBe(200);

    await salvarNoBanco(resposta.data);

    const dados = await buscarNoBanco();
    expect(dados.length).toBe(1);
    expect(dados[0].nome).toBe("João");
  });

  test("API retorna erro corretamente para usuário inexistente", async () => {
    const resposta = await api.getUser(999);
    expect(resposta.status).toBe(404);
  });

  test("Criação de usuário e salvamento integrado", async () => {
    const novo = { id: 10, nome: "Maria" };
    const resposta = await api.createUser(novo);

    expect(resposta.status).toBe(201);

    await salvarNoBanco(novo);

    const dados = await buscarNoBanco();
    expect(dados.length).toBe(1);
    expect(dados[0].nome).toBe("Maria");
  });

  test("Fluxo completo: criação -> API -> banco -> busca final", async () => {
    const user = { id: 2, nome: "Carlos" };

    const resposta = await api.createUser(user);
    expect(resposta.status).toBe(201);

    await salvarNoBanco(resposta.data);

    const dados = await buscarNoBanco();
    expect(dados[0].id).toBe(2);
  });

  test("Falha ao inserir usuário sem nome (validação integrada)", async () => {
    const resposta = await api.createUser({ id: 3 });

    expect(resposta.status).toBe(400);
    expect(resposta.message).toBe("Nome é obrigatório");
  });
});
