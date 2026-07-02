let date = new Date();
const hour = date.getHours();
console.log (`${hour} часов`)
function hourss() {
    if (hour < 4) {
        console.log ('ночь')
    }
    else if (hour < 12) {
        console.log ('утро')
    }
    else if (hour < 18) {
        console.log ('день')
    }
    else if (hour <= 23) {
        console.log('вечер')
    }
}
hourss()


//////////////////////////////////////////


let text = ' JavaScript — это круто! '
console.log (text.trim())
// let mas = text.split('')
// mas.shift()
// mas.pop()
// console.log (mas.join(''))
let mass = text.slice(1, -1).toUpperCase()
console.log (mass)


////////////////////////////////////////////


let birth = new Date ('2023.11.11')
let now = new Date()
let age = now.getFullYear() - birth.getFullYear();
console.log(`Вам ${age} лет`);


///////////////////////////////////////////////////


let name = "Иванов Иван Иванович"
let a = name.split(/\s+/)
console.log(a)
let surname = a[0];
let name1 = a[1][0].toUpperCase();
let otchestvoName = a[2][0].toUpperCase()
console.log (`${surname} ${name1}.${otchestvoName}.`)

///////////////////////////////////////////////////////


function countWords(str) {
    const words = str.split(/\s+/);
    return words.length;
}
console.log(countWords('привет мир'))



//  .-') _    ('-. .-.   ('-.           ('-.       .-') _  _ .-') _   
// (  OO) )  ( OO )  / _(  OO)        _(  OO)     ( OO ) )( (  OO) )  
// /     '._ ,--. ,--.(,------.      (,------.,--./ ,--,'  \     .'_  
// |'--...__)|  | |  | |  .---'       |  .---'|   \ |  |\  ,`'--..._) 
// '--.  .--'|   .|  | |  |           |  |    |    \|  | ) |  |  \  ' 
//    |  |   |       |(|  '--.       (|  '--. |  .     |/  |  |   ' | 
//    |  |   |  .-.  | |  .--'        |  .--' |  |\    |   |  |   / : 
//    |  |   |  | |  | |  `---.       |  `---.|  | \   |   |  '--'  / 
//    `--'   `--' `--' `------'       `------'`--'  `--'   `-------'  


// .__  /\               __     .__                           .___
// |__| )/   _____     _/  |_   |__|  _______     ____      __| _/
// |  |     /     \    \   __\  |  |  \_  __ \  _/ __ \    / __ | 
// |  |    |  Y Y  \    |  |    |  |   |  | \/  \  ___/   / /_/ | 
// |__|    |__|_|  /    |__|    |__|   |__|      \___  >  \____ | 
//               \/                                  \/        \/ 