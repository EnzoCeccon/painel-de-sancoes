export interface Sanção {
  id: string;
  nome: string;
  órgão: string;
  processo: string;
  contrato: string;
  tipo: TipoSanção;
  valor: number | null;
  abrangência: Abrangência;
  situação: Situação;
  dataAplicação: string;
  dataVencimento: string;
  descrição: string;
}

export type TipoSanção = 'Multa' | 'Inabilitação' | 'Suspensão' | 'Advertência' | 'Embargo';

export type Abrangência = 'Federal' | 'Estadual' | 'Municipal' | 'Nacional';

export type Situação = 'Ativa' | 'Suspensa' | 'Cumprida' | 'Cancelada' | 'Inativa';

export interface Estatísticas {
  totalSanções: number;
  ativas: number;
  suspensas: number;
  cumpridas: number;
  inativas: number;
  valorTotal: number;
}

export interface Filtros {
  busca?: string;
  órgão?: string;
  tipo?: TipoSanção;
  situação?: Situação;
} 