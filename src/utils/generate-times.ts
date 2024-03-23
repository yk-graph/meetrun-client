const generateTimes = () => {
  const selectTimes: string[] = []
  const hours = Array.from(Array(24).keys()) // 時の配列
  const minutes = ['00', '30'] // 分の配列

  hours.forEach((hour) => {
    minutes.forEach((minute) => {
      selectTimes.push(`${hour}:${minute}`)
    })
  })

  return selectTimes
}

export default generateTimes
