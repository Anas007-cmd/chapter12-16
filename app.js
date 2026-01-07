

var character = prompt("Enter a character: ");


if (character >= '0' && character <= '9') {
  alert(character + " is a number.");
}
 else if (character >= 'A' && character <= 'Z') {
  alert(character + " is an uppercase letter.");
}
 else if (character >= 'a' && character <= 'z') {
  alert(character + " is a lowercase letter.");
}
 else {
  alert(character + " is not a number, uppercase letter, or lowercase letter.");
}




var num1 = +prompt("Enter the first integer: ");
var num2 = +prompt("Enter the second integer: ");


if (num1 > num2) {
  alert (num1 + " is larger than " + num2);
} 
else if (num1 < num2) {
  alert (num2 + " is larger than " + num1);
} 
else if (num1 && num2) {
  alert (num1 + " and " + num2 + " are equal.");
}
else {
    alert(num1 +" & " + num2 + " is not a number");
}

var number = +prompt(`Enter a number`)

if(number > 0){
    alert(number +` is positive`)
}
else if (number < 0){
    alert(number +` is nagitive`)
}
else {
    alert(`Please Enter a number`)
}



var character = +prompt(`Enter Something`)


if  (character.toUpperCase){
    alert(character)
}
else if (character.toLocaleLowerCase){
    alert(character)
}
else {
    alert(character +` is not valid`)
}


var registerEmail  = 'login123@gmail.com'
var registeredPassword  =  'password123'

var useremail = prompt('Enter your email to login')
var userpassword = prompt('Enter your password to login')

if(useremail === registerEmail && userpassword === registeredPassword) {
    alert('Login Success')
} else {
    alert('Invalid Email / Password')
}


var usertime =+prompt(`Enter a current hour` , 12 );
var hour = 12;

if (usertime < 15) {
  alert ("Good day")
} else {
  alert ("Good evening")
}