// функция проверки длины строки
function checkStringLength(str, maxLength) {
  return str.length <= maxLength;
}

// функция проверки палиндрома
function isPalindrome(str) {
  const cleanStr = str.replaceAll(' ', '').toLowerCase();
  const reversedStr = cleanStr.split('').reverse().join('');
  return cleanStr === reversedStr;
}

console.log(checkStringLength('kekstagram', 10));
console.log(isPalindrome('шалаш'));
