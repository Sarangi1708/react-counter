import './App.css';
import{useState}from 'react';

function App(){

const[number,setNumber]=useState(0);
  function handleClick(){
    setNumber(number-1);
  }
  function handleSub(){
    setNumber(number+1);
  }
  return (
    <div className="App-header">
      <h3><u>Counter</u></h3>
       <h1>{number}</h1>


      <div className="App-button">
       
        <button onClick={handleClick} style={{background:'red'}}>Decrease</button>
        
        <button onClick={handleSub} style={{background:'green'}}>Increase</button>

      </div>
    </div>
  );
}





function Hello(){
  return <h1>{App()}</h1>;
}
export default Hello;