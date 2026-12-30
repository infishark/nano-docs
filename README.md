# InfiShark Docs

This is the source code for [docs.infishark.com](https://docs.infishark.com) - the official documentation site for InfiShark products like the BLEShark Nano.

### Run Locally

Clone this repo, then run `npm install` followed by `npm run start`.

### Deploy

Pushes to `main`, and manual runs of the **Deploy docs** workflow on `main`, install dependencies with `npm ci`, build with `npm run build`, and upload the `build` directory to the Cloudflare Pages project `infishark-nano-docs` ([docs.infishark.com](https://docs.infishark.com)). Pull requests run the same build and do not deploy.

The workflow reads the repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

To roll back, open the Cloudflare dashboard, go to **Workers & Pages** → **infishark-nano-docs** → **Deployments**, open the menu for a previous production deployment, and choose **Rollback to this deployment**.

### Contributing

Interested in improving the docs? Check out [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a PR.

### About

This site was built with [Docusaurus 2](https://docusaurus.io).
