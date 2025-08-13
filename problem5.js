function calculateSleepTime(numbers) {
  let sumOfTimes = 0;
  for (const num of numbers) {
    sumOfTimes = sumOfTimes + num;
  }
  const sleepHour = Math.floor(sumOfTimes / 3600);
  const remainingTime = sumOfTimes % 3600;
  const sleepMinute = Math.floor(remainingTime / 60);
  const remainingTime2 = remainingTime % 60;
  const sleepSecond = Math.floor(remainingTime2);
  const countSleepingTime = {
    hour: sleepHour,
    minute: sleepMinute,
    second: sleepSecond,
  };
  return countSleepingTime;
}

const sleepTime = [1000, 2000, 725];
const result = calculateSleepTime(sleepTime);
console.log(result);
