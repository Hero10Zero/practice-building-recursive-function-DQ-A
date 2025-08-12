function reverseString(str){
    if (str.length === 0){
        return str;
    }
    let sliced = str.slice(str.length-1);
    console.log(sliced);
    return reverseString(str.slice(0, str.length-1));
}
reverseString("DanielTosh");