# Deployment Guide

Follow these steps to upload your project to GitHub and deploy it to Vercel.

## 1. Upload to GitHub

I have already initialized Git and made the first commit locally. Now you just need to connect it to your GitHub account:

1.  **Create a new repository** on GitHub (do **NOT** initialize it with a README or gitignore, as we already have them).
2.  Copy the remote repository URL (e.g., `https://github.com/your-username/your-repo-name.git`).
3.  Open your terminal in the project folder and run:
    ```bash
    git remote add origin YOUR_REPOSITORY_URL
    git branch -M main
    git push -u origin main
    ```

## 2. Deploy to Vercel

The easiest way to deploy a Next.js app is through the Vercel Dashboard:

1.  Go to [Vercel](https://vercel.com) and log in.
2.  Click **"Add New..."** -> **"Project"**.
3.  Import the GitHub repository you just created.
4.  Vercel will automatically detect **Next.js**. Keep the default settings.
5.  Click **"Deploy"**.

### Environment Variables (Optional)
If you decide to use Supabase later, you will need to add these in the Vercel Dashboard under **Project Settings > Environment Variables**:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

**Note**: I have already performed the `git init`, `git add .`, and `git commit` steps for you.
