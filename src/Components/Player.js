import { Card } from "react-bootstrap";

const cardStyle = {
    width: "100%",
    margin: "0",
    background: "rgba(255, 255, 255, 0.15)",
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    borderRadius: "16px",
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
    overflow: "hidden"
};

const Player = ({
    name = "Unknown Player",
    team = "Unknown Team",
    nationality = "Unknown",
    jerseyNumber = 0,
    age = 0,
    imageUrl = "./assets/images/player.jpg"
}) => {
    return (
    <Card 
        style={cardStyle}
        className="player-card"
        onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-8px)";
            e.currentTarget.style.boxShadow = "0 16px 40px rgba(0, 0, 0, 0.2)";
        }}
        onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 8px 32px rgba(0, 0, 0, 0.1)";
        }}
    >
        <Card.Img 
            variant="top" 
            src={imageUrl} 
            alt={name}
            style={{
                height: "400px",
                objectFit: "cover",
                borderBottom: "1px solid rgba(255, 255, 255, 0.1)"
            }}
        />
        <Card.Body style={{ padding: "1.5rem" }}>
            <Card.Title style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: "700",
                fontSize: "1.4rem",
                color: "#ffffff",
                marginBottom: "1rem",
                textShadow: "0 2px 4px rgba(0,0,0,0.3)"
            }}>
                {name}
            </Card.Title>
            <Card.Text style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.95rem",
                color: "rgba(255, 255, 255, 0.9)",
                lineHeight: "1.6"
            }}>
                <strong style={{ color: "#ffffff" }}>Team:</strong> {team} <br />
                <strong style={{ color: "#ffffff" }}>Nationality:</strong> {nationality} <br />
                <strong style={{ color: "#ffffff" }}>Jersey #:</strong> {jerseyNumber} <br />
                <strong style={{ color: "#ffffff" }}>Age:</strong> {age}
            </Card.Text>
        </Card.Body>
    </Card>
    );
};

export default Player;
