import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

const PlayerCard = ({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  imageUrl,
}) => {
  return (
    <Card style={{ maxWidth: '18rem' }}>
      <Card.Img variant="top" src={imageUrl} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>{team}</Card.Text>
        <Card.Text>{nationality}</Card.Text>
        <Card.Text>{jerseyNumber}</Card.Text>
        <Card.Text>{age}</Card.Text>
      </Card.Body>
    </Card>
  );
};


export default PlayerCard;
