# Overview

This is a Minecraft-like 3D voxel building game built with React Three Fiber (R3F) and Express. The application features a fully interactive 3D world where users can place and remove blocks, navigate using first-person controls, and build structures in a procedurally generated terrain. The game includes health system with fall damage, crafting system, world persistence via PostgreSQL, and expanded inventory with 12 block types. All UI is in Russian language. The frontend uses React with Three.js for 3D rendering, while the backend provides a REST API foundation with Express and PostgreSQL database support via Drizzle ORM.

# Recent Changes (November 18, 2025)

- Expanded block types from 5 to 12 varieties (grass, dirt, stone, wood, sand, brick, cobblestone, planks, leaves, glass, snow, ice)
- Implemented health system: HP bar, fall damage mechanics, void damage, game over screen
- Added crafting system with recipes UI (planks from wood, brick from stone+dirt, cobblestone from stone, glass from sand)
- Implemented world save/load functionality with PostgreSQL database
- Updated inventory UI to display all 12 block types with horizontal scroll
- All UI components translated to Russian language

# User Preferences

Preferred communication style: Simple, everyday language.
UI Language: Russian

# System Architecture

## Frontend Architecture

**3D Game Engine**: Built on React Three Fiber (@react-three/fiber) with additional utilities from @react-three/drei and @react-three/postprocessing for advanced 3D rendering capabilities.

**State Management**: Zustand with subscribeWithSelector middleware manages game state, including:
- Game phases (ready, playing, ended)
- Block placement and world state
- Audio controls
- Player inventory and block selection

**Component Structure**:
- `World` component handles terrain generation and block rendering
- `Player` component manages first-person camera controls and movement physics (WASD + Space for jump)
- `BlockInteraction` component uses raycasting for block placement/removal
- `Inventory` component provides block type selection UI (1-5 keys)
- `Block` component renders individual voxels with texture mapping

**UI Framework**: Radix UI primitives with Tailwind CSS for styling, providing accessible component library (dialogs, tooltips, buttons, etc.)

**Textures & Assets**: Support for GLTF/GLB models, audio files (MP3/OGG/WAV), and GLSL shaders via vite-plugin-glsl

## Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js

**Development Setup**: 
- Vite dev server with HMR (Hot Module Replacement) for frontend development
- Custom middleware for request logging with timing and JSON response capture
- Runtime error overlay plugin (@replit/vite-plugin-runtime-error-modal)

**Storage Layer**: Abstracted storage interface (`IStorage`) with current in-memory implementation (`MemStorage`). Designed to be swapped with database-backed implementation.

**Build Process**:
- Frontend: Vite bundles React app to `dist/public`
- Backend: esbuild bundles server code to `dist/index.js` with ESM format

## Data Storage

**ORM**: Drizzle ORM configured for PostgreSQL with schema in `shared/schema.ts`

**Database Provider**: Neon Database serverless PostgreSQL (@neondatabase/serverless)

**Schema Management**: 
- Migrations output to `./migrations` directory
- Schema validation using Drizzle-Zod for type-safe insertions
- Shared types between client and server via `@shared` path alias

**Current Schema**: Users table with username/password fields (id, username, password)

**Storage Pattern**: Repository pattern with interface-based abstraction allows switching between in-memory and database implementations without changing application code

## External Dependencies

**3D Rendering**:
- Three.js via React Three Fiber
- @react-three/drei for helpers and controls (PointerLockControls)
- @react-three/postprocessing for visual effects

**Database**:
- PostgreSQL (via DATABASE_URL environment variable)
- Neon Database serverless driver
- Drizzle ORM for type-safe queries

**UI Components**:
- Radix UI (comprehensive set of accessible primitives)
- Tailwind CSS for utility-first styling
- Class Variance Authority (CVA) for component variants
- Lucide React for icons

**Build Tools**:
- Vite for frontend bundling and dev server
- esbuild for backend bundling
- TypeScript for type safety
- TSX for running TypeScript directly

**State & Data Fetching**:
- Zustand for client-side state management
- TanStack Query for server state management (configured but minimal API usage currently)

**Fonts**: Inter font via @fontsource/inter

**Development**: Custom Replit integration with runtime error modal plugin