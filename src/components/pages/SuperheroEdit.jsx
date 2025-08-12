import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { getSuperhero, updateSuperhero } from '../../api/superheroApi';
import SuperheroForm from '../SuperheroForm';

export default function SuperheroEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [defaultValues, setDefaultValues] = useState(null);

  useEffect(() => {
    getSuperhero(id).then((res) => setDefaultValues(res.data));
  }, [id]);

  const handleSubmit = async (data) => {
    await updateSuperhero(id, data);
    navigate('/list');
  };

  if (!defaultValues) return <p className="text-center p-4">Cargando...</p>;

  return <SuperheroForm onSubmit={handleSubmit} defaultValues={defaultValues} />;
}