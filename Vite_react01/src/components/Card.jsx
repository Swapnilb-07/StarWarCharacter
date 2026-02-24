function Card({ name, image, info }) {
    return (
        <div className="card">
            <img className="card-image" src={image} alt={name} />

            <div className="card-content">
                <h2 className="card-title">{name}</h2>
                {info.map((item, index) => (
                    <p key={index}>
                        <strong>{item.stat}:</strong> {item.value}
                    </p>
                ))}
            </div>
        </div>
    );
}
export default Card;