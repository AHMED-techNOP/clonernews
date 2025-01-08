
async function getData(url) {
    const response = await fetch(url);
    const json = await response.json();
    return json;
  }
  
  let jIndex = 0;
  let maxItemC = 0;
  let maxItemJ = 0;
  let maxItemP = 0;
  let maxItemS = 0;
  
  let clicked = 'story';
  
  const displayStories = async () => {
    if (maxItemS === 0) {
      maxItemS = await getData('https://hacker-news.firebaseio.com/v0/maxitem.json?print=pretty');
    }
  
    let count = 0;
  
    while (maxItemS > 0) {
      const story = await getData(`https://hacker-news.firebaseio.com/v0/item/${maxItemS}.json`);
      maxItemS--;
  
      if (story.type !== "story" || story.type === undefined) {
        continue;
      }
  
      const storyDiv = document.createElement('div');
      storyDiv.innerHTML = `
          <h5>By: ${story.by}</h5>
          <h6>At: ${(new Date(story.time * 1000).toUTCString())}</h6>
          <h6>Title: <a href="${story.url || ''}">${story.title || ''}</a></h6>
          <p>${story.text || ''}</p>
          <h6>Type: ${story.type}</h6>
          <button class="comments-btn">Comments: ${(story.kids ? story.kids.length : '0')}</button>
          <button>${story.score} Score</button>
          <hr/>
      `;
  
      const commentsBtn = storyDiv.querySelector('.comments-btn');
      commentsBtn.addEventListener('click', async () => {
        const popup = document.createElement('div');
        popup.className = 'popup';
  
        const commentsContent = document.createElement('div');
        commentsContent.className = 'popup-content';
        commentsContent.innerHTML = `
        <span class="close">&times;</span>
        <div class="comments-list"></div>
        `;
  
        if (story.kids) {
          for (const commentId of story.kids) {
            const comment = await getData(`https://hacker-news.firebaseio.com/v0/item/${commentId}.json`);
            commentsContent.querySelector('.comments-list').innerHTML += `
              <div class="comment">
                  <h4>By: ${comment.by}</h4>
                  <p>${comment.text || ''}</p>
                  <small>${new Date(comment.time * 1000).toUTCString()}</small>
                  <hr>
              </div>
            `;
          }
        }
  
        popup.appendChild(commentsContent);
        document.body.appendChild(popup);
  
        popup.querySelector('.close').addEventListener('click', () => popup.remove());
      });
  
      document.body.querySelector('.container').appendChild(storyDiv);
      count++;
  
      if (count === 6) {
        break;
      }
    }
  };
  
  async function displayJobs() {
    if (maxItemJ === 0) {
        maxItemJ = await getData('https://hacker-news.firebaseio.com/v0/maxitem.json?print=pretty');
      }
    
      let count = 0;
    
      while (maxItemJ > 0) {
        const story = await getData(`https://hacker-news.firebaseio.com/v0/item/${maxItemJ}.json`);
        maxItemJ--;
    
        if (story.type !== "job" || story.type === undefined) {
          continue;
        }
  
      const jobDiv = document.createElement('div');
      jobDiv.innerHTML = `
          <h5>By: ${story.by}</h5>
          <h6>At: ${(new Date(story.time * 1000).toUTCString())}</h6>
          <h6>Title: <a href="${story.url || ''}">${story.title || ''}</a></h6>
          <p>${story.text || ''}</p>
          <h6>Type: ${story.type}</h6>
          <button class="comments-btn">Comments: ${(story.kids ? story.kids.length : '0')}</button>
          <button>${story.score} Score</button>
          <hr />
      `;
  
      const commentsBtn = jobDiv.querySelector('.comments-btn');
      commentsBtn.addEventListener('click', async () => {
        const popup = document.createElement('div');
        popup.className = 'popup';
  
        const commentsContent = document.createElement('div');
        commentsContent.className = 'popup-content';
        commentsContent.innerHTML = '<span class="close">&times;</span><div class="comments-list"></div>';
  
        if (story.kids) {
          for (const commentId of story.kids) {
            const comment = await getData(`https://hacker-news.firebaseio.com/v0/item/${commentId}.json`);
            if (comment) {
              commentsContent.querySelector('.comments-list').innerHTML += `
                <div class="comment">
                    <h4>By: ${comment.by}</h4>
                    <p>${comment.text || ''}</p>
                    <small>${new Date(comment.time * 1000).toUTCString()}</small>
                    <hr>
                </div>
              `;
            }
          }
        }
  
        popup.appendChild(commentsContent);
        document.body.appendChild(popup);
  
        popup.querySelector('.close').addEventListener('click', () => popup.remove());
      });
  
      document.body.querySelector('.container').appendChild(jobDiv);
      count++;
      if (count === 5) break;
    }
  }



  
  const displayComment = async () => {
    if (!maxItemC) {
      maxItemC = await getData('https://hacker-news.firebaseio.com/v0/maxitem.json?print=pretty');
    }
  
    let count = 0;
    while (maxItemC > 0) {
      const comment = await getData(`https://hacker-news.firebaseio.com/v0/item/${maxItemC}.json`);
      maxItemC--;
  
      if (comment.type !== "comment" || comment.type === undefined) {
        continue;
      }
  
      const commentDiv = document.createElement('div');
      commentDiv.className = 'comment';
      commentDiv.innerHTML = `
          <h2>Comment</h2>
          <h3>${comment.by}</h3>
          <h6>At: ${(new Date(comment.time * 1000).toUTCString())}</h6>
          <p>${comment.text}</p>
          <h6>Type: ${comment.type}</h6>
          <button>View Parent Story</button>
          <hr />
      `;
      const button = commentDiv.querySelector('button');
      button.addEventListener('click', () => showParentStory(comment.parent));
  
      document.body.querySelector('.container').appendChild(commentDiv);
      count++;
  
      if (count === 5) {
        break;
      }
    }
  };
  

const displayPolls = async () => {

    if(!maxItemP){
      maxItemP = await getData('https://hacker-news.firebaseio.com/v0/maxitem.json?print=pretty');
    }
       let count = 0;
      while (maxItemP > 0) {
          const poll = await getData(`https://hacker-news.firebaseio.com/v0/item/${maxItemP}.json`);
          maxItemP--;
          if (poll.type !== "poll" || poll.type === undefined) {
              continue;
          }
          const pollDiv = document.createElement('div');
          pollDiv.className = 'poll';
          pollDiv.innerHTML = `
              <h2>poll</h2>
              <h3>${poll.by}</h3>
              <h6>At: ${(new Date(poll.time * 1000).toUTCString())}</h6>
              <p>${poll.text}</p>
              <h6>Type: ${poll.type}</h6>
               <button class="comments-btn">Comments: ${(poll.kids ? poll.kids.length : '0')}</button>
              <button>${poll.score} Score</button>
              <hr/>
          `;
          const button = pollDiv.querySelector('.comments-btn');
          button.addEventListener('click', () => showParentStory(poll.parent));
    
          document.body.querySelector('.container').appendChild(pollDiv);
          count++;
    
          if (count === 5) {
              break;
          }
      }
    };
    
    


    const showParentStory = async (parentId) => {
        const parent = await getData(`https://hacker-news.firebaseio.com/v0/item/${parentId}.json`);
        const popup = document.createElement('div');
        popup.className = 'popup';
        popup.innerHTML = `
            <div class="popup-content">
                <span class="close">&times;</span>
                <h3>${parent.by || 'No title'}</h3>
                <p>${parent.text || ''}</p>
            </div>
        `;
      
        document.body.appendChild(popup);
      
        popup.querySelector('.close').addEventListener('click', () => popup.remove());
      };
      
      let isLoading = false;
      
      function loadMore() {
        if (isLoading) return;
        isLoading = true;
      
        if (clicked === 'stories') {
            displayStories();
        } else if (clicked === 'comments') {
            displayComment();
        } else if (clicked === 'jobs') {
            displayJobs();
        } else if (clicked === 'polls') {
            displayPolls();
        }
        
        setTimeout(() => {
            isLoading = false;
        }, 5000);
      }
      
      function handleScroll() {
        if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100) {
            loadMore();
        }
      }
      
      document.querySelector('#jobs').addEventListener('click', () => {
        clicked = 'jobs';
        console.log("Job clicked");
      
        document.body.querySelector('.container').textContent = ''; 
        document.querySelector('#jobspan').textContent = '0';
        maxItemS = 0; 
        displayJobs();
      });
      
      document.querySelector('#stories').addEventListener('click', () => {
        clicked = 'stories';
      
        document.body.querySelector('.container').textContent = '';
        document.querySelector('#storyspan').textContent = '0';
        maxItemC = 0; 
        maxItemJ = 0; 
        maxItemP = 0; 
        displayStories();
      });
      
      document.querySelector('#comments').addEventListener('click', () => {
        clicked = 'comments';
      
        document.body.querySelector('.container').textContent = '';
        document.querySelector('#commentspan').textContent = '0';
        maxItemS = 0; 
        displayComment();
      });
      
      document.querySelector('#polls').addEventListener('click', () => {
        clicked = 'polls';
      
        document.body.querySelector('.container').textContent = '';
        document.querySelector('#pollspan').textContent = '0';
        maxItemS = 0; 
        displayPolls();
      });
      
      async function isThereNewStorie() {
        let lastItem = await getData('https://hacker-news.firebaseio.com/v0/maxitem.json');
      
        setInterval(async () => {
          let newItem = await getData('https://hacker-news.firebaseio.com/v0/maxitem.json');
          
          if (newItem != lastItem) {
            const y = newItem;
            let x = newItem - lastItem;
            while (x > 0) {
              const post = await getData(`https://hacker-news.firebaseio.com/v0/item/${newItem}.json`);
              if (post.type == 'story') {
                const span = document.querySelector('#storyspan');
                if (parseInt(span.textContent) >= 9) {
                  span.textContent = '9+';
                } else {
                  span.textContent = parseInt(span.textContent) + 1;
                }
              } else if (post.type == 'job') {
                const span = document.querySelector('#jobspan');
                if (parseInt(span.textContent) >= 9) {
                  span.textContent = '9+';
                } else {
                  span.textContent = parseInt(span.textContent) + 1;
                }
              } else if (post.type == 'comment') {
                const span = document.querySelector('#commentspan');
                if (parseInt(span.textContent) >= 9) {
                  span.textContent = '9+';
                } else {
                  span.textContent = parseInt(span.textContent) + 1;
                }
              } else if (post.type == 'poll') {
                const span = document.querySelector('#pollspan');
                if (parseInt(span.textContent) >= 9) {
                  span.textContent = '9+';
                } else {
                  span.textContent = parseInt(span.textContent) + 1;
                }
              }
              x--;
              newItem--;
            }
            lastItem = y;
          }
        }, 5000);
      }
      
      window.addEventListener('scroll', handleScroll);
      
      let flag = false;
      displayStories(); 
      isThereNewStorie(); 
      