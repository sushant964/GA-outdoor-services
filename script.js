import https from 'node:https';
const urls = [
  'https://ibb.co/1GnDmQQH',
  'https://ibb.co/21XCPM7P',
  'https://ibb.co/DH94TXpP',
  'https://ibb.co/W46Xtb1N',
  'https://ibb.co/yFd9yFLD',
  'https://ibb.co/fdNGR0Mk',
  'https://ibb.co/67ph65wq'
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
