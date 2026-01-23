import { useState } from 'react'
import TenBtn from './components/tenBtn.jsx'
import { nanoid } from 'nanoid'
import Confetti from 'react-confetti'
import './App.css'
// now we have to check for like a win 
// so first we need to see like when everything isHeld is true and all values are the same we can change button text 
// to new game
//When this happens we can also add conffetti
// we can compare the first object value is is held
function App() {
  const [createBtn, setCreateBtn] = useState(generateArr())
  const btns = createBtn.map((nums) => (
    <TenBtn isHeld={nums.isHeld} onClick={()=>isHeld(nums.id)} value={nums.value} id={nums.id} key={nums.id}/>
  ))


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
  function roll(){
    setCreateBtn(createBtn.map(btns => btns.isHeld === false ? {...btns, value: Math.floor(Math.random()*6)+1} :btns ))
  }


  function isHeld(id){
    setCreateBtn(prev => prev.map(btn => btn.id === id ? {...btn, isHeld: !btn.isHeld} : btn))
  }
  
  function isWin(){
    return createBtn.every(obj => obj.value === createBtn[0].value && obj.isHeld)
  }


  return (
    <main className="main">
      {isWin() ? <Confetti /> : null}
      <div className="container">
        <div className="textstuff">
          <h1>Tenzies</h1>
          <p>Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
        </div>
        
        <div className="btnContainer">
          {btns}  
        </div>
        <div className="restartContainer">
          <button onClick={()=>roll()} className="restart">
            {isWin() ? "New Game!" : "Roll"}
          </button>
        </div>
      </div>
    </main>
  )
}

export default App
