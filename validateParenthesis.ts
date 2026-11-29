// Use an stack (array) (){[]}
function isValid(s: string): boolean {
  let result: boolean = false;
  const brackets = new Map<string, string>([
    [")","("],
    ["}","{"],
    ["]","["]
  ]);
  const stack: string[] = [];
  const stringLen: number = s.length;
  if (stringLen % 2 !== 0){
    return result;
  }
  for(let i: number = 0; i < stringLen; i++){
    const isClosed: boolean = brackets.has(s[i]);
    if (isClosed){
      if (brackets.get(s[i]) === stack.at(-1)){
        stack.pop();
      } else {
        return result;
      }
    } else {
      stack.push(s[i]);
    }
  }
  if(stack.length === 0) result = true;
  return result;
}
