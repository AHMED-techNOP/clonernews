const storiesURL = "https://hacker-news.firebaseio.com/v0/topstories.json?print=pretty";
//const JobsItems = 'https://hacker-news.firebaseio.com/v0/jobstories.json?print=pretty'
// const maxid = 'https://hacker-news.firebaseio.com/v0/maxitem.json'
// const item = 'https://hacker-news.firebaseio.com/v0/item/'

async function GetStories() {
    const responseStories = await fetch(storiesURL);
    return await responseStories.json();
}
let Stories = await GetStories()
let five = []
let newtime = new Date().getTime()
const button = document.createElement('button')

let start = 0
let end = 5
async function j(Stories) {
    Stories = Stories.slice(start, end)
    let fiveStories = document.createElement("div")
    for (let i = 0; i < Stories.length; i++) {
        let fivestory = await fetch("https://hacker-news.firebaseio.com/v0/item/" + Stories[i] + ".json?")
        five = await fivestory.json();
        console.log(five);
        fiveStories.innerHTML += `<sub>
        ${five.score} points
        by ${five.by}
        ${Math.floor((newtime - (five.time * 1000)) / (1000 * 60))} minutes ago 
        <span data-id="${five.id}">${five.descendants} comments</span>
        <a href=${five.url}>${five.title}</a><br>
        </sub>
        <br><br>`
        fiveStories.innerHTML += `<br><br>`
        fiveStories.append(five.url)
        document.body.append(fiveStories)
    }
    button.innerHTML = 'Show more'
    document.body.appendChild(button)
}
j(Stories)

const morestorys = document.querySelector("button")
morestorys.addEventListener('click', async function (moredata) {
    start += 5
    end += 5
   await j(moredata.Stories.slice(start, end))
})