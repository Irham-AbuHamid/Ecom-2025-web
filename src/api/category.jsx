import axios from "axios"

export const createCategory = async (token, data) => {
  return await axios.post("https://ecom-2025-api.vercel.app/api/category", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
}
export const listCategory = async () => {
  return await axios.get("https://ecom-2025-api.vercel.app/api/category")
}
export const removeCategory = async (token, id) => {
  return await axios.delete("https://ecom-2025-api.vercel.app/api/category/"+id, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
}
