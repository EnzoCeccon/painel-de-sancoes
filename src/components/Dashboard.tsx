import React, { useState, useMemo, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Avatar,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Search as SearchIcon,
  BarChart as BarChartIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  AttachMoney as MoneyIcon,
  Gavel as GavelIcon,
  Block as BlockIcon,
  Pause as PauseIcon,
  GetApp as DownloadIcon,
} from '@mui/icons-material';
import { mockSancoes } from '../data/mockSancoes';
import { Sanção, Estatísticas, Filtros, TipoSanção, Situação } from '../types/sancoes';
import { CSVService } from '../services/csvService';

const Dashboard: React.FC = () => {
  const [filtros, setFiltros] = useState<Filtros>({});
  const [sancoes, setSancoes] = useState<Sanção[]>(mockSancoes);
  // const [error, setError] = useState<string>('');
  const [showError, setShowError] = useState(false);

  // Filtrar sanções baseado nos filtros aplicados
  const sancoesFiltradas = useMemo(() => {
    return sancoes.filter(sanção => {
      if (filtros.busca) {
        const busca = filtros.busca.toLowerCase();
        if (!sanção.nome.toLowerCase().includes(busca) &&
            !sanção.órgão.toLowerCase().includes(busca) &&
            !sanção.processo.toLowerCase().includes(busca)) {
          return false;
        }
      }
      if (filtros.órgão && sanção.órgão !== filtros.órgão) {
        return false;
      }
      if (filtros.tipo && sanção.tipo !== filtros.tipo) {
        return false;
      }
      if (filtros.situação && sanção.situação !== filtros.situação) {
        return false;
      }
      return true;
    });
  }, [sancoes, filtros]);

  // Calcular estatísticas
  const estatisticas: Estatísticas = useMemo(() => {
    const totalSanções = sancoesFiltradas.length;
    const ativas = sancoesFiltradas.filter(s => s.situação === 'Ativa').length;
    const suspensas = sancoesFiltradas.filter(s => s.situação === 'Suspensa').length;
    const cumpridas = sancoesFiltradas.filter(s => s.situação === 'Cumprida').length;
    const inativas = sancoesFiltradas.filter(s => s.situação === 'Inativa').length;
    const valorTotal = sancoesFiltradas.reduce((acc, sanção) => acc + (sanção.valor || 0), 0);

    return {
      totalSanções,
      ativas,
      suspensas,
      cumpridas,
      inativas,
      valorTotal
    };
  }, [sancoesFiltradas]);

  function getIconeTipo(tipo: TipoSanção) {
    switch (tipo) {
      case 'Multa':
        return <MoneyIcon sx={{ color: '#2e7d32' }} />;
      case 'Inabilitação':
        return <BlockIcon sx={{ color: '#d32f2f' }} />;
      case 'Suspensão':
        return <PauseIcon sx={{ color: '#ed6c02' }} />;
      case 'Advertência':
        return <WarningIcon sx={{ color: '#1976d2' }} />;
      case 'Embargo':
        return <GavelIcon sx={{ color: '#9c27b0' }} />;
      default:
        return null;
    }
  }

  function getIconeSituação(situação: Situação) {
    switch (situação) {
      case 'Ativa':
        return <WarningIcon sx={{ color: '#d32f2f' }} />;
      case 'Suspensa':
        return <ScheduleIcon sx={{ color: '#ed6c02' }} />;
      case 'Cumprida':
        return <CheckCircleIcon sx={{ color: '#2e7d32' }} />;
      case 'Cancelada':
        return <BlockIcon sx={{ color: '#666' }} />;
      case 'Inativa':
        return <BlockIcon sx={{ color: '#666' }} />;
      default:
        return null;
    }
  }

  function formatarMoeda(valor: number | null): string {
    if (valor === null) return 'N/A';
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor);
  }

  function getIniciais(nome: string): string {
    return nome
      .split(' ')
      .map(palavra => palavra[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  function getCorOrgao(orgao: string): string {
    const cores: { [key: string]: string } = {
      'TCU': '#1976d2',
      'CGU': '#1976d2',
      'ANATEL': '#1976d2',
      'ANTT': '#1976d2',
      'CREA': '#1976d2',
      'ANVISA': '#1976d2',
      'ANEEL': '#1976d2',
      'DNPM': '#1976d2',
      'BACEN': '#1976d2',
      'IBAMA': '#1976d2',
      'PROCON': '#1976d2',
    };
    return cores[orgao] || '#666';
  }

  // Funções de callback para carregamento de dados (não utilizadas atualmente)
  // const handleDataLoaded = (novasSancoes: Sanção[]) => {
  //   setSancoes(novasSancoes);
  // };

  // const handleError = (errorMessage: string) => {
  //   setError(errorMessage);
  //   setShowError(true);
  // };

  const handleExportCSV = () => {
    CSVService.exportToCSV(sancoesFiltradas);
  };

  const handleCloseError = () => {
    setShowError(false);
  };

  // Carrega o arquivo CSV automaticamente ao iniciar
  useEffect(() => {
    const loadCSVData = async () => {
      try {
        console.log('Tentando carregar arquivo CSV...');
        const response = await fetch('/sancoes.csv');
        console.log('Response status:', response.status);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const csvText = await response.text();
        console.log('CSV carregado, tamanho:', csvText.length, 'caracteres');
        console.log('Primeiras linhas do CSV:', csvText.substring(0, 200));
        
        const blob = new Blob([csvText], { type: 'text/csv' });
        const file = new File([blob], 'sancoes.csv', { type: 'text/csv' });
        const sancoes = await CSVService.parseCSV(file);
        console.log('Sanções parseadas:', sancoes.length, 'registros');
        console.log('Primeira sanção:', sancoes[0]);
        
        setSancoes(sancoes);
      } catch (error) {
        console.error('Erro ao carregar CSV, usando dados mock:', error);
        // Se não conseguir carregar o CSV, usa os dados mock
        setSancoes(mockSancoes);
      }
    };

    loadCSVData();
  }, []);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 3 }}>
      <Container maxWidth="xl">
        {/* Banner Oficial - Controladoria Geral do Estado de Roraima */}
        <Box sx={{ 
          background: 'linear-gradient(90deg, #FFD700 0%, #FFFFFF 50%, #228B22 100%)',
          border: '1px solid #ddd',
          borderRadius: '8px',
          mb: 4,
          overflow: 'hidden'
        }}>
          {/* Faixas do Banner */}
          <Box sx={{ 
            height: '8px',
            background: 'linear-gradient(90deg, #FFD700 0%, #FFFFFF 50%, #228B22 100%)'
          }} />
          
          {/* Conteúdo do Banner */}
          <Box sx={{ 
            p: 3,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 2
          }}>
            {/* Logo e Texto da Controladoria */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ 
                width: 60,
                height: 60,
                background: 'linear-gradient(135deg, #228B22, #32CD32)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '3px solid #FFD700'
              }}>
                <Typography sx={{ color: 'white', fontWeight: 'bold', fontSize: '12px', textAlign: 'center' }}>
                  CGE
                </Typography>
              </Box>
              <Box>
                <Typography variant="h4" sx={{ 
                  color: '#000',
                  fontWeight: 'bold',
                  fontSize: { xs: '1.5rem', md: '2rem' },
                  mb: 0.5
                }}>
                  TRANSPARÊNCIA
                </Typography>
                <Typography variant="body1" sx={{ 
                  color: '#000',
                  fontSize: { xs: '0.8rem', md: '1rem' },
                  fontWeight: '500'
                }}>
                  CONTROLADORIA GERAL DO ESTADO DE RORAIMA
                </Typography>
              </Box>
            </Box>

            {/* Informações do Painel */}
            <Box sx={{ textAlign: 'right' }}>
              <Typography variant="h4" sx={{ 
                color: '#1976d2',
                fontWeight: 'bold',
                fontSize: { xs: '1.2rem', md: '1.5rem' },
                mb: 0.5
              }}>
                Painel de Sanções - Roraima
              </Typography>
              <Typography variant="body2" sx={{ 
                color: '#666',
                fontSize: { xs: '0.7rem', md: '0.9rem' },
                mb: 0.5
              }}>
                Sistema de Controle e Monitoramento de Sanções Administrativas
              </Typography>
              <Typography variant="caption" sx={{ 
                color: '#000',
                fontSize: { xs: '0.6rem', md: '0.8rem' },
                fontWeight: '500'
              }}>
                Última Atualização: 09/2025
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Cards de Estatísticas */}
        <Grid container spacing={2} sx={{ mb: 4 }}>
          <Grid item xs={6} sm={4} md={2.4}>
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <BarChartIcon sx={{ fontSize: 32, color: 'primary.main', mb: 1 }} />
                <Typography color="text.secondary" gutterBottom variant="body2">
                  Total de Sanções
                </Typography>
                <Typography variant="h5" component="div" sx={{ fontWeight: 'bold' }}>
                  {estatisticas.totalSanções}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={4} md={2.4}>
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <WarningIcon sx={{ fontSize: 32, color: 'error.main', mb: 1 }} />
                <Typography color="text.secondary" gutterBottom variant="body2">
                  Ativas
                </Typography>
                <Typography variant="h5" component="div" sx={{ fontWeight: 'bold', color: 'error.main' }}>
                  {estatisticas.ativas}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={4} md={2.4}>
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <ScheduleIcon sx={{ fontSize: 32, color: 'warning.main', mb: 1 }} />
                <Typography color="text.secondary" gutterBottom variant="body2">
                  Suspensas
                </Typography>
                <Typography variant="h5" component="div" sx={{ fontWeight: 'bold', color: 'warning.main' }}>
                  {estatisticas.suspensas}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={4} md={2.4}>
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <CheckCircleIcon sx={{ fontSize: 32, color: 'success.main', mb: 1 }} />
                <Typography color="text.secondary" gutterBottom variant="body2">
                  Cumpridas
                </Typography>
                <Typography variant="h5" component="div" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                  {estatisticas.cumpridas}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={4} md={2.4}>
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <BlockIcon sx={{ fontSize: 32, color: 'grey.500', mb: 1 }} />
                <Typography color="text.secondary" gutterBottom variant="body2">
                  Inativas
                </Typography>
                <Typography variant="h5" component="div" sx={{ fontWeight: 'bold', color: 'grey.500' }}>
                  {estatisticas.inativas}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Card Valor Total */}
        <Card sx={{ mb: 4 }}>
          <CardContent sx={{ textAlign: 'center' }}>
            <MoneyIcon sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
            <Typography color="text.secondary" gutterBottom>
              Valor Total
            </Typography>
            <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', color: 'success.main' }}>
              {formatarMoeda(estatisticas.valorTotal)}
            </Typography>
          </CardContent>
        </Card>



        {/* Filtros */}
        <Card sx={{ mb: 4 }}>
          <CardContent>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  placeholder="Buscar por nome, órgão ou proc"
                  value={filtros.busca || ''}
                  onChange={(e) => setFiltros({ ...filtros, busca: e.target.value })}
                  InputProps={{
                    startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={4} md={2}>
                <FormControl fullWidth>
                  <InputLabel>Todos os Órgãos</InputLabel>
                  <Select
                    value={filtros.órgão || ''}
                    label="Todos os Órgãos"
                    onChange={(e) => setFiltros({ ...filtros, órgão: e.target.value })}
                  >
                    <MenuItem value="">Todos</MenuItem>
                    <MenuItem value="TCU">TCU</MenuItem>
                    <MenuItem value="CGU">CGU</MenuItem>
                    <MenuItem value="ANATEL">ANATEL</MenuItem>
                    <MenuItem value="ANTT">ANTT</MenuItem>
                    <MenuItem value="CREA">CREA</MenuItem>
                    <MenuItem value="ANVISA">ANVISA</MenuItem>
                    <MenuItem value="ANEEL">ANEEL</MenuItem>
                    <MenuItem value="DNPM">DNPM</MenuItem>
                    <MenuItem value="BACEN">BACEN</MenuItem>
                    <MenuItem value="IBAMA">IBAMA</MenuItem>
                    <MenuItem value="PROCON">PROCON</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={4} md={2}>
                <FormControl fullWidth>
                  <InputLabel>Todos os Tipos</InputLabel>
                  <Select
                    value={filtros.tipo || ''}
                    label="Todos os Tipos"
                    onChange={(e) => setFiltros({ ...filtros, tipo: e.target.value as TipoSanção })}
                  >
                    <MenuItem value="">Todos</MenuItem>
                    <MenuItem value="Multa">Multa</MenuItem>
                    <MenuItem value="Inabilitação">Inabilitação</MenuItem>
                    <MenuItem value="Suspensão">Suspensão</MenuItem>
                    <MenuItem value="Advertência">Advertência</MenuItem>
                    <MenuItem value="Embargo">Embargo</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={4} md={2}>
                <FormControl fullWidth>
                  <InputLabel>Todas as Situações</InputLabel>
                  <Select
                    value={filtros.situação || ''}
                    label="Todas as Situações"
                    onChange={(e) => setFiltros({ ...filtros, situação: e.target.value as Situação })}
                  >
                    <MenuItem value="">Todas</MenuItem>
                    <MenuItem value="Ativa">Ativa</MenuItem>
                    <MenuItem value="Suspensa">Suspensa</MenuItem>
                    <MenuItem value="Cumprida">Cumprida</MenuItem>
                    <MenuItem value="Cancelada">Cancelada</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={4} md={2}>
                <Button
                  variant="contained"
                  startIcon={<DownloadIcon />}
                  onClick={handleExportCSV}
                  sx={{ 
                    bgcolor: '#1976d2',
                    '&:hover': { bgcolor: '#1565c0' },
                    width: '100%'
                  }}
                >
                  EXPORTAR CSV
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Tabela de Sanções */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Registro de Sanções Administrativas
            </Typography>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 'bold' }}>NOME/EMPRESA</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>ÓRGÃO</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>PROCESSO</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>CONTRATO</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>TIPO</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>VALOR</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>ABRANGÊNCIA</TableCell>
                    <TableCell sx={{ fontWeight: 'bold' }}>SITUAÇÃO</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {sancoesFiltradas.map((sanção) => (
                    <TableRow key={sanção.id} hover>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                          <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32, fontSize: '0.875rem', mt: 0.5 }}>
                            {getIniciais(sanção.nome)}
                          </Avatar>
                          <Box sx={{ minWidth: 0, flex: 1 }}>
                            <Typography variant="subtitle2" fontWeight="bold" sx={{ mb: 0.5 }}>
                              {sanção.nome}
                            </Typography>
                            <Typography 
                              variant="caption" 
                              color="text.secondary" 
                              sx={{ 
                                display: 'block',
                                lineHeight: 1.3,
                                fontSize: '0.75rem'
                              }}
                            >
                              {sanção.descrição}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={sanção.órgão}
                          size="small"
                          sx={{ 
                            bgcolor: getCorOrgao(sanção.órgão), 
                            color: 'white',
                            fontWeight: 'bold'
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontFamily="monospace">
                          {sanção.processo}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {sanção.contrato}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {getIconeTipo(sanção.tipo)}
                          <Typography variant="body2">{sanção.tipo}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        {sanção.valor ? (
                          <Chip
                            label={formatarMoeda(sanção.valor)}
                            size="small"
                            sx={{ 
                              bgcolor: '#2e7d32', 
                              color: 'white',
                              fontWeight: 'bold'
                            }}
                          />
                        ) : (
                          <Chip
                            label="N/A"
                            size="small"
                            sx={{ 
                              bgcolor: '#666', 
                              color: 'white',
                              fontWeight: 'bold'
                            }}
                          />
                        )}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={sanção.abrangência}
                          size="small"
                          sx={{ 
                            bgcolor: '#666', 
                            color: 'white',
                            fontWeight: 'bold'
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {getIconeSituação(sanção.situação)}
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>

        {/* Snackbar para erros */}
        <Snackbar
          open={showError}
          autoHideDuration={6000}
          onClose={handleCloseError}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert onClose={handleCloseError} severity="error" sx={{ width: '100%' }}>
            Erro ao carregar dados
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
};

export default Dashboard; 