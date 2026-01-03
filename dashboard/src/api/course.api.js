// src/api/course.api.js
import axiosInstance from './axios'

export const courseAPI = {
  getMyCourses: () => axiosInstance.get('/courses/instructor/my-courses'),
  getCourseById: (id) => axiosInstance.get(`/courses/${id}`),
  createCourse: (courseData) => {
    const formData = new FormData()
    Object.keys(courseData).forEach(key => {
      if (courseData[key] !== null && courseData[key] !== undefined) {
        formData.append(key, courseData[key])
      }
    })
    return axiosInstance.post('/courses', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },
  // updateCourse: (id, courseData) => {
  //   const formData = new FormData()
  //   Object.keys(courseData).forEach(key => {
  //     if (courseData[key] !== null && courseData[key] !== undefined) {
  //       formData.append(key, courseData[key])
  //     }
  //   })
  //   return axiosInstance.put(`/courses/${id}`, formData, {
  //     headers: { 'Content-Type': 'multipart/form-data' }
  //   })
  // },
  updateCourse: (id, formData) => {
  return axiosInstance.put(`/courses/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
},

  deleteCourse: (id) => axiosInstance.delete(`/courses/${id}`),
}