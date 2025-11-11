let users = [
    {
        name: "Amisha Rathod",
        pic: "https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=876",
        bio: "Silent chaos in a loud world ❤️🌍 | Not for everyone"
    },
    {
        name: "Rohan Mehta",
        pic: "https://plus.unsplash.com/premium_photo-1664536392896-cd1743f9c02c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
        bio: "Dream big, work hard 💪✨ | Coffee & code ☕"
    },
    {
        name: "Priya Sharma",
        pic: "https://images.unsplash.com/photo-1521566652839-697aa473761a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=871",
        bio: "Aesthetic soul 🌸 | Living life one sunset at a time 🌅"
    },
    {
        name: "Arjun Patel",
        pic: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870",
        bio: "Explorer 🌍 | Music. Travel. Repeat 🎶✈️"
    },
    {
        name: "Sneha Nair",
        pic: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=688",
        bio: "Book lover 📚 | Introvert with loud thoughts 💭"
    },
    {
        name: "Vikram Singh",
        pic: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
        bio: "Fitness addict 🏋️ | Building strength inside & out 💯"
    }, 
     {
        name: "Sonakshi Sinha",
        pic: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDB8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
        bio: "beauty gorgeous 🏋️ | Building strength inside & out 💯"
    },

];

function showUsers(arr){
    arr.forEach(function(user){
        // create the card div 
        const card = document.createElement("div"); 
        card.classList.add("card") ; 

        // create img 
        const img = document.createElement("img");  
        img.src = user.pic;
        img.classList.add("bg-img"); 

        // create blurred layer 
        const blurredlayer = document.createElement("div") ; 
        blurredlayer.style.backgroundImage = `url(${user.pic})`
        blurredlayer.classList.add("blurred-layer"); 

        // create content div 
        const content = document.createElement("div") ; 
        content.classList.add("content") 

        // create h3 and para  
        const heading = document.createElement("h3"); 
        heading.textContent = user.name  

        const para = document.createElement("p") ; 
        para.textContent = user.bio  

        // append heading and para to content 
        content.appendChild(heading); 
        content.appendChild(para) ; 

        // append all to card  
        card.appendChild(img) ; 
        card.appendChild(blurredlayer) ; 
        card.appendChild(content) ; 

        // finally append the card to the body of any cpnatainer 

        document.querySelector("#cards").appendChild(card) ; 

    })
} 

showUsers(users);  

let inp = document.querySelector("#input") 
inp.addEventListener("input" , function(){ 
   let newUsers =  users.filter(function(user){
    return user.name.startsWith(inp.value);
    });  

    

    document.querySelector("#cards").innerHTML = "" 
    showUsers(newUsers);
});