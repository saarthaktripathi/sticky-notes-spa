export interface StickyNote {
  id: string
  title: string
  content: string
  color: '#FFE5B4' | '#B4D4FF' | '#B4FFB4' | '#FFB4E5' | '#FFB4B4' | '#E5E5E5' | '#666666'
  startDate: Date | null
  endDate: Date | null
  status: 'Not Started' | 'In Progress' | 'Completed' | 'Overdue'
  completePercentage: number
  createdAt: Date
  updatedAt: Date
  isPinned: boolean
}

export type SortOption = 'created' | 'updated' | 'title'
