// Reverese String

const string = 'abcdef'

// function reverseString(string) {
//     return string.split("").reverse().join("")
// }

function reverseString(str) {
    let res = "";
    for (const ch of str) {
        res = ch + res;
    }
    return res;
}


// Check If string is Palindrome

const palindrome = 'level'

// function isPalindrome(palindrome) {
//     let i = 0;
//     let j = palindrome.length - 1;
//     while (i < j) {
//         if (palindrome[i] !== palindrome[j]) return false;
//         j--;
//         i++;
//     }
//     return true
// }

// console.log(isPalindrome(palindrome))

// Remove Duplicates from string

const dupilcate = "aabbccddeeff"

// function removeDuplicates(dupilcate) {
//     let n = dupilcate.length;
//     let st = new Set();
//     for (let i = 0; i < n; i++) {
//         st.add(dupilcate[i]);
//     }
//     let ans = '';
//     for (let s of st) {
//         ans = ans + s;
//     }
//     return ans
// }

// console.log(removeDuplicates(dupilcate))

const repeating = "aabbcddee"

// function findNonRepeatingCharacter(repeating) {
//     let n = repeating.length;
//     let mp = new Map();
//     for (let i = 0; i < n; i++) {
//         mp.set(repeating[i], (mp.get(repeating[i]) || 0) + 1);
//     }
//     for (let [key, value] of mp) {
//         if (value === 1) return key;
//     }
//     return -1;
// }

// console.log(findNonRepeatingCharacter(repeating));

const firstRepeating = "abcdabcd";

// function findFirstRepeatingCharacter(firstRepeating) {
//     let n = firstRepeating.length;
//     let seen = new Set();
//     for (let i = 0; i < n; i++) {
//         if (seen.has(firstRepeating[i])) {
//             return firstRepeating[i];
//         } else {
//             seen.add(firstRepeating[i]);
//         }
//     }
//     return -1;
// }

// console.log(findFirstRepeatingCharacter(firstRepeating));

const occurance = "aabcdddddeeefffffffffgghhhhi"

// function findOccurance(occurance) {
//     let n = occurance.length;
//     let mp = new Map();
//     for (let i = 0; i < n; i++) {
//         mp.set(occurance[i], (mp.get(occurance[i]) || 0) + 1)
//     }
//     let ans = {};
//     for (let [key, value] of mp) {
//         ans[key] = value;
//     }
//     return ans
// }

// console.log(findOccurance(occurance))

const sentence = "Hello world";

// function reverseWordInSentence(sentence) {
//     let res = ' ';
//     word = ''
//     for (let ch of sentence) {
//         if (ch === ' ') {
//             res = reverseString(word) + ch;
//             word = '';
//         } else {
//             word = word + ch;
//         }
//     }
//     res += reverseString(word);
//     return res;
// }

// console.log(reverseWordInSentence(sentence));

// let str1 = 'silent'
// let str2 = 'listen'

// function isAnagrams(str1, str2) {
//     if (str1.length !== str2.length) return false;
//     let mp1 = new Map();
//     let mp2 = new Map();
//     for (let i = 0; i < str1.length; i++) {
//         mp1.set(str1[i], (mp1.get(str1[i]) || 0) + 1)
//         mp2.set(str2[i], (mp2.get(str2[i]) || 0) + 1)
//     }
//     for (let [key, value] of mp1) {
//         if (!mp2.has(key) || mp2.get(key) !== value) return false;
//     }
//     return true;
// }

// console.log(isAnagrams(str1, str2))

const longestSub = 'pwwkew';

// Brute Solution
function findLongestSubstring(longestSub) {
    let n = longestSub.length;
    let max = 0;
    let longest = '';
    for (let i = 0; i < n; i++) {
        for (let j = i; j < n; j++) {
            let sub = longestSub.slice(i, j + 1);
            let set = new Set(sub);
            if (sub.length === set.size) {
                if (sub.length > max) {
                    max = sub.length;
                    longest = sub;
                }
            }
        }
    }
    return longest;
}

// Optiomal Solution 

// function findLongestSubstring(str) {
//     let n = str.length
//     let max = 0;
//     let l = 0;
//     let map = new Map()
//     for (let r = 0; r < n; r++) {
//         if (map.has(str[r])) {
//             l = Math.max(l, map.get(str[r]))
//         }
//         map.set(str[r], r);
//         if (r - l + 1 > max) {
//             max = r - l + 1;
//         }
//     }
//     return str.slice(l, max + 1)
// }

// console.log(findLongestSubstring(longestSub));

// Most frequent characters

const mostFreq = 'aabbbc'

function findMostFrequentlyChar(mostFreq) {
    let map = new Map();
    for (let s of mostFreq) {
        map.set(s, (map.get(s) || 0) + 1)
    }
    let max = 0;
    let maxKey = 0;
    for (let [key, value] of map) {
        if (value > max) {
            max = value;
            maxKey = key;
        }
    }
    return maxKey;
}

// console.log(findMostFrequentlyChar(mostFreq))

// const str1 = 'abcd';
// const str2 = 'bcda';

// Brute
// function checkRotation(str1, str2) {
//     let n = str1.length;
//     for (let i = 0; i < n; i++) {
//         let s1 = str1.slice(0, i + 1);
//         let s2 = str1.slice(i + 1, n);
//         if (s2 + s1 === str2) return true;
//     }
//     return false;
// }

// Optimal
function checkRotation(str1, str2) {
    if (str1.length !== str2.length) return false;
    return (str1 + str1).includes(str2);
}

// console.log(checkRotation(str1, str2))

const prefix = ["flower", "flow", "flight"];

function longestPrefix(prefix) {
    let ans = ''
    let n = prefix[0].length;
    for (let i = 0; i < n; i++) {
        let ch = prefix[0][i];
        for (let j = 1; j < prefix.length; j++) {
            if (i >= prefix[j].length || prefix[j][i] !== ch) {
                return ans;
            }
        }
        ans += ch;
    }
    return ans;
}

// console.log(longestPrefix(prefix))

// Acronym 
const acronym = "as soon as possible"

function conveertAcronym(a) {
    let ans = '';
    let take = true
    for (let ch of a) {
        if (ch === ' ') {
            take = true
        } else if (take) {
            ans += ch.toLocaleUpperCase()
            take = false;
        }
    }
    return ans;
}

// console.log(conveertAcronym(acronym));

// Count Words

// const words = "as soon as possible"

// function countWords(w) {
//     let ans = 0;
//     let take = true;
//     for (let ch of w) {
//         if (ch === ' ') {
//             take = true;
//         } else if (take) {
//             ans++;
//             take = false;
//         }
//     }
//     return ans;
// }

// console.log(countWords(words));

