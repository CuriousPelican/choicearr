import axios from "axios";

export function updateFilm() {
  const update = async () => {
    try {
      const res = await axios.post("http://localhost:8000/update");
      console.log("Update completed. Movies updated:", res.data.count);
    } catch (error) {
      console.error("Failed to update movies:", error);
    }
  };

  return { update };
}