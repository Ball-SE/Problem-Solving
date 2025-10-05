function reverseString(text) {
    let reversed = "";
    for(let i = 0; i < text.length; i++) {
        reversed = text[i] + reversed;
    }
    return reversed;
 };
 
 let result1 = reverseString("hello");
 console.log(result1); // "olleh"
 
 let result2 = reverseString("TechUp");
 console.log(result2); // "pUhceT"