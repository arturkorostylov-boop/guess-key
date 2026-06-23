const keyButtons = [...document.querySelectorAll('.key')]
console.log(keyButtons)
const body = document.body
// let currentKey = '2'
let currentKey
// console.dir(keyButtons[2])
// console.log(keyButtons[2].dataset)
// console.log(keyButtons[2].dataset.key)

// const testArray = [20, 10, 30, 40, 50]
// const newArray = testArray.map((item)=>{
// return item+1
// })
// console.log(newArray);
// console.log(testArray);
const keys = keyButtons.map((button) => {
    return button.dataset.key
})
console.log(keys);
const keyToButton = keyButtons.reduce((accumulator, button) => {
    const currentButton = button.dataset.key
    accumulator[currentButton] = button
    return accumulator

}, {})
console.log(keyToButton);
keyButtons.forEach((keyButton) => {
    keyButton.addEventListener('click', (event) => {
        console.log(event.target.textContent);
        checkedKey(event.target.textContent)

    })
})

body.addEventListener('keyup', (event)=>{
console.log(event.key);
checkedKey(event.key)
})

const checkedKey = (inputKey) => {
    if (inputKey.toUpperCase() === currentKey) {
        console.log('You guessed it');
        setRandomKey()
    } else {
        console.log('Wrong key clicked');

    }
}

const setRandomKey = ()=>{
    if (currentKey ) {
        keyToButton[currentKey].classList.remove('jiggle')
    }
    const randomIndex = Math.floor(Math.random()*keys.length)
    console.log(`randomIndex:${randomIndex}`);
  currentKey = keys[randomIndex]
    keyToButton[currentKey].classList.add('jiggle')
}
setRandomKey()