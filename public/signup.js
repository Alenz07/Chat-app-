console.log("this is workin")
async function signUP(event){
    event.preventDefault()
    const errList = document.createElement("li")
    document.body.appendChild(errList)

    obj = {
       name_user : document.getElementById("name_user").value,
       phone_no :document.getElementById("").value,
       email:  document.getElementById("").value,
       password :document.getElementById("").value
    }
try {
   const sending = await axios.post("http://localhost:2000/sign",obj)
   console.log(sending.data)
   errList.innerText = sending.data
   
} catch (error) {
    console.log(error)
    errList.innerText = sending.error.data
}
}