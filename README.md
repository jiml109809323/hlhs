# HLHS Deployment Notes

This file captures the GitHub and Vercel deployment workflow so we do not need
to explain it again from scratch.

## Recommended Setup

Use this setup for simple HTML/CSS/JavaScript websites:

- Store the code in a GitHub repository.
- Import the GitHub repository into Vercel.
- Let Vercel automatically deploy whenever code is pushed to GitHub.

The basic flow is:

1. Build or edit the website locally.
2. Commit the changes with Git.
3. Push to GitHub.
4. Vercel automatically deploys the latest version.

## Why GitHub Is Useful

GitHub is not strictly required, but it makes deployment much easier because:

- it stores the website code online
- it acts as a backup
- it lets Vercel redeploy automatically after every push
- it keeps a history of changes
- Codex can update the site, commit, and push changes once authentication is set up

Without GitHub, deployment is more manual.

## One-Time GitHub Setup

For Codex to push automatically, this Mac needs GitHub authentication.

The cleanest setup is SSH:

1. Generate an SSH key on the Mac if one does not already exist.
2. Add the public key to GitHub at:
   <https://github.com/settings/keys>
3. Set the repo remote to SSH format:

```bash
git remote set-url origin git@github.com:USERNAME/REPO.git
```

4. Test authentication:

```bash
ssh -T git@github.com
```

Expected result:

```text
Hi USERNAME! You've successfully authenticated, but GitHub does not provide shell access.
```

After that, Codex can usually push using:

```bash
git push
```

## Starting A New Project

If the folder is empty, create the first files, then initialise Git:

```bash
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin git@github.com:USERNAME/REPO.git
git push -u origin main
```

If the GitHub repo already exists, clone it instead:

```bash
git clone git@github.com:USERNAME/REPO.git
```

## Vercel Setup

To deploy through Vercel:

1. Open <https://vercel.com/dashboard>
2. Click `Add New`
3. Choose `Project`
4. Import the GitHub repository
5. Accept the default settings for a plain static site
6. Deploy

For a simple HTML/CSS/JS site, Vercel can serve files like:

- `index.html`
- `style.css`
- `script.js`

No framework is required.

## Changing The Vercel URL

The default Vercel URL is based on the project name.

To rename it:

1. Open the Vercel project
2. Go to `Settings`
3. Go to `General`
4. Rename the project

For example, renaming a project to `stallsforgood` created:

```text
https://stallsforgood.vercel.app
```

The exact URL depends on availability.

## Custom Domains

For a nicer final URL, buy or use a custom domain, then connect it in Vercel:

1. Open the Vercel project
2. Go to `Settings`
3. Go to `Domains`
4. Add the domain
5. Follow Vercel's DNS instructions

Examples:

- `example.org`
- `example.co.uk`
- `example.uk`

## Normal Codex Workflow

Once GitHub SSH is set up and the repo is connected to Vercel, Codex can usually:

```bash
git add .
git commit -m "Describe the change"
git push
```

Then Vercel redeploys automatically.

This normally works with default permissions once the repo is cloned and GitHub
authentication is configured.

## Vercel Environment Variables

If the project needs secrets, such as admin passwords or API tokens, add them in
Vercel:

1. Open the Vercel project
2. Go to `Settings`
3. Go to `Environment Variables`
4. Add the variable name and value
5. Apply to `Production` and `Preview`, or `All Environments`
6. Save
7. Redeploy the latest deployment

Important: environment variable changes only apply after a new deployment.

## Example From Stalls For Good

The `Stalls for Good` project used these Vercel environment variables:

- `BLOB_READ_WRITE_TOKEN`
- `GALLERY_ADMIN_PASSWORD`

`BLOB_READ_WRITE_TOKEN` was created by Vercel Blob storage.
`GALLERY_ADMIN_PASSWORD` was created manually in Vercel settings.

## Vercel Blob Storage

If the site needs file uploads, use Vercel Blob:

1. Open the Vercel project
2. Go to `Storage`
3. Create a Blob store
4. Connect it to the project
5. Confirm `BLOB_READ_WRITE_TOKEN` appears in Environment Variables
6. Redeploy the project

This is useful for:

- photo uploads
- gallery images
- user-submitted files

## Approval Flow Pattern

For uploads that need approval before appearing publicly:

1. Upload files into a `pending` area.
2. Show only `approved` files on the public site.
3. Create a hidden admin page, such as:

```text
/admin.html
```

4. Protect admin actions with an environment variable password.
5. Let the admin approve, reject, or delete photos.

The public site should never show pending uploads.

## Common Problems

### Git push says username cannot be read

This usually means GitHub authentication is not configured.

Fix with SSH setup or GitHub Desktop.

### Vercel says unauthorized for admin actions

Check:

- `GALLERY_ADMIN_PASSWORD` exists in Vercel
- the password typed into the site matches exactly
- there are no spaces before or after the password
- the variable applies to the correct environment
- the site was redeployed after adding the variable

### Uploads fail

Check:

- Vercel Blob store exists
- `BLOB_READ_WRITE_TOKEN` exists
- the latest deployment happened after creating the Blob store
- file size limits in the code are not being exceeded

### The live site has not updated

Check:

- the latest code was pushed to GitHub
- Vercel has a new deployment
- the deployment succeeded
- the browser is not showing a cached version

Try a hard refresh.

## Handy Commands

Check repo status:

```bash
git status --short --branch
```

Commit changes:

```bash
git add .
git commit -m "Describe the change"
```

Push to GitHub:

```bash
git push
```

Check remotes:

```bash
git remote -v
```

Change remote to SSH:

```bash
git remote set-url origin git@github.com:USERNAME/REPO.git
```

## Notes For Future Codex Work

When working on this project later:

- keep code in the project folder
- do not store passwords in the repo
- use Vercel Environment Variables for secrets
- commit and push changes to trigger deploys
- if Vercel settings change, redeploy
- if uploads are needed, use Vercel Blob or another storage service

