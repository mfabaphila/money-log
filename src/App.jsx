import { useState,useEffect } from 'react'
import './App.css'
import Login from "./login";

export default function App(){
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [month, setMonth] = useState("")
  const [basicSalary, setBasicSalary] = useState("");
  const [bonuses, setBonuses] = useState("");
  const [commission, setCommission] = useState("");
  const [collectedDebt, setCollectedDebt] = useState("");
  const [otherIncome, setOtherIncome] = useState("");
const[weather, setWeather]= useState("")
  const [rent, setRent] = useState("");
  const [groceries, setGroceries] = useState("");
  const [transport, setTransport] = useState("");
  const [entertainment, setEntertainment] = useState("");
  const [debts, setDebts] = useState("");
  const [otherExpenses, setOtherExpenses] = useState("");
   const [spending, setSpending] = useState("")
  const [spendings, setSpendings] = useState(
    JSON.parse(localStorage.getItem("spending"))||[]
  );
const totalIncome =Number(basicSalary)+Number(bonuses)+ Number(commission) + Number(collectedDebt) + Number(otherIncome);
const totalExpenses=Number(rent)+Number(groceries)+Number(transport)+Number(entertainment)+Number(debts)+Number(otherExpenses);
const remaining = totalIncome - totalExpenses

const newIncome =(e)=>{
    e.preventDefault()
  
    const addIncome={
month:month,
totalIncome:totalIncome,
totalExpenses:totalExpenses,
remaining:remaining,
spending:spending || "N/A",

}
const addedIncome =[...spendings, addIncome]
setSpendings(addedIncome)
localStorage.setItem("spending", JSON.stringify(addedIncome))
setMonth("");
    setBasicSalary("");
    setBonuses("");
    setCommission("");
    setCollectedDebt("");
    setOtherIncome("");
    setRent("");
    setGroceries("");
    setTransport("");
    setEntertainment("");
    setDebts("");
    setOtherExpenses("");
    setSpending("");
}
useEffect(()=>{
    fetch("https://api.open-meteo.com/v1/forecast?latitude=-33.9249&longitude=18.4241&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=Africa%2FJohannesburg")
    .then((results)=>results.json())
    .then((data)=>{
      setWeather(data.current.temperature_2m.toFixed(2) + "°C")
    })
},
    [])
if (!isLoggedIn) {
  return <Login setIsLoggedIn={setIsLoggedIn} />;
}

return(
  <>

  <h1>Enter your details below</h1>
   
<form onSubmit={newIncome}>
    <div className='calender'>
    <label>Select a month</label>
   
  <select id='calender' value={month} onChange={(e)=>setMonth(e.target.value)} required>
    <option value="">Select a month</option>
<option value="January">January</option>
<option value="February">February</option>
    <option value="March">March</option>
    <option value="April">April</option>
    <option value="May">May</option>
    <option value="June">June</option>
    <option value="July">July</option>
    <option value="August">August</option>
    <option value="September">September</option>
    <option value="October">October</option>
    <option value="November">November</option>
    <option value="December">December</option>
  </select>
   </div>
  <div className='finances'>
<div className="income">
  <fieldset>
    <legend>Incomes</legend>
    <label htmlFor="Salary">Salary</label>
    <input
    type="number"
value={basicSalary}
placeholder="R"
onChange ={(e)=>setBasicSalary(e.target.value)}
required
    />

    <label htmlFor="Bonuses">Bonuses</label>
    <input
    type="number"
value={bonuses}
placeholder="R"
onChange ={(e)=>setBonuses(e.target.value)}
required
    />
    <label htmlFor="Commission">Commission</label>
    <input
    type="number"
value={commission}
placeholder="R"
onChange ={(e)=>setCommission(e.target.value)}
required
    />
    <label htmlFor="CollectedDebt">Collected Debt</label>
    <input
    type="number"
value={collectedDebt}
placeholder="R"
onChange ={(e)=>setCollectedDebt(e.target.value)}
required
    />
    <label htmlFor="OtherIncome">Other Income</label>
    <input
    type="number"
value={otherIncome}
placeholder="R"
onChange ={(e)=>setOtherIncome(e.target.value)}
required
    />
<h3>Total Income R{totalIncome}</h3>
<p style={{color:'salmon'}}>{weather}</p>
  </fieldset>

  <label>Spent on what?</label>
<input
  type="text"
  value={spending}
  onChange={(e) => setSpending(e.target.value)}
  placeholder="What is the plan with the remaining amount"
/>

   </div>
   <div className='expenses'>
  <fieldset>
    <legend>Expenses</legend>
 
    <label htmlFor="Rent">Rent</label>
    <input
    type="number"
value={rent}
placeholder="R"
onChange ={(e)=>setRent(e.target.value)}
required
    />
    <label htmlFor="Groceries">Groceries</label>
    <input
    type="number"
value={groceries}
placeholder="R"
onChange ={(e)=>setGroceries(e.target.value)}
required
    />
    <label htmlFor="Transport">Transport</label>
    <input
    type="number"
value={transport}
placeholder="R"
onChange ={(e)=>setTransport(e.target.value)}
required
    />
    <label htmlFor="Entertainment">Entertainment</label>
    <input
    type="number"
value={entertainment}
placeholder="R"
onChange ={(e)=>setEntertainment(e.target.value)}
required
    />
    <label htmlFor="Debts">Debts</label>
    <input
    type="number"
value={debts}
placeholder="R"
onChange ={(e)=>setDebts(e.target.value)}
required
    />
    <label htmlFor="OtherExpenses">Other Expenses</label>
    <input
    type="number"
value={otherExpenses}
placeholder="R"
onChange ={(e)=>setOtherExpenses(e.target.value)}
required
    />
    <h3>Total expenses R{totalExpenses}</h3>
  </fieldset>
  <h3>Remaining R{remaining}</h3>
<button type='submit'>Add to Budget</button>
  
   </div>
    </div>
  </form>

   <div className="table-wrap"> 
  <table>
    <thead>
        <tr>
            <td>Month</td>
             <td>Total Income</td>
              <td>Total Expenses</td>
               <td>Remaining</td>
                <td>Spent on what</td>
        </tr>
    </thead>
    <tbody>
        {spendings.map((item, index)=>(
            <tr key={index}>
                <td>{item.month}</td>
                <td>{item.totalIncome}</td>
                <td>{item.totalExpenses}</td>
                <td>{item.remaining}</td>
                <td>{item.spending}</td>
            </tr>
        )
    )}
    </tbody>
  </table>
</div>
  </>
)
}