# evanoconnor.ie

Tools versioned with [mise](https://mise.jdx.dev/installing-mise.html), site built with [Astro](https://astro.build/).


## Development

```sh
# Setup
npm install;

# Run locally
npm run dev

# Building for production
npm run build;

# Deploying
docker build -t "evanoconnor.ie" .;
fly deploy --local-only;
```

### Workflow

1. Cut a branch from `main`,
2. Make changes/commits to the branch,
3. Create a PR from the branch,
4. The 'CI' Github Actions workflow will be triggered as a status check on the PR automatically, make sure it passes,
5. Squash merge the PR into `main`,
6. The 'Deploy' Github Actions workflow will be triggered by the commit to `main`.


## Tools, Dependencies, & Services

* [mise](https://mise.jdx.dev/installing-mise.html) — Tool versioning
* [Astro](https://astro.build/) — Static website framework
* [LetsHost.ie](https://www.letshost.ie) – Domain name
* [Cloudflare](https://www.cloudflare.com/) – DNS
* [Fly.io](https://fly.io) – Hosting
* [Umami.is](https://umami.is) – Analytics
* [Google search](https://search.google.com/search-console) – Search
* [Zoho Mail](https://www.zoho.com/mail/) – Email inbox
