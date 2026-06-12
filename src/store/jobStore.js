import { create } from 'zustand'

export const useJobStore = create((set) => ({
  jobs: [],
  currentJob: null,
  results: [],

  setJobs: (jobs) => set({ jobs }),
  setCurrentJob: (currentJob) => set({ currentJob }),
  setResults: (results) => set({ results }),
  clearJobState: () => set({ currentJob: null, results: [] }),
}))
