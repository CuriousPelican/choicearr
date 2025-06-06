import axios from "axios";

export function updateFilm() {
  const update = async () => {
    try {
      const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/update`);
      console.log("Update completed. Movies updated:", res.data.count);
    } catch (error) {
      console.error("Failed to update movies:", error);
    }
  };

  return { update };
}