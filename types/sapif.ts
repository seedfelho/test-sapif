export type PerfilUsuario = "MASTER" | "ADMIN";

export type StatusItem = "DISPONIVEL" | "RETIRADO";

export interface ItemAchado {
  id: string;
  titulo: string;
  descricao: string;
  categoria: string;
  localEncontrado: string;
  localRetirada: string;
  dataEncontrado: string;
  imagemUrl: string;
  status: StatusItem;
  dataRetirada?: string;
}

export interface RegistroRetirada {
  id: string;
  itemId: string;
  nomeRetirante: string;
  documento: string;
  telefone: string;
  vinculo: "Aluno" | "Servidor" | "Terceirizado" | "Visitante";
  observacoes?: string;
  dataRetirada: string;
}

export interface UsuarioAdmin {
  id: string;
  nome: string;
  email: string;
  perfil: PerfilUsuario;
  ativo: boolean;
  criadoEm: string;
}

export interface CategoriaItem {
  id: string;
  nome: string;
}

export interface LocalRetirada {
  id: string;
  nome: string;
  descricao?: string;
}