import Papa from 'papaparse';
import { Sanção } from '../types/sancoes';

export interface CSVSanção {
  id: string;
  nome: string;
  orgao: string;
  processo: string;
  contrato: string;
  tipo: string;
  valor: string;
  abrangencia: string;
  situacao: string;
  dataAplicacao: string;
  dataVencimento: string;
  descricao: string;
}

export class CSVService {
  static parseCSV(file: File): Promise<Sanção[]> {
    return new Promise((resolve, reject) => {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          try {
            const sancoes = results.data.map((row: any) => 
              this.mapCSVRowToSanção(row)
            ).filter((sanção): sanção is Sanção => sanção !== null);
            resolve(sancoes);
          } catch (error) {
            reject(error);
          }
        },
        error: (error) => {
          reject(error);
        }
      });
    });
  }

  static mapCSVRowToSanção(row: any): Sanção | null {
    try {
      console.log('Mapeando linha CSV:', row);
      
      // Mapeia diferentes possíveis nomes de colunas (incluindo acentos)
      const nome = row['Nome/Empresa'] || row.nome || row.empresa || row.razao_social || '';
      const orgao = row['Órgão'] || row.orgao || row.órgão || row.agencia || '';
      const processo = row['Processo'] || row.processo || row.numero_processo || '';
      const contrato = row['Contrato'] || row.contrato || row.numero_contrato || '';
      const tipo = row['Tipo'] || row.tipo || row.tipo_sancao || '';
      const valor = row['Valor'] || row.valor || row.valor_multa || '0';
      const abrangencia = row['Abrangência'] || row.abrangencia || row.abrangência || row.esfera || '';
      const situacao = row['Situação'] || row.situacao || row.situação || row.status || '';
      const dataAplicacao = row['Data de Aplicação'] || row.dataAplicacao || row.data_aplicacao || row.data || '';
      const dataVencimento = row['Data de Vencimento'] || row.dataVencimento || row.data_vencimento || '';
      const descricao = row['Descrição'] || row.descricao || row.descrição || row.motivo || '';

      // Converte valor para número
      const valorNumerico = this.parseValor(valor);

      // Normaliza tipos e situações
      const tipoNormalizado = this.normalizarTipo(tipo);
      const situacaoNormalizada = this.normalizarSituacao(situacao);

      return {
        id: row.id || Math.random().toString(36).substr(2, 9),
        nome,
        órgão: orgao,
        processo,
        contrato,
        tipo: tipoNormalizado,
        valor: valorNumerico,
        abrangência: this.normalizarAbrangencia(abrangencia),
        situação: situacaoNormalizada,
        dataAplicação: dataAplicacao,
        dataVencimento: dataVencimento,
        descrição: descricao
      };
    } catch (error) {
      console.error('Erro ao mapear linha CSV:', error, row);
      return null;
    }
  }

  static parseValor(valor: string): number | null {
    if (!valor || valor === 'N/A' || valor === '') return null;
    
    // Remove caracteres não numéricos exceto vírgula e ponto
    const valorLimpo = valor.replace(/[^\d,.-]/g, '');
    
    // Converte vírgula para ponto se necessário
    const valorComPonto = valorLimpo.replace(',', '.');
    
    const numero = parseFloat(valorComPonto);
    return isNaN(numero) ? null : numero;
  }

  static normalizarTipo(tipo: string): 'Multa' | 'Inabilitação' | 'Suspensão' | 'Advertência' | 'Embargo' {
    const tipoLower = tipo.toLowerCase();
    
    if (tipoLower.includes('multa')) return 'Multa';
    if (tipoLower.includes('inabilita')) return 'Inabilitação';
    if (tipoLower.includes('suspens')) return 'Suspensão';
    if (tipoLower.includes('advert')) return 'Advertência';
    if (tipoLower.includes('embargo')) return 'Embargo';
    
    return 'Multa'; // Padrão
  }

  static normalizarSituacao(situacao: string): 'Ativa' | 'Suspensa' | 'Cumprida' | 'Cancelada' | 'Inativa' {
    const situacaoLower = situacao.toLowerCase();
    
    if (situacaoLower.includes('ativa') || situacaoLower.includes('vigente')) return 'Ativa';
    if (situacaoLower.includes('suspensa') || situacaoLower.includes('suspenso')) return 'Suspensa';
    if (situacaoLower.includes('cumprida') || situacaoLower.includes('paga')) return 'Cumprida';
    if (situacaoLower.includes('cancelada') || situacaoLower.includes('anulada')) return 'Cancelada';
    if (situacaoLower.includes('inativa')) return 'Inativa';
    
    return 'Ativa'; // Padrão
  }

  static normalizarAbrangencia(abrangencia: string): 'Federal' | 'Estadual' | 'Municipal' | 'Nacional' {
    const abrangenciaLower = abrangencia.toLowerCase();
    
    if (abrangenciaLower.includes('federal')) return 'Federal';
    if (abrangenciaLower.includes('estadual')) return 'Estadual';
    if (abrangenciaLower.includes('municipal')) return 'Municipal';
    if (abrangenciaLower.includes('nacional')) return 'Nacional';
    
    return 'Federal'; // Padrão
  }

  static exportToCSV(sancoes: Sanção[]): void {
    const csvData = sancoes.map(sanção => ({
      id: sanção.id,
      nome: sanção.nome,
      orgao: sanção.órgão,
      processo: sanção.processo,
      contrato: sanção.contrato,
      tipo: sanção.tipo,
      valor: sanção.valor || 'N/A',
      abrangencia: sanção.abrangência,
      situacao: sanção.situação,
      dataAplicacao: sanção.dataAplicação,
      dataVencimento: sanção.dataVencimento,
      descricao: sanção.descrição
    }));

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `sancoes_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }
} 