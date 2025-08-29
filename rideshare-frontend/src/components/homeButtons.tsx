import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import "../styles/HomeButtons.css";  
import { useNavigate } from "react-router-dom";

function HomeButtons() {
  const navigate = useNavigate()
  return (
    <div className="container home-cards">
      <Row className="g-4">
        <Col md={6}>
          <Card className="shadow-lg h-100 text-center p-3">
            <Card.Body>
              <Card.Title>Rent Your Home</Card.Title>
              <Card.Text>
                Have a house, flat, or shop to rent? Upload your property and connect with potential tenants easily.
              </Card.Text>
              <Button variant="primary" size="lg" onClick={() => {navigate("/property-details")}}>
                Upload Now
              </Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="shadow-lg h-100 text-center p-3">
            <Card.Body>
              <Card.Title>Find Your Perfect Place</Card.Title>
              <Card.Text>
                Looking for a residence, office, or shop at the best price? Browse listings tailored for you.
              </Card.Text>
              <Button variant="success" size="lg">
                Explore Listings
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default HomeButtons;
