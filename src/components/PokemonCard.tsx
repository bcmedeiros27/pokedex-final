import { Link } from "react-router-dom";

type PokemonCardProps = {
  name: string;
  url: string;
};

function PokemonCard({ name, url }: PokemonCardProps) {
  const id = url.split("/")[6];

  return (
    <div className="pokemon-card">
      <img
        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`}
        alt={name}
      />

      <h3>{name}</h3>

      <Link className="button small" to={`/pokemon/${name}`}>
        View Details
      </Link>
    </div>
  );
}

export default PokemonCard;