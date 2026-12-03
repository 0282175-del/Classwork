import { useParams, useNavigate } from 'react-router-dom';

export default function ProjectDetailPage({ initiatives, onVote }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = initiatives.find((item) => item.id === id);

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-red-600">Proyecto no encontrado</h2>
        <button 
          onClick={() => navigate('/')}
          className="mt-4 bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
        >
          Volver al Inicio
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <button 
        onClick={() => navigate('/')}
        className="mb-6 text-sm text-emerald-600 hover:underline font-semibold"
      >
        ← Volver a todas las iniciativas
      </button>

      <div className="bg-white border rounded-xl p-8 shadow-md">
        <span className="inline-block bg-emerald-100 text-emerald-800 text-xs px-3 py-1 rounded-full font-semibold uppercase tracking-wider mb-4">
          {project.category}
        </span>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{project.title}</h1>
        <p className="text-gray-700 text-lg mb-6 leading-relaxed">{project.description}</p>
        
        <div className="border-t pt-4 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Autor: <span className="font-semibold text-gray-700">{project.author}</span></p>
            <p className="text-sm text-gray-500">Total de votos: <span className="font-bold text-emerald-600">{project.votes}</span></p>
          </div>
          
          <button
            onClick={() => onVote(project.id)}
            className="bg-emerald-600 text-white font-medium py-2 px-6 rounded hover:bg-emerald-700 transition"
          >
            Votar por esta iniciativa
          </button>
        </div>
      </div>
    </div>
  );
}