console.log("this is working")
async function sendChats(event){
    event.preventDefault()
    const msg  = document.getElementById("messageInput").value
    axios.post("http://localhost:2000/chat",msg)
}