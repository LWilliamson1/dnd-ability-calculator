import { useState } from 'react';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Row from 'react-bootstrap/Row';
import {
  ABILITY_NAMES,
  DEFAULT_BUDGET,
  MIN_SCORE,
  SCORE_OPTIONS,
  getModifier,
  getTotalPointCost,
  getTotalScore,
  parseRacialBonus,
} from './abilities.js';
import './App.css';

const initialAbilities = ABILITY_NAMES.map((name) => ({
  name,
  score: MIN_SCORE,
  racialInput: '',
}));

function App() {
  const [abilities, setAbilities] = useState(initialAbilities);
  const [budget, setBudget] = useState(String(DEFAULT_BUDGET));

  const updateAbility = (name, changes) => {
    setAbilities((current) =>
      current.map((ability) =>
        ability.name === name ? { ...ability, ...changes } : ability,
      ),
    );
  };

  const pointsSpent = getTotalPointCost(abilities.map((a) => a.score));

  return (
    <Container fluid className="App">
      <Row>
        <Col xs={6}>
          <Form.Control
            id="totalScore"
            aria-label="Point budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          />
          <p aria-label="Points spent">{pointsSpent}</p>
        </Col>
        <Col xs={12}>
          {abilities.map(({ name, score, racialInput }) => {
            const id = name.toLowerCase();
            const racial = parseRacialBonus(racialInput);
            return (
              <InputGroup className="mb-3" key={name}>
                <InputGroup.Text id={`${id}Label`}>{name}</InputGroup.Text>
                <Form.Select
                  id={`${id}Select`}
                  aria-labelledby={`${id}Label`}
                  value={score}
                  onChange={(e) =>
                    updateAbility(name, { score: Number(e.target.value) })
                  }
                >
                  {SCORE_OPTIONS.map((option) => (
                    <option value={option} key={option}>
                      {option}
                    </option>
                  ))}
                </Form.Select>
                <Form.Control
                  id={`${id}RacialBonus`}
                  placeholder="Racial Bonus"
                  aria-label={`${name} racial bonus`}
                  value={racialInput}
                  onChange={(e) =>
                    updateAbility(name, { racialInput: e.target.value })
                  }
                />
                <InputGroup.Text aria-label={`${name} total`}>
                  {getTotalScore(score, racial)}
                </InputGroup.Text>
                <InputGroup.Text aria-label={`${name} modifier`}>
                  {getModifier(score, racial)}
                </InputGroup.Text>
              </InputGroup>
            );
          })}
        </Col>
      </Row>
    </Container>
  );
}

export default App;
