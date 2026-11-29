// for log of logs vs for log in logs
// in iterates properties of object, of iterates elements of array

lengthOfLongestSubstring("abcrbcbb"); // 3
lengthOfLongestSubstring("bbbbb");    // 1
lengthOfLongestSubstring("pwwkew");   // 3
lengthOfLongestSubstring("abba");     // 2
lengthOfLongestSubstring("abcadef");  // 6
lengthOfLongestSubstring("");         // 0

function lengthOfLongestSubstring(s: string): number {
  let currentLength: number = 0;
  let maxLength: number = 0;
  let leftIndex: number = 0;
  const previousLetters: Record<string, number> = {};
  for(let i: number = 0; i < s.length; i++ ){
    if(s[i] in previousLetters){
      if (i - previousLetters[s[i]] == 1){
        leftIndex = i;
      } else if (previousLetters[s[i]] >= leftIndex){
        leftIndex = previousLetters[s[i]]+1;
      }
    }
    previousLetters[s[i]] = i;
    currentLength = i - leftIndex + 1;
    if (currentLength > maxLength) maxLength = currentLength;
  }
  return maxLength;
}