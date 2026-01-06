const input = document.querySelector('#search-input');
const button = document.querySelector('#search-btn');
const profile = document.querySelector('#profile-card');
const errorMsg = document.querySelector('#error-msg');

const avatar = document.querySelector('#user-avatar');
const name = document.querySelector('#user-name');
const login = document.querySelector('#user-login');
const bio = document.querySelector('#user-bio');
const modeBtn = document.querySelector('#mode-btn');

modeBtn.addEventListener('click', () => {
    
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        modeBtn.innerText = "☀️";
    } else {
        modeBtn.innerText = "🌙";
    }
 });

button.addEventListener('click', async() => {
     const userName = input.value.trim();

     if (!userName) {
         alert("Please enter a username!");
         return;
     }

     try{
        const response = await fetch (`https://api.github.com/users/${userName}`);
        const data = await response.json();
       
        if(data.message === "Not Found"){
            errorMsg.style.display = "block"; //shows error
            profile.style.display = "none"; //hide card
        }
        else{
            errorMsg.style.display = "none"; //hide error
            profile.style.display = "block"; //shows card

            //fill data
            avatar.src = data.avatar_url;
            name.innerText = data.name||data.login;
            login.innerText = `@${data.login}`;
            bio.innerText = data.bio || "no bio available"
        }
    } catch(error){
        console.log("network error", error);
    }    
});
