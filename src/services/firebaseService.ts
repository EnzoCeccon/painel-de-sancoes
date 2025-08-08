import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  query, 
  where, 
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { Sanção } from '../types/sancoes';

const COLLECTION_NAME = 'sancoes';

export class FirebaseService {
  // Buscar todas as sanções
  static async getSancoes(): Promise<Sanção[]> {
    try {
      const q = query(
        collection(db, COLLECTION_NAME),
        orderBy('dataAplicação', 'desc')
      );
      const querySnapshot = await getDocs(q);
      
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Sanção[];
    } catch (error) {
      console.error('Erro ao buscar sanções:', error);
      throw error;
    }
  }

  // Adicionar nova sanção
  static async addSanção(sanção: Omit<Sanção, 'id'>): Promise<string> {
    try {
      const docRef = await addDoc(collection(db, COLLECTION_NAME), {
        ...sanção,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      });
      return docRef.id;
    } catch (error) {
      console.error('Erro ao adicionar sanção:', error);
      throw error;
    }
  }

  // Atualizar sanção
  static async updateSanção(id: string, sanção: Partial<Sanção>): Promise<void> {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      await updateDoc(docRef, {
        ...sanção,
        updatedAt: Timestamp.now()
      });
    } catch (error) {
      console.error('Erro ao atualizar sanção:', error);
      throw error;
    }
  }

  // Deletar sanção
  static async deleteSanção(id: string): Promise<void> {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Erro ao deletar sanção:', error);
      throw error;
    }
  }

  // Buscar sanções por filtros
  static async getSancoesByFilter(filtros: {
    órgão?: string;
    tipo?: string;
    situação?: string;
  }): Promise<Sanção[]> {
    try {
      let q = query(collection(db, COLLECTION_NAME));
      
      if (filtros.órgão) {
        q = query(q, where('órgão', '==', filtros.órgão));
      }
      if (filtros.tipo) {
        q = query(q, where('tipo', '==', filtros.tipo));
      }
      if (filtros.situação) {
        q = query(q, where('situação', '==', filtros.situação));
      }
      
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Sanção[];
    } catch (error) {
      console.error('Erro ao buscar sanções com filtros:', error);
      // Em caso de erro, retorna array vazio para não quebrar a aplicação
      return [];
    }
  }

  // Importar dados do CSV para o Firestore
  static async importCSVData(sancoes: Sanção[]): Promise<void> {
    try {
      const batch = [];
      for (const sanção of sancoes) {
        const { id, ...sançãoData } = sanção;
        batch.push(addDoc(collection(db, COLLECTION_NAME), {
          ...sançãoData,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now()
        }));
      }
      await Promise.all(batch);
      console.log(`${sancoes.length} sanções importadas com sucesso`);
    } catch (error) {
      console.error('Erro ao importar dados CSV:', error);
      throw error;
    }
  }
}
