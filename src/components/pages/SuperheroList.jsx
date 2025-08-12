import { Link } from 'react-router';
import { useSuperheroes } from '../../hooks/useSuperheroes';
import { can } from '../../utils/permissions';
import { useAuth } from '../../contexts/AuthContext';

export default function SuperheroList() {
  const { superheroes, loading, removeSuperhero } = useSuperheroes();
  const { user } = useAuth();

  // ??? al return
  if (loading) return <p className="text-center p-4">Cargando...</p>;

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Superhéroes</h1>

        {
          can(user, "create:superheros") ?
            <Link to="/new" className="bg-blue-500 text-white px-4 py-2 rounded">
              Crear nuevo
            </Link>
            : <p className="text-red-500">No tienes permiso para crear superhéroes</p>
        }


      </div>
      {superheroes?.data?.length > 0 ?
        <>
          <ul className="space-y-2">
            {superheroes.data.map((hero) => (
              <li
                key={hero._id}
                className="bg-white shadow rounded p-4 flex justify-between items-center"
              >
                <div>
                  <h2 className="text-lg font-semibold">{hero.name}</h2>
                  <p className="text-gray-500">{hero.alterEgo}</p>
                  <p className="text-gray-500">{hero.power}</p>
                  <p className="text-gray-500">{hero.description}</p>
                </div>
                <div className="space-x-2">

                  {
                    can(user, "update:superheros") &&
                    <Link
                      to={`/edit/${hero._id}`}
                      className="bg-yellow-500 text-white px-3 py-1 rounded"
                    >
                      Editar
                    </Link>
                  }

                  {
                    can(user, "delete:superheros") &&
                    <button
                      onClick={() => removeSuperhero(hero._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Borrar
                    </button>
                  }
                </div>
              </li>
            ))}
          </ul>
        </> :
        <>
          <p>sin heroes :(</p>
        </>
      }

    </div>
  );
}