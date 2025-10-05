import axios from "axios";



const apiClient = axios.create({
  baseURL: 'http://127.0.0.1:8000/v1', // URL หลักของ API
  headers: {
    'Content-Type': 'application/json',
    // 'Authorization': 'Bearer YOUR_TOKEN' 
  }
});

export const fetchAnimeList= async (page = 1) => { // กำหนดค่า default เป็น 1
  try {
    // 👇 ส่ง page ไปเป็น query parameter (?page=...)
    const response = await apiClient.get('/animes', {
      params: {
        page: page 
      }
    });
    
    // เราจะ return response ทั้งหมด เพื่อให้ component ได้ข้อมูล page และ totalPages
    return response.data;

  } catch (error) {
    console.error('Error fetching animes:', error);
    throw error;
  }
};

export default apiClient;
