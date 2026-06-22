export interface StickyNote {
  id: string
  title: string
  content: string
  color: 'yellow' | 'blue' | 'green' | 'pink' | 'orange'
  createdAt: Date
  updatedAt: Date
  isPinned: boolean
}

export type SortOption = 'created' | 'updated' | 'title'
