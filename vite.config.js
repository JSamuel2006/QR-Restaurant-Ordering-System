import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        customer: 'customer.html',
        chef: 'chef.html',
        layout: 'layout.html',
        dashboard: 'dashboard.html'
      }
    }
  }
})


