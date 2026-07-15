function reverseString(str: string): string {
    let reversedStr = '';
    for (let i = 0; i < str.length; i++) {
        reversedStr = str[i] + reversedStr;
    }
    return reversedStr;
}

const inputString = "Hello, World!";
const outputString = reverseString(inputString);
console.log(outputString); // Output: !dlroW ,olleH