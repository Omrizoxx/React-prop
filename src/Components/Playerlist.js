import React from "react";
import players from "./Players";
import Player from "./Player";
import { Container, Row, Col } from "react-bootstrap";

const PlayerList = () => {
    return (
        <div className="glass-container fade-in-up">
            <Container fluid>
                <Row>
                    {players.map((player, index) => (
                    <Col key={index} md={4} lg={3} className="mb-4">
                        <Player {...player} />
                    </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
};

export default PlayerList;
