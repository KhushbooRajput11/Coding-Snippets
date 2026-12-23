// Fetch API with async/await and try...catch
const url="YOUR_API_URL";
async function getData(){
  try{
    const response= await fetch(url);
    if(!response.ok){
      throw new Error("Faild to fetch data");
    }
    const data= await response.json();
    console.log(data);
  }
    catch(error){
      console.log("Error");
    }
}
getData();
    
