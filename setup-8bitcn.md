# 8bitcn Setup Guide

## The Issue

The `8bitcn` package is not available directly from the default npm registry. Instead, `8bitcn` is a registry for `shadcn/ui` components.

## Solution

### Step 1: Install Dependencies

First, install the basic React dependencies:

```bash
npm install
```

### Step 2: Install shadcn/ui CLI

```bash
npm install -g shadcn@latest
```

### Step 3: Configure 8bitcn Registry

Add the 8bitcn registry to your npm configuration:

```bash
npm config set @8bitcn:registry https://www.8bitcn.com/registry
```

### Step 4: Add 8bitcn Components

Now you can add 8bitcn components using:

```bash
npx shadcn@latest add @8bitcn/button
npx shadcn@latest add @8bitcn/card
npx shadcn@latest add @8bitcn/input
npx shadcn@latest add @8bitcn/textarea
npx shadcn@latest add @8bitcn/progress
npx shadcn@latest add @8bitcn/avatar
npx shadcn@latest add @8bitcn/badge
npx shadcn@latest add @8bitcn/dialog
npx shadcn@latest add @8bitcn/tooltip
```

### Step 5: Start the Development Server

```bash
npm start
```

## Alternative: Use Current Implementation

The current portfolio implementation already includes custom retro-styled components that mimic the 8-bit aesthetic. You can run it immediately with:

```bash
npm install
npm start
```

The custom components provide the same visual experience as 8bitcn components but are self-contained and don't require additional registry configuration.

