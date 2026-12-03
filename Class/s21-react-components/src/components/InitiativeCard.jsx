import { useNavigate } from 'react-router-dom';

export default function InitiativeCard({ initiative, onVote }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/project/${initiative.id}`);
  };

  const handleVoteClick = (e) => {
    e.stopPropagation(); 
    onVote(initiative.id);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="cursor-pointer border rounded-lg p-6 shadow-md hover:shadow-lg transition bg-white flex flex-col justify-between"
    >
      <div>
        <h2 className="text-xl font-bold mb-2 text-gray-800">{initiative.title}</h2>
        <p className="text-sm font-semibold text-gray-500 mb-4">Votos: {initiative.votes}</p>
      </div>
      <button
        onClick={handleVoteClick}
        className="w-full bg-emerald-600 text-white font-medium py-2 px-4 rounded hover:bg-emerald-700 transition"
      >
        Votar
      </button>
    </div>
  );
}