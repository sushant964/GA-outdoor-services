import https from 'node:https';
const urls = [
  'https://ibb.co/0jdwGh6Y',
  'https://ibb.co/4ZdgGT4Z',
  'https://ibb.co/JFy27074',
  'https://ibb.co/1G972Sy2',
  'https://ibb.co/T9MmNpB',
  'https://ibb.co/zhjgzntH'
];

urls.forEach(url => {
  https.get(url, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      const match = data.match(/<meta property="og:image" content="(.*?)"/);
      if (match) {
        console.log(url + ' -> ' + match[1]);
      }
    });
  });
});
