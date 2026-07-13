import { useState, useEffect } from "react";
import {
  getAvances,
  createAvance,
  updateAvance,
  deleteAvance,
} from "../api/avances";

export const useAvances = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAvances = async () => {
    try {
      setLoading(true);
      const { data } = await getAvances();
      setRows(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAvances();
  }, []);

  const addAvance = async (form) => {
    await createAvance(form);
    await fetchAvances();
  };

  const editAvance = async (id, form) => {
    await updateAvance(id, form);
    await fetchAvances();
  };

  const removeAvance = async (id) => {
    await deleteAvance(id);
    await fetchAvances();
  };

  return { rows, loading, addAvance, editAvance, removeAvance };
};
