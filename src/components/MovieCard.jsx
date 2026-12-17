import "../styles/MovieCard.css";

const MovieCard = ({ title, year, rating, image }) => {
    return (
        <article className="movie-card">
            <img src={image} alt={title} />
            <h2>{title}</h2>
            <p>År: {year}</p>
            <p>Betyg: {rating}/5</p>
        </article>
    );
};

export default MovieCard;
