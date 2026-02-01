#!/usr/bin/env node

const { program } = require('commander');
const chalk = require('chalk');

program
  .name('headlines')
  .description('Fetch news headlines from HackerNews, Reddit, RSS feeds')
  .version('1.0.0');

program
  .command('hn [limit]')
  .description('Top stories from HackerNews')
  .action(async (limit = 10) => {
    try {
      const res = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json');
      const ids = (await res.json()).slice(0, limit);
      
      console.log(chalk.cyan('\n📰 HackerNews Top Stories\n'));
      
      for (const id of ids) {
        const item = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`).then(r => r.json());
        console.log(`${chalk.yellow(item.title)}`);
        console.log(`${chalk.gray('  ↑ ' + (item.score || 0) + ' | ' + item.url)}\n`);
      }
    } catch (err) {
      console.log(chalk.red(`Error: ${err.message}`));
      process.exit(1);
    }
  });

program
  .command('reddit [subreddit] [limit]')
  .description('Hot posts from a subreddit')
  .action(async (subreddit = 'programming', limit = 10) => {
    try {
      const res = await fetch(`https://www.reddit.com/r/${subreddit}/hot.json?limit=${limit}`, {
        headers: { 'User-Agent': 'headlines-cli' }
      });
      const data = await res.json();
      
      console.log(chalk.cyan(`\n🔥 r/${subreddit} Hot\n`));
      
      data.data.children.slice(0, limit).forEach(post => {
        const p = post.data;
        console.log(`${chalk.yellow(p.title)}`);
        console.log(`${chalk.gray('  ↑ ' + p.ups + ' | ' + (p.url || 'text post'))}\n`);
      });
    } catch (err) {
      console.log(chalk.red(`Error: ${err.message}`));
      process.exit(1);
    }
  });

program.parse(process.argv);
