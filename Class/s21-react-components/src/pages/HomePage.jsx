import InitiativeCard from '../components/InitiativeCard';


export default function HomePage({ initiatives, onVote }) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-2">SustainHub Climate Action Explorer</h1>
      <p className="text-gray-600 mb-8">Iniciativas municipales para el cambio climático. ¡Vota por tu favorita!</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {initiatives.map((item) => (
          <InitiativeCard key={item.id} initiative={item} onVote={onVote} />
        ))}
      </div>
    </div>
  );
}