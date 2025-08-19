const passwordBox=document.getElementById("password");
const generateBtn=document.querySelector(".generate-btn");
const copyIcon=document.querySelector(".copy-icon");

const length=16;


const upperCase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase="abcdefghijklmnopqrstuvwxyz";
const numbers="0123456789";
const symbols="!@#$%^&*()_+[]{}|;:,.<>?";



function generatePassword(){
    const allCharacters=upperCase+lowerCase+numbers+symbols;
    let password="";
    for(let i=0;i<length;i++){
        const randomIndex=Math.floor(Math.random()*allCharacters.length);
        password+=allCharacters[randomIndex];
    }
    passwordBox.value=password;
}


function copyPassword(){
    passwordBox.select();
    document.execCommand("copy");
}