async function sendChats(){
    const{msg} = req.body
    const addChat = await chat.create({
        chat_user:msg
    })
}
