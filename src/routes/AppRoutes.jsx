import { Routes, Route } from "react-router-dom";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={null} />
      <Route path="/login" element={null} />
      <Route path="/register" element={null} />
      <Route path="/forgot-password" element={null} />

      {/* Projects */}
      <Route path="/projects" element={null} />
      <Route path="/projects/:id" element={null} />
      <Route path="/projects/create" element={null} />

      {/* Alumni */}
      <Route path="/alumni" element={null} />
      <Route path="/alumni/:id" element={null} />

      {/* Messaging */}
      <Route path="/messages" element={null} />
      <Route path="/messages/:conversationId" element={null} />

      {/* Jobs */}
      <Route path="/jobs" element={null} />
      <Route path="/jobs/:id" element={null} />
      <Route path="/jobs/post" element={null} />

      {/* Admin */}
      <Route path="/admin" element={null} />
      <Route path="/admin/users" element={null} />
      <Route path="/admin/verifications" element={null} />

      {/* User Profile */}
      <Route path="/profile/:id" element={null} />
    </Routes>
  );
}
