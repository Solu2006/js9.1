let text = prompt("Bir metn daxil edin:");
let numberYes = false;
for (let i=0; i < text.length; i++) {
    const symbol = text[i];
    if (symbol >= "0" && symbol <= "9") {
        numberYes = true;
        break;
    }
}
if (numberYes) {
    console.log("Metnde reqem var");
} else {
    console.log("Metnde reqem yoxdur");
}