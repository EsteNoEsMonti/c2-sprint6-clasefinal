import { useForm } from 'react-hook-form';

export default function SuperheroForm({ onSubmit, defaultValues }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto bg-white shadow p-6 rounded space-y-4"
    >
      <div>
        <label className="block mb-1 font-semibold">Nombre</label>
        <input
          {...register('name', { required: 'El nombre es obligatorio' })}
          className="w-full border p-2 rounded"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
      </div>

      {/* add alter ego (ver el modelo en el back) */}
      <div>
        <label className="block mb-1 font-semibold">Alter Ego</label>
        <input
          {...register('alterEgo', { required: 'El poder es obligatorio' })}
          className="w-full border p-2 rounded"
        />
        {errors.alterEgo && <p className="text-red-500 text-sm">{errors.alterEgo.message}</p>}
      </div>

      <div>
        <label className="block mb-1 font-semibold">Poder</label>
        <input
          {...register('power', { required: 'El poder es obligatorio' })}
          className="w-full border p-2 rounded"
        />
        {errors.power && <p className="text-red-500 text-sm">{errors.power.message}</p>}
      </div>

      {/* add alter ego */}
      <div>
        <label className="block mb-1 font-semibold">description</label>
        <input
          {...register('description', { required: 'El poder es obligatorio' })}
          className="w-full border p-2 rounded"
        />
        {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}
      </div>

      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        Guardar
      </button>
    </form>
  );
}