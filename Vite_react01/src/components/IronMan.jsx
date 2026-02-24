import Card from "./Card";

const IronMan = () => {
    const info = [
        { stat: "Real Name", value: "Tony Stark" },
        { stat: "Team", value: "Avengers" },
        { stat: "Superpower", value: "Genius Intellect & Armor Suit" },
        { stat: "Height", value: "6'1''" },
        { stat: "Weight", value: "225 lbs" }
    ];

    return (
        <Card name="Iron Man" image="src/assets/Iron-man.webp" info={info}/>
    );
};

export default IronMan;
