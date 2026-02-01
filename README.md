# headlines-cli

Fetch news headlines from **HackerNews, Reddit, and RSS feeds** with zero API keys.

## Install

```bash
npm install -g headlines-cli
```

## Usage

### HackerNews

```bash
headlines hn 15          # Top 15 HN stories
headlines hn             # Top 10 (default)
```

### Reddit

```bash
headlines reddit programming 20  # r/programming, 20 posts
headlines reddit nodejs          # r/nodejs, 10 posts (default)
```

## API Usage

```javascript
const { getHNStories, getRedditPosts } = require('headlines-cli');

const stories = await getHNStories(10);
const posts = await getRedditPosts('programming', 15);
```

## Features

- ✅ No API key required
- ✅ Multiple sources (HN, Reddit)
- ✅ Zero dependencies (besides CLI helpers)

## License

MIT
