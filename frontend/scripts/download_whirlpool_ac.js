import https from 'https';
import fs from 'fs';
import path from 'path';

const url = 'https://whirlpoolindia.vtexassets.com/arquivos/ids/173499/3D-cool-Pro-front_1500x1500_white-bg.jpg.jpg?v=639059662949200000';
const dest = path.resolve('public/images/appliances/whirlpool-ac.jpg');

function download(u, destPath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(destPath);
    https.get(u, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        let redirectUrl = res.headers.location;
        https.get(redirectUrl, (r2) => {
          r2.pipe(file);
          file.on('finish', () => file.close(() => resolve({ status: r2.statusCode, size: fs.statSync(destPath).size })));
        }).on('error', reject);
        return;
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close(() => {
          resolve({ status: res.statusCode, size: fs.statSync(destPath).size });
        });
      });
    }).on('error', (err) => {
      fs.unlink(destPath, () => {});
      reject(err);
    });
  });
}

async function run() {
  try {
    const res = await download(url, dest);
    console.log(`Downloaded whirlpool-ac.jpg: status ${res.status}, size: ${res.size}`);
  } catch (e) {
    console.error('Failed:', e.message);
  }
}

run();
