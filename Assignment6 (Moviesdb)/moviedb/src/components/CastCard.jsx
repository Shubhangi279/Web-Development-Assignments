import { imageUrl } from "../api/tmdb";

export default function CastCard({ person }) {
  const photo = imageUrl(person.profile_path, "w342");
  return (
    <figure className="cast-card">
      <div className="cast-card__photo">
        {photo ? (
          <img src={photo} alt={person.name} loading="lazy" />
        ) : (
          <div className="card__noimg">No Photo</div>
        )}
      </div>
      <figcaption>
        <strong>{person.name}</strong>
        {person.character && <span>Character: {person.character}</span>}
      </figcaption>
    </figure>
  );
}