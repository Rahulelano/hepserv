import https from 'https';
import http from 'http';
import fs from 'fs';
import path from 'path';

const downloads = [
  {
    name: 'sony-tv.png',
    url: 'https://media-ik.croma.com/Croma%20Assets/Entertainment/Television/Images/315840_0_0uuEQrco2.png',
  },
  {
    name: 'haier-tv.png',
    url: 'https://media-ik.croma.com/Croma%20Assets/Entertainment/Television/Images/323812_0_ubi4wfyJj.png',
  },
  {
    name: 'mi-tv.png',
    url: 'https://media-ik.croma.com/Croma%20Assets/Entertainment/Television/Images/315465_0_A3ikfejny.png',
  },
];

const destDir = path.resolve('public/images/appliances');

function download(item) {
  return new Promise((resolve, reject) => {
    const dest = path.join(destDir, item.name);
    const file = fs.createWriteStream(dest);

    const client = item.url.startsWith('https') ? https : http;
    const req = client.get(item.url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        let redirectUrl = res.headers.location;
        if (!redirectUrl.startsWith('http')) {
          const u = new URL(item.url);
          redirectUrl = new URL(redirectUrl, u.origin).href;
        }
        https.get(redirectUrl, (r2) => {
          r2.pipe(file);
          file.on('finish', () => file.close(() => resolve({ name: item.name, status: r2.statusCode, size: fs.statSync(dest).size })));
        }).on('error', reject);
        return;
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close(() => {
          resolve({ name: item.name, status: res.statusCode, size: fs.statSync(dest).size });
        });
      });
    });
    req.on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function run() {
  for (const item of downloads) {
    try {
      const res = await download(item);
      console.log(`Downloaded ${res.name}: status ${res.status}, size: ${res.size} bytes`);
    } catch (e) {
      console.error(`Failed ${item.name}:`, e.message);
    }
  }
}

run();
