import React, {useState, useEffect} from 'react';
import {
  Col,
  InputGroup,
  FormControl,
} from 'react-bootstrap';
import './App.css';

function App() {
  const [abilities,
    setAbilities] = useState([]);
  const [totalScore,
    setTotalScore] = useState([]);
  
    const [currentScore,
      setCurrentScore] = useState([]);

  const createDropdownOptions = () => {
    let selectOptions = [];

    for (let i = 6; i < 21; i++) {
      selectOptions.push(
        <option value={i} key={i}>{i}</option>
      )
    }
    return selectOptions;
  };

  const updateScore = ability => {
    let score = parseInt(document.getElementById(ability.toLowerCase() + 'Select').value);
    abilities.map((obj) => {
      if(obj.name === ability) {
        obj.score = score;
      }
      return obj
    })
    let newAbilities = abilities.map((obj) => {
      if(obj.name === ability) {
        obj.score = score;
      }
      return obj
    })
    setAbilities( newAbilities )
  }

  const updateRacial = ability => {
    let racial = parseInt(( document.getElementById(ability.toLowerCase() + 'RacialBonus').value || 0))

    let newAbilities = abilities.map((obj) => {
      if(obj.name === ability) {
        obj.racial = racial;
      }
      return obj
    });

    setAbilities( newAbilities )
  }

  const updateDropdowns = () => {
    let sum = 0
    abilities.forEach((obj) => {
      let mod = getModifier(obj);
      // mod = mod < 1 ? 1 : mod + 1;
      // sum += Math.pow(2, mod + 3) + obj.score
      sum += Math.ceil(Math.pow(obj.score, 2) / 10) + obj.score
    });
    setCurrentScore(sum);
  }

  const checkScore = (name, score) => {
    let sum = 0;
    abilities.forEach((obj) => {
      let mod = getModifier(obj);
      let abilityScore = obj.score
      if(obj.name === name){
        mod = getModifier({
          name: name,
          score: score,
          racial: obj.racial
        });
        abilityScore = obj.score;
      }
      
      // mod = mod < 1 ? 1 : mod + 1;

      // sum += Math.pow(2, mod + 3) + abilityScore;
      sum += abilityScore
    });
    console.log('sum: ',sum)
    if(sum > totalScore) {
      return false;
    }
    return true;
  }

  const checkDropdowns = () => {
    updateDropdowns();
    abilities.forEach((ability) => {
      let select = document.getElementById(ability.name.toLowerCase() + 'Select');
      for(let i = ability.score - 6; i < select.length; i++) {
        // let check = checkScore(ability.name, i + 6);
        // console.log('check ', check)
        // if(!checkScore(ability.name, i + 6)) {
        //   select[i].disabled = true;
        // } else {
        //   select[i].disabled = false;
        // }
        
      }
    });
  }


  const getModifier = ability => {
    return -5 + Math.floor((ability.score + (ability.racial || 0)) / 2) 
  }

  useEffect(() => {
    setAbilities([
      {
        name: 'STRENGTH',
        score: 6
      }, {
        name: 'DEXTERITY',
        score: 6
      }, {
        name: 'CONSTITUTION',
        score: 6
      }, {
        name: 'INTELLIGENCE',
        score: 6
      }, {
        name: 'WISDOM',
        score: 6
      }, {
        name: 'CHARISMA',
        score: 6
      }
    ]);
    setTotalScore(200);
  }, []);

  return (
    <div className="App">
      <Col xs={6}>
       <FormControl
                id="totalScore"
                onChange={
                    function(e) {
                      setTotalScore(e.target.value)
                  }
                }
                value={totalScore}
                />
        {/* <input id="totalScore" type="text" className="form-control" value={addressLine1} onChange={this.setAddressLine1} maxLength="30"/> */}
        {/* <input value={totalScore} type="text"/> */}
        <p>{currentScore}</p>
      </Col>
      <Col xs={12}>
        {abilities.map((ability, i) => (
          <div key={i}>
            <InputGroup className="mb-3">
              <InputGroup.Prepend>
                <InputGroup.Text id="basic-addon1">{ability.name}</InputGroup.Text>
              </InputGroup.Prepend>

              <select
                className='custom-select'
                id={ability.name.toLowerCase() + 'Select'}
                onChange={ 
                  function() {
                    updateScore(ability.name);
                    checkDropdowns();
                  }
                }
                >
                {createDropdownOptions()}
              </select>
              <FormControl
                id={ability.name.toLowerCase() + 'RacialBonus'}
                onChange={
                    function() {
                      updateRacial(ability.name);
                      checkDropdowns();
                  }
                }
                placeholder="Racial Bonus"
                aria-label="Racial Bonus"
                aria-describedby="basic-addon1"/>
              <InputGroup.Append>
                <InputGroup.Text>{ability.score + (ability.racial || '')}</InputGroup.Text>
              </InputGroup.Append>
              <InputGroup.Append>
                <InputGroup.Text>{
                  getModifier(ability)
                  }
                </InputGroup.Text>
              </InputGroup.Append>
            </InputGroup>
          </div>
        ))}

      </Col>
    </div>
  );
}

export default App;
