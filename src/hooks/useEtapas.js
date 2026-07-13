import { useState, useEffect } from "react";
import {
  getEtapas,
  createEtapa,
  updateEtapa,
  deleteEtapa,
} from "../api/etapas";

export const useEtapas = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchEtapas = async () => {
    try {
      setLoading(true);
      const { data } = await getEtapas();
      setRows(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEtapas();
  }, []);

  const addEtapa = async (form) => {
    await createEtapa(form);
    await fetchEtapas();
  };

  const editEtapa = async (id, form) => {
    await updateEtapa(id, form);
    await fetchEtapas();
  };

  const removeEtapa = async (id) => {
    await deleteEtapa(id);
    await fetchEtapas();
  };

  return { rows, loading, addEtapa, editEtapa, removeEtapa };
};
