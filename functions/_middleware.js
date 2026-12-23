const AI_BOTS = [
  /GPTBot/i, /OAI-SearchBot/i, /ChatGPT-User/i, /OpenAI/i,
  /ClaudeBot/i, /Claude-Web/i, /anthropic-ai/i, /Claude-SearchBot/i,
  /PerplexityBot/i, /Perplexity-User/i,
  /CCBot/i, /Google-Extended/i, /Applebot-Extended/i,
  /Bytespider/i, /Meta-ExternalAgent/i, /FacebookBot/i,
  /Amazonbot/i, /cohere-ai/i, /cohere-training-data-crawler/i,
  /Diffbot/i, /YouBot/i, /ImagesiftBot/i, /Omgilibot/i,
  /AI2Bot/i, /FriendlyCrawler/i, /Scrapy/i,
  /HeadlessChrome/i, /PhantomJS/i, /Puppeteer/i
];

export async function onRequest(context) {
  const ua = context.request.headers.get('user-agent') || '';
  if (ua && AI_BOTS.some(re => re.test(ua))) {
    return new Response(
      '403 Forbidden\n\n本页面不允许 AI 训练、自动抓取或批量采集。\nAI training and automated scraping are not permitted on this site.\n',
      {
        status: 403,
        headers: {
          'content-type': 'text/plain; charset=utf-8',
          'x-robots-tag': 'noai, noimageai, noindex',
          'cache-control': 'no-store'
        }
      }
    );
  }
  return context.next();
}
