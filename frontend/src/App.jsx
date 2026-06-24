import { useState } from "react";

function App() {

  const [input,setInput] = useState("");
  const [result,setResult] = useState(null);

  const submit = async () => {
    const arr = input
      .split(",")
      .map(x => x.trim());

    const res = await fetch(
      "https://bajaj-test-te2l.onrender.com",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({
          data:arr
        })
      }
    );

    const data = await res.json();

    setResult(data);
  };

  return (
    <div>
      <h1>BFHL Challenge</h1>
      <textarea rows="8" value={input} onChange={(e)=>setInput(e.target.value)} />
      <button onClick={submit}>Submit</button>
      <pre> {JSON.stringify(result,null,2)}</pre>
    </div>
  );
}

export default App;