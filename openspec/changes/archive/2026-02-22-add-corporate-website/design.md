## Context
The project requires building a completely new corporate website for Diên Hồng. The focus is on a highly impressive UX/UI, SEO optimization, and a product catalog for industrial equipment.

## Goals / Non-Goals
- Goals: Deliver a fully functional, highly animated, SEO-optimized web application using Next.js (or similar React framework), Shadcn, and Supabase.
- Non-Goals: Direct e-commerce checkout (the focus is currently on product promotion and introduction).

## Decisions
- Decision: Use a modern React meta-framework (like Next.js) for the frontend. Why: Excellent SEO capabilities, native server rendering, and optimized performance.
- Decision: Use Shadcn UI alongside Tailwind CSS. Why: Provides customizable, accessible, and beautiful components out-of-the-box that can be easily animated (e.g., using Framer Motion).
- Decision: Use Supabase for the database. Why: Provides a scalable PostgreSQL database with easy-to-use client libraries, perfect for a product catalog.

## Risks / Trade-offs
- Risk: Heavy animations might negatively impact performance and SEO. Mitigation: Rely on optimized CSS animations or Framer Motion setups, ensuring lazy loading of heavy assets.

## Migration Plan
N/A (Greenfield project)

## Open Questions
- What are the specific color palette constraints for Diên Hồng?
