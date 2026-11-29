import {
  CategoriaItem,
  ItemAchado,
  LocalRetirada,
  RegistroRetirada,
  UsuarioAdmin,
} from "@/types/sapif";

export const ITENS_MOCK: ItemAchado[] = [
  {
    id: "1",
    titulo: "Relógio de Pulso Analógico Preto",
    descricao: "Relógio analógico com mostrador branco e pulseira preta de nylon.",
    categoria: "Acessórios",
    localEncontrado: "Bloco A - Sala 08",
    localRetirada: "Recepção / Guarita Principal",
    dataEncontrado: "2026-11-25",
    imagemUrl: "https://images.pexels.com/photos/33524465/pexels-photo-33524465.jpeg",
    status: "DISPONIVEL",
  },
  {
    id: "2",
    titulo: "Kit de Réguas e Calculadora Científica",
    descricao: "Conjunto de esquadros transparentes, transferidor e calculadora azul.",
    categoria: "Material Escolar",
    localEncontrado: "Biblioteca - Mesa de Estudos 3",
    localRetirada: "Recepção / Guarita Principal",
    dataEncontrado: "2026-11-26",
    imagemUrl: "https://images.pexels.com/photos/8099514/pexels-photo-8099514.jpeg",
    status: "DISPONIVEL",
  },
  {
    id: "3",
    titulo: "Notebook Cinza",
    descricao: "Notebook encontrado ligado próximo às tomadas do corredor central.",
    categoria: "Eletrônicos",
    localEncontrado: "Corredor do Bloco B",
    localRetirada: "Coordenação de Turno",
    dataEncontrado: "2026-11-27",
    imagemUrl: "https://t4.ftcdn.net/jpg/02/82/75/31/240_F_282753146_V6ZHcruFiIauT4ecZyf9a2J066LD2K9N.jpg",
    status: "DISPONIVEL",
  },
  {
    id: "4",
    titulo: "Smartwatch Rosé",
    descricao: "Relógio inteligente com pulseira de silicone rosa claro.",
    categoria: "Eletrônicos",
    localEncontrado: "Quadra Poliesportiva",
    localRetirada: "Recepção / Guarita Principal",
    dataEncontrado: "2026-11-28",
    imagemUrl: "https://images.pexels.com/photos/31406903/pexels-photo-31406903.jpeg",
    status: "DISPONIVEL",
  },
  {
    id: "5",
    titulo: "Garrafa Térmica Inox",
    descricao: "Garrafa metálica prata com estampa frontal.",
    categoria: "Utensílios",
    localEncontrado: "Cantina",
    localRetirada: "Recepção / Guarita Principal",
    dataEncontrado: "2026-11-28",
    imagemUrl: "https://images.pexels.com/photos/11463477/pexels-photo-11463477.png",
    status: "DISPONIVEL",
  },
  {
    id: "6",
    titulo: "Chaveiro com Fita Verde",
    descricao: "Conjunto com três chaves residenciais e chaveiro de tecido.",
    categoria: "Chaves e Documentos",
    localEncontrado: "Estacionamento Interno",
    localRetirada: "Recepção / Guarita Principal",
    dataEncontrado: "2026-11-20",
    imagemUrl: "https://t3.ftcdn.net/jpg/02/98/00/02/240_F_298000277_BGQ5Xde9HKvc3aRji8PoBHWV14RDBxxC.jpg",
    status: "RETIRADO",
    dataRetirada: "2026-11-22",
  },
];

export const RETIRADAS_MOCK: RegistroRetirada[] = [
  {
    id: "ret-1",
    itemId: "6",
    nomeRetirante: "Lucas Ferreira",
    documento: "2026104589",
    telefone: "(67) 99999-0000",
    vinculo: "Aluno",
    observacoes: "Apresentou carteirinha estudantil e descreveu as chaves.",
    dataRetirada: "2026-11-22",
  },
];

export const USUARIOS_MOCK: UsuarioAdmin[] = [
  {
    id: "usr-1",
    nome: "Coordenação Geral (Master)",
    email: "master@sapif.edu.br",
    perfil: "MASTER",
    ativo: true,
    criadoEm: "2026-11-01",
  },
  {
    id: "usr-2",
    nome: "Guarita / Recepção",
    email: "recepcao@sapif.edu.br",
    perfil: "ADMIN",
    ativo: true,
    criadoEm: "2026-11-10",
  },
];
export const CATEGORIAS_MOCK: CategoriaItem[] = [
  { id: "cat-1", nome: "Acessórios" },
  { id: "cat-2", nome: "Chaves e Documentos" },
  { id: "cat-3", nome: "Eletrônicos" },
  { id: "cat-4", nome: "Material Escolar" },
  { id: "cat-5", nome: "Utensílios" },
  { id: "cat-6", nome: "Vestuário" },
];

export const LOCAIS_RETIRADA_MOCK: LocalRetirada[] = [
  {
    id: "loc-1",
    nome: "Recepção / Guarita Principal",
    descricao: "Entrada principal do campus",
  },
  {
    id: "loc-2",
    nome: "Coordenação de Turno",
    descricao: "Bloco Administrativo - Térreo",
  },
  {
    id: "loc-3",
    nome: "Biblioteca Central",
    descricao: "Balcão de atendimento",
  },
];