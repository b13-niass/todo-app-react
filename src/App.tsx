import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppLayout } from './components/layout/AppLayout';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { TodosIndex } from './pages/TodosIndex';
import { TodoCreate } from './pages/TodoCreate';
import { TodoEdit } from './pages/TodoEdit';
import { TodoShow } from './pages/TodoShow';
import { ProtectedRoute } from './components/ProtectedRoute';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <AppLayout>
                    <Routes>
                        <Route path="/" element={<Navigate to="/todos" replace />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/todos" element={<TodosIndex />} />
                        <Route path="/todos/:id" element={<TodoShow />} />
                        <Route
                            path="/todos/create"
                            element={
                                <ProtectedRoute>
                                    <TodoCreate />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/todos/:id/edit"
                            element={
                                <ProtectedRoute>
                                    <TodoEdit />
                                </ProtectedRoute>
                            }
                        />
                    </Routes>
                </AppLayout>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;