import https from 'https';
import http from 'http';
import fs from 'fs';
import path from 'path';

const downloads = [
  {
    name: 'lg-washing-machine.png',
    url: 'https://media-ik.croma.com/Croma%20Assets/Large%20Appliances/Washers%20and%20Dryers/Images/301446_0_bnkpf2.png',
  },
  {
    name: 'bosch-washing-machine.png',
    url: 'https://media-ik.croma.com/Croma%20Assets/Large%20Appliances/Washers%20and%20Dryers/Images/300098_0_fdE8U1f6E.png',
  },
  {
    name: 'ifb-washing-machine.png',
    url: 'https://media-ik.croma.com/Croma%20Assets/Large%20Appliances/Washers%20and%20Dryers/Images/314700_0_udub3l.png',
  },
  {
    name: 'godrej-washing-machine.png',
    url: 'https://media-ik.croma.com/Croma%20Assets/Large%20Appliances/Washers%20and%20Dryers/Images/316903_0_9ByU-s5rp.png',
  },
  {
    name: 'siemens-washing-machine.png',
    url: 'https://media-ik.croma.com/Croma%20Assets/Large%20Appliances/Dryers/Images/301710_0_n0bbaf.png',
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
