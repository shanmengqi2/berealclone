# BeReal Clone

A React Native learning project that recreates the core rhythm of BeReal: authenticated users can publish one active photo post, view a feed of active posts, replace their current post, and maintain a lightweight profile.

The project is built with Expo SDK 56 and Expo Router. Before changing Expo-specific code, check the versioned SDK reference at <https://docs.expo.dev/versions/v56.0.0/>.

## App Features

- Email and password authentication with Supabase Auth.
- Protected routing that sends signed-out users to the auth flow and signed-in users to the main tabs.
- Signup, login, and onboarding screens for collecting display name, username, and profile photo.
- Home feed with active photo posts, author details, post age, and time remaining.
- Photo creation from the camera or photo library with an optional description.
- One active post per user. Creating a new post deactivates the user's previous active post.
- Posts expire after 24 hours.
- Profile screen with avatar upload, account information, and sign-out.
- Seed script for generating demo users and posts in Supabase.

## Tech Stack

- Expo SDK 56 with React Native 0.85.3 and React 19.2.3.
- Expo Router for file-based navigation.
- Expo Router native tabs via `expo-router/unstable-native-tabs`.
- Supabase for authentication, database records, and image storage.
- `@react-native-async-storage/async-storage` for persisted Supabase sessions.
- `expo-image-picker` for camera and photo library access.
- `expo-image` for remote image rendering.
- `expo-file-system` for converting local image URIs into uploadable bytes.
- TypeScript with the Expo TypeScript configuration.

## Project Structure

```text
src/
  app/
    _layout.tsx              Root auth-aware route guard
    (auth)/                  Login, signup, and onboarding flow
    (tabs)/                  Authenticated Home and Profile tabs
    components/              Shared UI components
  context/
    AuthContext.tsx          Supabase auth/session/profile state
  hooks/
    usePosts.ts              Feed loading and post creation logic
  lib/
    date-helper.ts           Feed time formatting helpers
    supabase/
      client.ts              Supabase client setup
      storage.ts             Profile and post image uploads
  scripts/
    seed.ts                  Supabase demo data seeding
```

Native projects are present in `ios/` and `android/`, so the app can be run as an Expo development build rather than only through Expo Go.

## Supabase Requirements

Create a Supabase project with:

- Auth email/password enabled.
- A `profiles` table used by the app with fields such as `id`, `name`, `username`, `profile_image_url`, and `onboarding_completed`.
- A `posts` table used by the feed with fields such as `id`, `user_id`, `image_url`, `description`, `created_at`, `expires_at`, and `is_active`.
- Public or policy-accessible storage buckets named `profiles` and `posts`.
- Row Level Security policies that allow authenticated users to read feed/profile data and update their own records.

Local environment variables:

```bash
EXPO_PUBLIC_SUPABASE_URL=your-supabase-url
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-anon-or-publishable-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-for-seeding-only
```

Keep `SUPABASE_SERVICE_ROLE_KEY` out of client code. It is only used by `npm run seed`.

## Local Development

Install dependencies:

```bash
npm install
```

Start the Expo dev server:

```bash
npm run start
```

Run a native development build:

```bash
npm run ios
npm run android
```

Run the web target:

```bash
npm run web
```

Seed Supabase with demo users and active posts:

```bash
npm run seed
```

Run linting:

```bash
npm run lint
```

## Development Notes

- The app entry point is `expo-router/entry`, configured in `package.json`.
- Root navigation lives in `src/app/_layout.tsx`; it checks the Supabase-backed auth context and redirects between `(auth)` and `(tabs)`.
- Image uploads go through `src/lib/supabase/storage.ts`, which writes profile images to the `profiles` bucket and post images to the `posts` bucket.
- Feed state is managed by `usePosts`, which loads active, unexpired posts and joins each post with its profile data.
- App config in `app.json` declares camera and photo library permissions for iOS.
- `postinstall` runs `scripts/patch-dev-loading-view.js`, so dependency installs may apply a local development patch.
