  const warning=(score)=> {
    if (score < 50) {
      return "text-orange-400 font-bold"; 
    } else {
      return "text-white";
    }
  }
  
const Main_Content = (({courseName,HTML_RESULTS})=>{
  const scores=HTML_RESULTS.map(student =>student.score);
  const average=(scores.reduce((sum, score) =>sum +score, 0)/scores.length).toFixed(2);
  const min=Math.min(...scores);
  const max=Math.max(...scores);
  return(
    <main className="scores-container">
        <div className="scores">
          <h1>{courseName}</h1>
          <table>
           <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody> 
                {
                    
                    HTML_RESULTS.map((element,index)=>
                    <tr key={index}>
                    <td>{element.firstName}</td>
                    <td>{element.lastName}</td>
                    <td className={warning(element.score)}>{element.score}</td>
                    </tr>
                )      
                }
                <div className="flex">
                <p>Average: {average}</p>
                <p>Min: {min}</p>
                <p>Max: {max}</p>
                </div>
            </tbody>
            
          </table>
        </div>
      </main>
    )
})
export default Main_Content;