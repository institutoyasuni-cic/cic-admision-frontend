import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8081/api/v1/public/admision';

export const admisionApi = axios.create({
  baseURL: API_BASE_URL,
});

export interface AdmisionRequestDTO {
  idTipoIdentificacion: number;
  numeroDocumento: string;
  primerNombre: string;
  segundoNombre?: string;
  primerApellido: string;
  segundoApellido?: string;
  idSexo?: number;
  correoPersonal: string;
  fechaNacimiento?: string;
  numeroCelular?: string;
}

export const postRegistrar = (datos: AdmisionRequestDTO, files: File[], tipoIds: number[]) => {
  const formData = new FormData();
  formData.append('datos', JSON.stringify(datos));
  
  files.forEach((file) => {
    formData.append('files', file);
  });
  
  tipoIds.forEach((id) => {
    formData.append('tipoIds', String(id));
  });

  return admisionApi.post('/registrar', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const getTiposDocumento = () => admisionApi.get('/tipos-documento');
