function twoSum(nums: number[], target: number): number[] {
  const previousNums = new Map<number,number>();
  for(let i: number = 0; nums.length > i; i++){
    const complement: number = target - nums[i];

    if(previousNums.has(complement)){
      return [previousNums.get(complement)!, i];
    }

    previousNums.set(nums[i], i);
  }
  throw new Error("No two sum solution found");
}