const bodyElement = document.querySelector('body')
// console.log(bodyElement);
// bodyElement.addEventListener('click', ()=>{
//     console.log('this is a click on body');
    
// })
bodyElement.addEventListener('keydown', (event)=>{
    console.log('the key is going down');
    console.log(event);
})
bodyElement.addEventListener('keyup', (event)=>{
    console.log('the key is going up');
    console.log(event);
})
bodyElement.addEventListener('keypress', (event)=>{
    console.log('the key is being pressed');
    console.log(event);
    console.log(event.key);
    
})