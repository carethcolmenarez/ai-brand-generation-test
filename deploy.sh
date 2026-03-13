#!/bin/bash
# Deploy AI Brand Generation to GitHub + Vercel
set -e

REPO_URL="${1:-}"

echo "=== AI Brand Generation - Deploy to GitHub & Vercel ==="
echo ""

# Step 1: GitHub
if [ -z "$REPO_URL" ]; then
  echo "STEP 1: Create a new repository on GitHub"
  echo "  1. Go to https://github.com/new"
  echo "  2. Name it: ai-brand-generation (or your preferred name)"
  echo "  3. Leave it empty (no README, no .gitignore)"
  echo "  4. Click 'Create repository'"
  echo "  5. Copy the repo URL, then run:"
  echo ""
  echo "     ./deploy.sh https://github.com/YOUR_USERNAME/ai-brand-generation.git"
  echo ""
  echo "  Or use SSH: ./deploy.sh git@github.com:YOUR_USERNAME/ai-brand-generation.git"
  exit 0
fi

echo "Adding remote and pushing to GitHub..."
git remote remove origin 2>/dev/null || true
git remote add origin "$REPO_URL"
git branch -M main
git push -u origin main
echo "✓ Pushed to GitHub!"
echo ""

# Step 2: Vercel
echo "STEP 2: Deploy to Vercel"
echo "  Run: npx vercel"
echo ""
echo "  If prompted to login, run: npx vercel login"
echo ""
echo "  IMPORTANT: Add your environment variables in Vercel Dashboard:"
echo "  Project → Settings → Environment Variables"
echo "  Add from .env.example: NANOBANANA_API_KEY, NEXT_PUBLIC_SUPABASE_URL, etc."
echo ""

# Try Vercel deploy if logged in
if npx vercel --yes 2>/dev/null; then
  echo "✓ Deployed to Vercel!"
else
  echo "Run 'npx vercel' to deploy (login first with 'npx vercel login' if needed)"
fi
