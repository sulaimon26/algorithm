let sentence=("Always a player of CODM undefeated(.)")
length=0;
words=1;
vowels=0;
for (let ch of sentence) {
    length++;

    if (ch === " ") {
      words++; 
    }

    if ("aeiouAEIOU".includes(ch)) {
      vowels++; 
    }

    if (ch === ".") {
      break;     }
  }
 console.log("lenght of sentence=", length)
 console.log("number of words =", words)
 console.log("number of vowels=", vowels)