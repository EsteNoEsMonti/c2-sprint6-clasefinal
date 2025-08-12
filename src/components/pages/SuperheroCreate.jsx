import { useNavigate } from 'react-router';
import { createSuperhero } from '../../api/superheroApi';
import SuperheroForm from '../SuperheroForm';

export default function SuperheroCreate() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    await createSuperhero(data);
    navigate('/list');
  };

  return <SuperheroForm onSubmit={handleSubmit} defaultValues={{ name: '', power: '' }} />;
}