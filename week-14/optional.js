function isPalindrome(word) {
    if(word.length === 0) {
        return false;
    }
    for(let i = 0; i < word.length; i++) {
        if(word[i] !== word[i-1]){
            return false;
        }
    }
    return true;
 };
 
 let result1 = isPalindrome("madam");
 console.log(result1); // true
 
 let result2 = isPalindrome("hello");
 console.log(result2); // false

 //ยังไม่ได้
 