import Card from "./Card";

const SpiderMan = () => {
    const info = [
        { stat: "Real Name", value: "Peter Parker" },
        { stat: "Team", value: "Avengers" },
        { stat: "Superpower", value: "Spider Abilities" },
        { stat: "Height", value: "5'10''" },
        { stat: "Weight", value: "167 lbs" }
    ];

    return (
        <Card name="Spider-Man" image="src/assets/Spider-man (1).webp" info={info}/>
    );
};

export default SpiderMan;