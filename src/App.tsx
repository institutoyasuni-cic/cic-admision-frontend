import React, { useState, useEffect } from 'react';
import { UserPlus, Save, UploadCloud, CheckCircle, AlertCircle, FileText, Phone, Mail, Calendar } from 'lucide-react';
import { postRegistrar, getTiposDocumento, type AdmisionRequestDTO } from './api/admisionApi';

interface TipoDocumento {
  id: number;
  nombre: string;
  esObligatorio: boolean;
}

const App: React.FC = () => {
  const [form, setForm] = useState<AdmisionRequestDTO>({
    idTipoIdentificacion: 1,
    numeroDocumento: '',
    primerNombre: '',
    segundoNombre: '',
    primerApellido: '',
    segundoApellido: '',
    idSexo: 1,
    correoPersonal: '',
    fechaNacimiento: '',
    numeroCelular: '',
  });

  const [files, setFiles] = useState<Record<number, File>>({});
  const [tiposDoc, setTiposDoc] = useState<TipoDocumento[]>([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getTiposDocumento()
      .then(res => setTiposDoc(res.data))
      .catch(err => console.error("Error cargando tipos de documento", err));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (tipoId: number, file: File | null) => {
    if (file) {
      setFiles(prev => ({ ...prev, [tipoId]: file }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const selectedFiles = Object.values(files);
      const selectedTipoIds = Object.keys(files).map(Number);
      
      await postRegistrar(form, selectedFiles, selectedTipoIds);
      setSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      setError(err?.response?.data || "Ocurrió un error al procesar tu solicitud.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="admision-layout">
        <div className="admision-card" style={{ textAlign: 'center', padding: '60px 40px' }}>
          <CheckCircle size={80} color="#2d5a27" style={{ marginBottom: '20px' }} />
          <h1 style={{ fontFamily: 'var(--font-heading)', color: 'var(--primary)', marginBottom: '15px' }}>
            ¡Registro Enviado Exitosamente!
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            Tus datos han sido recibidos. Pronto nos pondremos en contacto contigo a través de <strong>{form.correoPersonal}</strong>.
          </p>
          <button 
            className="btn-primary" 
            style={{ marginTop: '30px', maxWidth: '200px' }}
            onClick={() => window.location.reload()}
          >
            Volver al Inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admision-layout">
      <div className="admision-card">
        <header className="admision-header">
          <UserPlus size={48} style={{ marginBottom: '15px' }} />
          <h1>Admisión Digital {new Date().getFullYear()}</h1>
          <p>Completa tus datos para iniciar tu proceso de inscripción en el CIC Yasuní</p>
        </header>

        <form className="admision-form" onSubmit={handleSubmit}>
          {error && (
            <div style={{ background: '#fff5f5', border: '1px solid #feb2b2', color: '#c53030', padding: '15px', borderRadius: '8px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <AlertCircle size={20} />
              {error}
            </div>
          )}

          <h2 className="section-title">1. Información de Identidad</h2>
          <div className="grid-2">
            <div className="form-group">
              <label>Tipo de Documento *</label>
              <select className="form-control" name="idTipoIdentificacion" value={form.idTipoIdentificacion} onChange={handleChange} required>
                <option value={1}>Cédula</option>
                <option value={2}>Pasaporte</option>
              </select>
            </div>
            <div className="form-group">
              <label>Número de Documento *</label>
              <input 
                type="text" 
                className="form-control" 
                name="numeroDocumento" 
                placeholder="Ej: 1712345678"
                value={form.numeroDocumento} 
                onChange={handleChange} 
                required 
              />
            </div>
            <div className="form-group">
              <label>Primer Nombre *</label>
              <input type="text" className="form-control" name="primerNombre" value={form.primerNombre} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Segundo Nombre</label>
              <input type="text" className="form-control" name="segundoNombre" value={form.segundoNombre} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Primer Apellido *</label>
              <input type="text" className="form-control" name="primerApellido" value={form.primerApellido} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Segundo Apellido</label>
              <input type="text" className="form-control" name="segundoApellido" value={form.segundoApellido} onChange={handleChange} />
            </div>
          </div>

          <h2 className="section-title">2. Datos de Contacto y Otros</h2>
          <div className="grid-2">
            <div className="form-group">
              <label>Correo Electrónico Personal *</label>
              <input type="email" className="form-control" name="correoPersonal" value={form.correoEmail} onChange={handleChange} placeholder="nombre@ejemplo.com" required />
            </div>
            <div className="form-group">
              <label>Número Celular</label>
              <input type="tel" className="form-control" name="numeroCelular" value={form.numeroCelular} onChange={handleChange} placeholder="09XXXXXXXX" />
            </div>
            <div className="form-group">
              <label>Sexo *</label>
              <select className="form-control" name="idSexo" value={form.idSexo} onChange={handleChange}>
                <option value={1}>Hombre</option>
                <option value={2}>Mujer</option>
              </select>
            </div>
            <div className="form-group">
              <label>Fecha de Nacimiento</label>
              <input type="date" className="form-control" name="fechaNacimiento" value={form.fechaNacimiento} onChange={handleChange} />
            </div>
          </div>

          <h2 className="section-title">3. Expediente Digital (PDF / Imagen)</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '15px' }}>
            Por favor, adjunta los documentos requeridos para validar tu inscripción.
          </p>
          <div className="docs-grid">
            {tiposDoc.map(tipo => (
              <div key={tipo.id} className={`doc-uploader ${files[tipo.id] ? 'selected' : ''}`}>
                <UploadCloud size={24} color={files[tipo.id] ? '#4caf50' : '#a0aec0'} />
                <span className="doc-name">{tipo.nombre} {tipo.esObligatorio && '*'}</span>
                <input 
                  type="file" 
                  accept=".pdf,image/*" 
                  onChange={(e) => handleFileChange(tipo.id, e.target.files?.[0] || null)} 
                  required={tipo.esObligatorio}
                />
                {files[tipo.id] && <p style={{ fontSize: '0.7rem', color: '#4caf50', marginTop: '5px' }}>{files[tipo.id].name}</p>}
              </div>
            ))}
          </div>

          <div style={{ marginTop: '40px' }}>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Procesando...' : (
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                  <Save size={20} /> Finalizar Inscripción
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
      
      <footer style={{ marginTop: '40px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
        © {new Date().getFullYear()} CIC Yasuní - Proceso de Admisión Digital
      </footer>
    </div>
  );
};

export default App;
