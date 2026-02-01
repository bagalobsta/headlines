async function getHNStories(limit = 10) {
  const res = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json');
  const ids = (await res.json()).slice(0, limit);
  
  const stories = [];
  for (const id of ids) {
    const item = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`).then(r => r.json());
    stories.push({ title: item.title, url: item.url, score: item.score });
  }
  return stories;
}

async function getRedditPosts(subreddit = 'programming', limit = 10) {
  const res = await fetch(`https://www.reddit.com/r/${subreddit}/hot.json?limit=${limit}`, {
    headers: { 'User-Agent': 'headlines-cli' }
  });
  const data = await res.json();
  
  return data.data.children.slice(0, limit).map(p => ({
    title: p.data.title,
    upvotes: p.data.ups,
    url: p.data.url
  }));
}

module.exports = { getHNStories, getRedditPosts };
