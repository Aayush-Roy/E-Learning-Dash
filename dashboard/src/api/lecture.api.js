// src/api/lecture.api.js
import axiosInstance from './axios'

export const lectureAPI = {
  getLecturesByCourse: (courseId) => 
    axiosInstance.get(`/lectures/course/${courseId}`),
  createLecture: (courseId, lectureData) => {
    const formData = new FormData()
    Object.keys(lectureData).forEach(key => {
      if (lectureData[key] !== null && lectureData[key] !== undefined) {
        formData.append(key, lectureData[key])
      }
    })
    return axiosInstance.post(`/lectures/course/${courseId}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },
  updateLecture: (lectureId, lectureData) => {
    const formData = new FormData()
    Object.keys(lectureData).forEach(key => {
      if (lectureData[key] !== null && lectureData[key] !== undefined) {
        formData.append(key, lectureData[key])
      }
    })
    return axiosInstance.put(`/lectures/${lectureId}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },
  deleteLecture: (lectureId) => axiosInstance.delete(`/lectures/${lectureId}`),
}