const box = document.querySelector('.box')
async function newCards() {
    try {
        let cards = await fetch("https://jsonplaceholder.typicode.com/comments")
        let data = await cards.json()
        data.forEach(elements => {
            
            let card = document.createElement('div'),
                name = document.createElement('p'),
                gmail = document.createElement('a'),
                text = document.createElement('p');
            name.innerHTML = `Name : ${elements.name}`
            gmail.setAttribute('href',`mailto:${elements.email}`)
            gmail.innerHTML = `${elements.email}`
            text.innerHTML = `${elements.body}`
            card.append(name,gmail,text)
            box.append(card)
            console.log(gmail);
            
        });
    } catch (error) {
        
    }
}
newCards()