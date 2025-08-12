import { useEffect, useState } from 'react';
import {
  getSuperheroes,
  getSuperhero,
  createSuperhero,
  updateSuperhero,
  deleteSuperhero,
} from '../api/superheroApi';

export function useSuperheroes() {
  const [superheroes, setSuperheroes] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchSuperheroes = async () => {
    setLoading(true);
    try {
      const res = await getSuperheroes();
      setSuperheroes(res.data);
    } catch (error) {
      console.error('Error al obtener superhéroes:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeSuperhero = async (id) => {
    try {
      await deleteSuperhero(id);
      setSuperheroes((prev) => prev.filter((s) => s._id !== id));
    } catch (error) {
      console.error('Error al eliminar superhéroe:', error);
    }
  };

  useEffect(() => {
    fetchSuperheroes();
  }, []);

  return {
    superheroes,
    loading,
    fetchSuperheroes,
    removeSuperhero,
  };
}