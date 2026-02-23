# Project Management - Frontend

React 19 + Vite + TypeScript frontend for Project Management System.

## 🛠️ Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite
- **Language:** TypeScript
- **Styling:** Vanilla CSS (Dark Mode, Glassmorphism)
- **UI Components:** Ant Design v6.3
- **HTTP Client:** Axios
- **Routing:** React Router DOM v7

## 📋 Prerequisites

- **Node.js 18+** or **Node.js 20+**
- **npm** or **yarn**

## 🚀 Getting Started

### 1. Clone Repository

```bash
git clone https://github.com/your-username/projects-management-frontend.git
cd projects-management-frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure API Endpoint

Create `.env.local`:

```env
VITE_API_URL=https://localhost:44315
```

### 4. Start Development Server

```bash
npm run dev
```

Frontend will run on: `http://localhost:5173`

## 📦 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Layout.tsx
│   └── Sidebar.tsx
├── pages/              # Page components
│   ├── Dashboard.tsx
│   ├── Projects.tsx
│   └── Tasks.tsx
├── services/           # API services
│   └── api.ts
├── types/              # TypeScript types
│   └── index.ts
├── styles/             # Global styles
│   └── variables.css
├── App.tsx
└── main.tsx
```

## 🔌 API Integration

API calls are made through `src/services/api.ts`:

```typescript
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'https://localhost:44315';

const api = axios.create({
  baseURL: `${API_URL}/api/app`,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const projectsApi = {
  getAll: () => api.get('/project'),
  getById: (id: string) => api.get(`/project/${id}`),
  create: (data: any) => api.post('/project', data),
  update: (id: string, data: any) => api.put(`/project/${id}`, data),
  delete: (id: string) => api.delete(`/project/${id}`),
};
```

## 🎨 Theming

Dark Mode and Glassmorphism styles are defined in `src/styles/variables.css`:

```css
:root {
  --primary-color: #6366f1;
  --background-color: #0f172a;
  --surface-color: rgba(30, 41, 59, 0.8);
  --text-color: #e2e8f0;
  --border-color: rgba(148, 163, 184, 0.2);
}
```

## 🧪 Testing

```bash
# Run tests (if configured)
npm run test
```

## 📝 License

MIT License - see LICENSE file for details.

## 📧 Support

For issues or questions, please open an issue on GitHub.
