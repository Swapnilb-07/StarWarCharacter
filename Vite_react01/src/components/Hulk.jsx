import Card from "./Card";

const Hulk = () => {
    const info = [
        { stat: "Real Name", value: "Bruce Banner" },
        { stat: "Team", value: "Avengers" },
        { stat: "Superpower", value: "Superhuman Strength" },
        { stat: "Height", value: "8'0''" },
        { stat: "Weight", value: "1040 lbs" }
    ];

    return (
        <Card name="Hulk" image="src/assets/Hulk (1).webp" info={info}/>
    );
};

export default Hulk;