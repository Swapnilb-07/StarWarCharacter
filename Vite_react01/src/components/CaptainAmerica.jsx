import Card from "./Card";

const CaptainAmerica = () => {
    const info = [
        { stat: "Real Name", value: "Steve Rogers" },
        { stat: "Team", value: "Avengers" },
        { stat: "Superpower", value: "Super Soldier" },
        { stat: "Height", value: "6'2''" },
        { stat: "Weight", value: "240 lbs" }
    ];

    return (
        <Card name="Captain America" image="src/assets/Captain-America (1).webp" info={info}/>
    );
};

export default CaptainAmerica;