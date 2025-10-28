# Blogging Platform

A modern blogging platform built with Next.js 14, TypeScript, Tailwind CSS, and tRPC.

## 🚀 Features

- **Authentication System**: Login/register with session management
- **CRUD Operations**: Create, read, update, and delete blog posts
- **User Dashboard**: Manage your posts and categories
- **Category Management**: Organize posts by categories
- **Responsive Design**: Works on desktop and mobile
- **TypeScript**: Full type safety throughout the application
- **tRPC**: Type-safe API calls between client and server

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: tRPC, Next.js API Routes
- **Data Storage**: In-memory store (easily replaceable with a real database)
- **Authentication**: Custom React Context with localStorage
- **Styling**: Tailwind CSS with custom components

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd blogging-platform
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:

```bash
# App URL
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Environment
NODE_ENV="development"
```

### 4. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see your application!

### 5. Demo Login

Use these credentials to test the authentication:
- **Username**: `demo`
- **Password**: `password`

## 📦 Deployment Options

### Option 1: Standard Node.js Deployment

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Start production server:**
   ```bash
   npm run start
   ```

3. **Or use the deployment script:**
   ```bash
   ./scripts/deploy.sh
   ```

### Option 2: Docker Deployment

1. **Using Docker Compose (Recommended):**
   ```bash
   ./scripts/docker-deploy.sh
   ```

2. **Manual Docker commands:**
   ```bash
   # Build the image
   docker build -t blogging-platform .
   
   # Run the container
   docker run -p 3000:3000 blogging-platform
   ```

### Option 3: Platform-as-a-Service (PaaS)

#### Vercel (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Set environment variables in Vercel dashboard**

#### Netlify

1. **Build command:** `npm run build`
2. **Publish directory:** `.next`
3. **Add environment variables in Netlify dashboard**

#### Railway

1. **Connect your GitHub repository**
2. **Set build command:** `npm run build`
3. **Set start command:** `npm run start`

#### DigitalOcean App Platform

1. **Connect your GitHub repository**
2. **Set build command:** `npm run build`
3. **Set run command:** `npm run start`

## 🗄️ Database Integration

Currently, the app uses an in-memory store. To add a real database:

### PostgreSQL with Drizzle ORM

1. **Install database dependencies:**
   ```bash
   npm install drizzle-orm postgres
   npm install -D drizzle-kit
   ```

2. **Update environment variables:**
   ```bash
   DATABASE_URL="postgresql://username:password@localhost:5432/blogdb"
   ```

3. **Replace mock-store with Drizzle queries in:**
   - `src/lib/trpc/routers/post.ts`
   - `src/lib/trpc/routers/category.ts`

### Alternative Databases

- **SQLite**: Use `better-sqlite3` with Drizzle
- **MySQL**: Use `mysql2` with Drizzle  
- **MongoDB**: Use Mongoose or Prisma
- **Supabase**: Use Supabase client
- **PlanetScale**: Use MySQL with Drizzle

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_APP_URL` | Public app URL | `http://localhost:3000` |
| `NODE_ENV` | Environment | `development` |
| `DATABASE_URL` | Database connection string | Not set |
| `AUTH_SECRET` | Authentication secret | Not set |

## 📁 Project Structure

```
src/
├── app/                    # Next.js 14 App Router
│   ├── auth/              # Authentication pages
│   ├── blog/              # Blog pages
│   ├── dashboard/         # User dashboard
│   └── api/               # API routes
├── components/            # Reusable components
│   └── ui/               # UI components
├── contexts/             # React contexts
├── lib/                  # Utilities and configuration
│   ├── db/              # Database schema
│   └── trpc/            # tRPC configuration
└── styles/              # Global styles
```

## 🔐 Authentication

The app includes a simple authentication system:

- **Registration**: Create new user accounts
- **Login**: Authenticate with username/password
- **Session Management**: Persistent login with localStorage
- **Protected Routes**: Dashboard requires authentication
- **Authorization**: Users can only edit/delete their own posts

## 🎨 Customization

### Styling

- **Global styles**: `src/app/global.css`
- **Component styles**: Tailwind CSS classes
- **Custom components**: `src/components/ui/`

### Features

- **Add comments**: Extend post schema and create comment components
- **Add likes**: Add like count to posts
- **Add tags**: Extend category system
- **Add search**: Implement search functionality
- **Add pagination**: Add pagination to blog lists

## 🐛 Troubleshooting

### Build Issues

1. **Clear Next.js cache:**
   ```bash
   rm -rf .next
   npm run build
   ```

2. **Check TypeScript errors:**
   ```bash
   npx tsc --noEmit
   ```

### Runtime Issues

1. **Check server logs:**
   ```bash
   npm run dev
   ```

2. **Verify environment variables are set**

3. **Check browser console for client-side errors**

## 📚 Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Run TypeScript checks |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:

1. Check the troubleshooting section
2. Search existing GitHub issues
3. Create a new issue with detailed information
4. Include logs and error messages

---

**Happy blogging! 🎉**
