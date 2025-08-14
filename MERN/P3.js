function findLargest(numbers)
{
  let largest = numbers[0];
  for (let num of numbers) 
  {
    if (num > largest) 
    {
      largest = num;
    }
  }
  return largest;
}

const arr = [3, 9, 2, 5, 7];
console.log(findLargest(arr));  
