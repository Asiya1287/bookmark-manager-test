# LinkVault - Modern Bookmark Manager

LinkVault is a sleek, high-performance bookmark manager built with **Next.js 16**, **Supabase**, and **Tailwind CSS**. It helps users organize their digital life by saving their bookmarks securely on an organized, beautiful, focus-centric interface.


## Features

### Core Functionality
-   **Smart Dashboard**: A centralized hub to manage all your links and folders.
-   **Nested Organization**: Create unlimited nested folders to structure your bookmarks exactly how you want.
-   **Supabase Auth**: Secure authentication using Google OAuth and email magic links.
-   **Real-time Sync**: Changes are instantly reflected across all devices.
-   **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices with a native-feel mobile drawer.

### UI/UX Excellence
-   **Modern Aesthetics**: Glassmorphism effects, smooth gradients, and refined typography.
-   **Unified Navigation**: Consistent navigation bar with active state highlighting and user profile integration.
-   **Interactive Elements**: Polished hover effects, transitions, and modal interactions.

## Tech Stack

-   **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
-   **Backend & Database**: [Supabase](https://supabase.com/) (PostgreSQL, Auth, Realtime)
-   **Icons**: Heroicons / SVG
-   **Font**: Inter (Google Fonts)

## Getting Started

Follow these steps to set up the project locally.

### Prerequisites
-   Node.js 18+ installed
-   npm or yarn or pnpm
-   A Supabase project created

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/Asiya1287/bookmark-manager
    cd bookmark-manager
    ```

2.  **Install dependencies**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Set up Environment Variables**
    Create a `.env.local` file in the root directory and add your Supabase credentials:
    ```env
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
    ```

4.  **Run the Development Server**
    ```bash
    npm run dev
    ```

5.  Open [http://localhost:3000] in your browser.

## Project Structure

```
├── app/                  # Next.js App Router directories
│   ├── about/            # About page
│   ├── auth/             # Authentication routes & callbacks
│   ├── dashboard/        # Protected dashboard & client logic
│   ├── features/         # Features page
│   ├── globals.css       # Global styles & Tailwind directives
│   ├── icon.svg          # Static favicon
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Landing page
├── components/           # Reusable UI components
│   ├── AuthButton.tsx    # Authentication button & profile dropdown
│   └── Navbar.tsx        # Unified navigation component
├── utils/                # Utility functions & Supabase clients
└── public/               # Static assets
```

##  Database Schema

The project uses Supabase (PostgreSQL) with the following key tables:
-   `auth.users`: User profiles linked to Auth.
-   `folders`: Hierarchical folder structure (`parent_id` self-reference).
-   `bookmarks`: User links stored with `folder_id` references.

Row Level Security (RLS) policies are enabled to ensure users can only access their own data.

##  Challenges and Solutions

## 1️. Row Level Security (RLS) Blocking Updates

**Challenge:**  
Bookmarks were not updated into Supabase even though the API call was correct.
**Solution:**  
RLS was enabled but proper UPDATE policy with `WITH CHECK` was missing.
Added correct RLS policies: "Users can update own bookmarks"
Now each user can only update their own data securely.


## 2️. Mobile Responsiveness Issues

**Challenges:**  
Dashboard layout was breaking on small screens.
- Sidebar overlapping content
- User email overflowing
- Cards not responsive

**Solution:**
- Used proper tailwind classes to make UI responsive and mobile friendly

## 3. UI State Management Problems

**Challenge:**  
UI not updating real-time across tabs after add/delete.

**Solution:**
- Implemented Supabase Realtime subscriptions to instantly sync UI state across all active tabs whenever database changes occur.
- Added window focus event listener to refetch data when window regains focus

## 4. Syning chnages across different pages

**Challenge:**  
Any update to the navbar changes required manual changes across multiple pages.
**Solution:**
Refactored the code by creating reusable navbar component.



