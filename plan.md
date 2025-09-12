# CRM View Implementation Plan

## Overview
Create a comprehensive CRM view for accounts that displays:
- All contacts with their roles
- Company news (external + internal)
- Media content from various channels
- Communication history

## Database Schema Changes

### New Tables

#### News Table
```typescript
export const news = pgTable("news", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  accountId: varchar("account_id").references(() => accounts.id).notNull(),
  title: text("title").notNull(),
  content: text("content"),
  source: text("source").notNull(), // "external", "internal", "press_release"
  url: text("url"),
  publishedAt: timestamp("published_at"),
  type: text("type").notNull(), // "article", "press_release", "update"
  tags: json("tags").$type<string[]>().default([]),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
```

#### Media Table
```typescript
export const media = pgTable("media", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  accountId: varchar("account_id").references(() => accounts.id).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  type: text("type").notNull(), // "image", "video", "document", "social_post"
  url: text("url").notNull(),
  thumbnailUrl: text("thumbnail_url"),
  platform: text("platform").notNull(), // "linkedin", "twitter", "facebook", "youtube", "blog"
  publishedAt: timestamp("published_at"),
  engagement: json("engagement").$type<{
    likes: number;
    shares: number;
    comments: number;
  }>().default({ likes: 0, shares: 0, comments: 0 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
```

#### Communications Table
```typescript
export const communications = pgTable("communications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  accountId: varchar("account_id").references(() => accounts.id),
  contactId: varchar("contact_id").references(() => contacts.id),
  type: text("type").notNull(), // "email", "call", "meeting", "linkedin_message", "note"
  direction: text("direction").notNull(), // "inbound", "outbound"
  subject: text("subject"),
  content: text("content"),
  status: text("status").notNull(), // "sent", "received", "scheduled", "completed"
  scheduledAt: timestamp("scheduled_at"),
  completedAt: timestamp("completed_at"),
  metadata: json("metadata").$type<Record<string, any>>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
```

## API Endpoints

### News
- `GET /api/news?accountId={id}` - Get news for account
- `POST /api/news` - Create news item
- `PUT /api/news/:id` - Update news item
- `DELETE /api/news/:id` - Delete news item

### Media
- `GET /api/media?accountId={id}` - Get media for account
- `POST /api/media` - Create media item
- `PUT /api/media/:id` - Update media item
- `DELETE /api/media/:id` - Delete media item

### Communications
- `GET /api/communications?accountId={id}&contactId={id}` - Get communications
- `POST /api/communications` - Create communication
- `PUT /api/communications/:id` - Update communication
- `DELETE /api/communications/:id` - Delete communication

## UI Components

### CRM Page Structure
```
/accounts/:id/crm
├── Header (Account info + navigation)
├── Tabs
│   ├── Overview (Contacts + Key metrics)
│   ├── News Feed
│   ├── Media Gallery
│   └── Communications
```

### Key Components
1. **ContactsSection** - Display contacts with roles and key info
2. **NewsFeed** - Timeline of news articles and updates
3. **MediaGallery** - Grid/carousel of media content
4. **CommunicationTimeline** - Chronological communication history
5. **NewsCard** - Individual news item display
6. **MediaCard** - Individual media item display
7. **CommunicationItem** - Individual communication entry

## Implementation Steps

1. Update schema with new tables
2. Update storage layer with CRUD operations
3. Add API routes
4. Create CRM page component
5. Implement individual sections
6. Add routing
7. Update accounts page with CRM link
8. Style and polish UI

## External Integrations (Future)

- Google News API for external news
- Social media APIs for automatic content fetching
- Email integration for communication tracking
- Calendar integration for meetings

## Data Flow

```
Account Click → /accounts/:id/crm → Load account data
                                    → Load contacts (existing)
                                    → Load news (new)
                                    → Load media (new)
                                    → Load communications (new)
```

## UI Mockup

```
┌─────────────────────────────────────────────────┐
│ Account: Tech Corp Brasil                      │
│ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐                │
│ │News│ │Media│ │Comm │ │Over │                │
│ └─────┘ └─────┘ └─────┘ └─────┘                │
├─────────────────────────────────────────────────┤
│                                                 │
│ [Contacts Grid]                                 │
│ ┌─────────────────────────────────────────────┐ │
│ │ João Silva (Decisor)                      │ │
│ │ Marina Santos (Decisor)                   │ │
│ │ Carlos Lima (Influenciador)               │ │
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ [News Feed]                                     │
│ ┌─────────────────────────────────────────────┐ │
│ │ 📰 Tech Corp lança novo produto            │ │
│ │ 📅 2024-01-15                              │ │
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ [Media Gallery]                                 │
│ ┌─────┐ ┌─────┐ ┌─────┐                        │
│ │📹 │ │🖼️ │ │📄 │                        │
│ └─────┘ └─────┘ └─────┘                        │
└─────────────────────────────────────────────────┘
```

This plan provides a comprehensive CRM view that integrates seamlessly with the existing application architecture.