import Card from "./Card";

const Thor = () => {
    const info = [
        { stat: "Real Name", value: "Thor Odinson" },
        { stat: "Team", value: "Avengers" },
        { stat: "Superpower", value: "God of Thunder" },
        { stat: "Height", value: "6'6''" },
        { stat: "Weight", value: "640 lbs" }
    ];

    return (
        <Card name="Thor" image="src/assets/Thor (1).webp" info={info}/>
    );
};

export default Thor;
