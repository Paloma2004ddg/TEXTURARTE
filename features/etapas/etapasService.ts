// src/features/etapas/etapasService.ts
import api from "../../services/api";

export interface EtapaPintura {
  id?: number;
  obraId: number;
  nombreEtapa: string;
  orden: number;
}

export async function getEtapas(): Promise<EtapaPintura[]> {
  const { data } = await api.get<EtapaPintura[]>("/etapas");
  return data;
}

export async function getEtapasByObra(obraId: number): Promise<EtapaPintura[]> {
  const { data } = await api.get<EtapaPintura[]>(`/etapas/obra/${obraId}`);
  return data;
}

export async function createEtapa(
  payload: Omit<EtapaPintura, "id">
): Promise<EtapaPintura> {
  const { data } = await api.post<EtapaPintura>("/etapas", payload);
  return data;
}

// OJO: en tu backend no hay endpoints para PUT/DELETE de etapas,
// así que acá NO definimos update/delete para no generar 404.
