
export async function executeQuery(query){

 const res=await fetch("/api/query/execute",{
  method:"POST",
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify({query})
 });

 return res.json();

}
