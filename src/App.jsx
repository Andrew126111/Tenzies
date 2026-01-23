import { useState, useEffect } from 'react'
import TenBtn from './components/tenBtn.jsx'
import { nanoid } from 'nanoid'
import Confetti from 'react-confetti'
import Modes from "./components/modes.jsx"
import './App.css'
// now we have to check for like a win 
// so first we need to see like when everything isHeld is true and all values are the same we can change button text 
// to new game
//When this happens we can also add conffetti
// we can compare the first object value is is held
function App() {
  const [count, setCount] = useState(0)
  const [currMode, setCurrMode] = useState("Classic")
  const [target, setTarget] = useState(null)
  
  function generateArr(){
    let arr = []
    for(let i =0; i<10; i++){
      arr.push({
        value: Math.floor(Math.random()*6)+1,
        isHeld: false,
        id: nanoid(),
      })
    }
    return arr
  }
  const [createBtn, setCreateBtn] = useState(generateArr())
  
  function isHeld(id){
    setCreateBtn(prev => prev.map(btn => btn.id === id ? {...btn, isHeld: !btn.isHeld} : btn))
  }
  function mode(event){
    setCurrMode(event.target.value)
  }
  const modeObj = {
    Classic: {
      title: "Tenzies Classic", 
      desc:"Roll until all dice are the same. Click each die to freeze it at its current value between rolls.",
      rule: (dice)=>(dice.every(obj => obj.value === dice[0].value && obj.isHeld))
    },
    Even: {
      title: "Tenzies Even", 
      desc:"Roll until all dice show even numbers. Click each die to freeze it at its current value between rolls.",
      rule: (dice)=>(dice.every(obj => obj.value % 2 === 0 && obj.isHeld))
    },
    Odd: {
      title: "Tenzies Odd",
      desc:"Roll until all dice show odd numbers. Click each die to freeze it at its current value between rolls.",
      rule: (dice)=>(dice.every(obj => obj.value % 2 != 0 && obj.isHeld))
    },
    Target: {
      title: "Tenzies Target",
      desc:"Roll until the sum of all dice matches the target number. Click each die to freeze it at its current value between rolls.",
      rule: (dice, targetNum) => {
        const heldDice = dice.filter(obj => obj.isHeld)
        const sum = heldDice.reduce((acc, obj) => acc + obj.value, 0)
        return heldDice.length === dice.length && sum === targetNum
      }
    }
  }

  function isWin(){
    if (currMode === "Target") {
      return modeObj[currMode].rule(createBtn, target)
    }
    return modeObj[currMode].rule(createBtn)
  }
  
  const btns = createBtn.map((nums) => (
    <TenBtn isHeld={nums.isHeld} onClick={()=>isHeld(nums.id)} value={nums.value} id={nums.id} key={nums.id} isWin={isWin()}/>
  ))
  const winLine=["Clutch roll 🎯", "Perfect hold!", "That was clean.", "GOOD ONE"] 
  function roll(){
    if (isWin()){
      setCreateBtn(()=> generateArr())
      setCount(0)
      if (currMode === "Target") {
        setTarget(Math.floor(Math.random() * 51) + 10) // Generate new target
      }
    }
    else{
      setCreateBtn(createBtn.map(btns => btns.isHeld === false ? {...btns, value: Math.floor(Math.random()*6)+1} :btns ))
      setCount( prev => prev+1)
    }
  }
  useEffect(()=>{
    setCreateBtn(generateArr())
    setCount(0)
    if (currMode === "Target") {
      setTarget(Math.floor(Math.random() * 51) + 10) // Random number between 10 and 60
    } else {
      setTarget(null)
    }
  }, [currMode])

  return (
    <main className="main">
      {isWin() ? <Confetti /> : null}
      <div className={`container ${isWin() ? 'won' : ''}`}>
        <Modes handleChange={mode} />
        <div className="textstuff">
          <h1>{modeObj[currMode]?.title}</h1>
          <p>{modeObj[currMode]?.desc}</p>
          <div className='statsContainer'>
            <div className='rollsContainer'>
              <p className='Rolls'>Rolls: <span key={count} className='rollNumber'>{count}</span></p>
            </div>
            {currMode === "Target" && target !== null && (
              <div className='targetContainer'>
                <p className='targetText'>Target: <span className='targetNumber'>{target}</span></p>
              </div>
            )}
          </div>
          {isWin() && <h2 className="winCondition">{winLine[Math.floor(Math.random() * winLine.length)]}</h2>}
        </div>
        <div className="btnContainer">
          {btns}  
        </div>
        <div className="restartContainer">
          <button onClick={()=>roll()} className={`restart ${isWin() ? 'new-game' : ''}`}>
            {isWin() ? "New Game!" : "Roll"}
          </button>
        </div>
      </div>
    </main>
  )
}

export default App
