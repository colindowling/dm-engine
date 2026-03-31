# Dark Matter — Permutation Research Engine

A self-hosted keyword research and permutation validation tool.
Deploy once, open in any browser, enter API credentials, run.

## Quick Deploy — Digital Ocean App Platform (Easiest)

1. Push this folder to a GitHub repo
2. Go to digitalocean.com → App Platform → New App
3. Connect your GitHub repo
4. Set build command: `npm install`
5. Set run command: `node server.js`
6. Choose the $5/month Basic plan
7. Deploy — you get a live URL in ~3 minutes

## Quick Deploy — Digital Ocean Droplet ($4/month)

```bash
# SSH into your droplet, then:
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
git clone YOUR_REPO_URL dm-engine
cd dm-engine
npm install
# Install PM2 to keep it running
npm install -g pm2
pm2 start server.js --name dm-engine
pm2 save
pm2 startup
```

Your app is now running on port 3000.
Point your domain or use the droplet IP: http://YOUR_IP:3000

## Environment Variables (optional)
PORT=3000  (default)

## Security Note
Credentials are entered in the browser and passed through the server proxy.
They are NEVER stored on the server — the proxy is stateless.
For extra security, put this behind Cloudflare Access or add basic HTTP auth.

## API Keys Required
- DataForSEO: dataforseo.com (login + password, ~$50 to start)
- Apify: apify.com (API token, free tier works)
