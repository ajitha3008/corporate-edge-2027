# Corporate Edge 2027

A single-page event website for Toastmasters District 86. The site source, fonts, portraits and calendar download are in `public/`.

## Run locally

From the project root, run with Node.js 20 or later.

```sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Keep the terminal running while you preview the page. If port 3000 is busy, use `PORT=3001 npm run dev` and open [http://localhost:3001](http://localhost:3001).

## Publish with GitHub and Vercel

1. Create an empty GitHub repository, then run these commands from the project root. Replace `YOUR-USERNAME` and `YOUR-REPOSITORY` with the GitHub repository details.

   ```sh
   git init -b main
   git add .
   git commit -m "Add Corporate Edge 2027 event website"
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

2. In Vercel, choose **Add New → Project** and import the repository. Keep the root directory set to the repository root.
3. Select **Deploy**. The committed `vercel.json` configures Vercel to serve `public/` with the **Other** preset and skip the install and build steps.

## Update registration

When the registration URL is available, update the event call to action and the registration section in `public/index.html`. The email invitation JPEG is in the project root and can be linked independently in the email editor.
