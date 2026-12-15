import { useEffect, useState } from 'react';
import api from './api';

const emptyStudent = {
  codigo: '',
  dni: '',
  nombres: '',
  apellidos: '',
  correoElectronico: '',
  carreraProfesional: '',
};

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [login, setLogin] = useState({ correo: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyStudent);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState('');

  const loadStudents = async () => {
    try {
      const response = await api.get('/students');
      setStudents(response.data);
    } catch (error) {
      setFormError('No se pudieron cargar los estudiantes.');
    }
  };

  useEffect(() => {
    if (token) loadStudents();
  }, [token]);

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoginError('');
    try {
      const response = await api.post('/login', login);
      localStorage.setItem('token', response.data.token);
      setToken(response.data.token);
    } catch (error) {
      setLoginError(error.response?.data?.detail || 'Correo o contraseña incorrectos.');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');
    try {
      if (editingId) {
        await api.put(`/students/${editingId}`, form);
      } else {
        await api.post('/students', form);
      }
      setForm(emptyStudent);
      setEditingId(null);
      await loadStudents();
    } catch (error) {
      setFormError(error.response?.data?.detail || 'Complete todos los campos obligatorios.');
    }
  };

  const editStudent = (student) => {
    setEditingId(student.id);
    setForm({
      codigo: student.codigo,
      dni: student.dni,
      nombres: student.nombres,
      apellidos: student.apellidos,
      correoElectronico: student.correoElectronico,
      carreraProfesional: student.carreraProfesional,
    });
  };

  const deleteStudent = async (id) => {
    if (!window.confirm('¿Eliminar este estudiante?')) return;
    try {
      await api.delete(`/students/${id}`);
      await loadStudents();
    } catch (error) {
      setFormError('No se pudo eliminar el estudiante.');
    }
  };

  if (!token) {
    return (
      <main className="login-page">
        <form className="login-card" onSubmit={handleLogin}>
          <h1>Inicio de sesión</h1>
          <label htmlFor="correo">Correo electrónico</label>
          <input
            id="correo"
            type="email"
            value={login.correo}
            onChange={(event) => setLogin({ ...login, correo: event.target.value })}
            required
          />
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            type="password"
            value={login.password}
            onChange={(event) => setLogin({ ...login, password: event.target.value })}
            required
          />
          {loginError && <p className="error">{loginError}</p>}
          <button type="submit">Iniciar sesión</button>
        </form>
      </main>
    );
  }

  return (
    <main className="app">
      <header>
        <h1>Gestión de estudiantes</h1>
        <button
          className="logout"
          onClick={() => {
            localStorage.removeItem('token');
            setToken(null);
          }}
        >
          Cerrar sesión
        </button>
      </header>
      <section className="content">
        <form className="student-form" onSubmit={handleSubmit}>
          <h2>{editingId ? 'Editar estudiante' : 'Registrar estudiante'}</h2>
          {[
            ['codigo', 'Código'],
            ['dni', 'DNI'],
            ['nombres', 'Nombres'],
            ['apellidos', 'Apellidos'],
            ['correoElectronico', 'Correo electrónico'],
            ['carreraProfesional', 'Carrera profesional'],
          ].map(([field, label]) => (
            <div className="field" key={field}>
              <label htmlFor={field}>{label}</label>
              <input
                id={field}
                type={field === 'correoElectronico' ? 'email' : 'text'}
                value={form[field]}
                onChange={(event) => setForm({ ...form, [field]: event.target.value })}
                required
              />
            </div>
          ))}
          {formError && <p className="error">{formError}</p>}
          <div className="form-actions">
            <button type="submit">{editingId ? 'Actualizar' : 'Registrar estudiante'}</button>
            {editingId && (
              <button
                type="button"
                className="cancel"
                onClick={() => {
                  setEditingId(null);
                  setForm(emptyStudent);
                }}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Código</th>
                <th>DNI</th>
                <th>Nombres</th>
                <th>Apellidos</th>
                <th>Correo electrónico</th>
                <th>Carrera profesional</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.codigo}</td>
                  <td>{student.dni}</td>
                  <td>{student.nombres}</td>
                  <td>{student.apellidos}</td>
                  <td>{student.correoElectronico}</td>
                  <td>{student.carreraProfesional}</td>
                  <td>
                    <button className="edit" onClick={() => editStudent(student)}>Editar</button>
                    <button className="delete" onClick={() => deleteStudent(student.id)}>Eliminar</button>
                  </td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr>
                  <td colSpan="8" className="empty">No hay estudiantes registrados.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default App;
