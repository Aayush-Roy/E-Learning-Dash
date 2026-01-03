// src/pages/courses/CourseDetail.jsx
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
// import { courseAPI, lectureAPI } from '../../api/course.api'
import toast from 'react-hot-toast'
import Loader from '../../components/Loader'
import { courseAPI } from '../../api/course.api'
import { lectureAPI } from '../../api/lecture.api'

const CourseDetail = () => {
  const { id } = useParams()
  const [course, setCourse] = useState(null)
  const [lectures, setLectures] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCourseDetails()
  }, [id])
  const handleDeleteLecture = async (lectureId) => {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this lecture?'
  );

  if (!confirmDelete) return;

  try {
    const res = await lectureAPI.deleteLecture(lectureId);
    console.log('Delete Lecture Response:', res.data);
    toast.success('Lecture deleted successfully');

    // UI update without refetch
    setLectures((prevLectures) =>
      prevLectures.filter((lecture) => lecture._id !== lectureId)
    );
  } catch (error) {
    toast.error(
      error.response?.data?.message || 'Failed to delete lecture'
    );
  }
};

  const fetchCourseDetails = async () => {
    try {
      const [courseRes, lecturesRes] = await Promise.all([
        courseAPI.getCourseById(id),
        lectureAPI.getLecturesByCourse(id)
      ])
      console.log('Course Details:', courseRes.data.data.course)
      console.log('Lectures:', lecturesRes.data.data.lectures)
      
      setCourse(courseRes.data.data.course)
      setLectures(lecturesRes.data.data.lectures || [])
    } catch (error) {
      toast.error('Failed to load course details')
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <Loader />

  if (!course) {
    return (
      <div className="p-6 md:ml-64">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Course not found
          </h1>
          <Link
            to="/courses"
            className="text-primary-600 hover:text-primary-500 dark:text-primary-400"
          >
            Back to courses
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 md:ml-64">
      <div className="max-w-6xl mx-auto">
        {/* Course Header */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            {course.thumbnail && (
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full md:w-64 h-48 object-cover rounded-lg"
              />
            )}
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {course.title}
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {course.description}
                  </p>
                </div>
                <Link
                  to={`/courses/edit/${id}`}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  Edit Course
                </Link>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Price</p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    ${course.price || 0}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Category</p>
                  <p className="text-lg font-medium text-gray-900 dark:text-white">
                    {course.category}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Level</p>
                  <p className="text-lg font-medium text-gray-900 dark:text-white capitalize">
                    {course.level}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Students</p>
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    {course.enrolledStudents || 0}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lectures Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Course Lectures</h2>
            <Link
              to={`/lectures/create/${id}`}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              Add Lecture
            </Link>
          </div>

          {lectures.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                No lectures yet. Add your first lecture to this course.
              </p>
              <Link
                to={`/lectures/create/${id}`}
                className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
              >
                Create Lecture
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {lectures && lectures
                .sort((a, b) => a.position - b.position)
                .map((lecture) => (
                  <div
                    key={lecture._id}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                          <span className="text-primary-700 dark:text-primary-300 font-bold">
                            {lecture.position}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900 dark:text-white">
                            {lecture.title}
                            {lecture.isPreview && (
                              <span className="ml-2 px-2 py-1 text-xs bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded">
                                Preview
                              </span>
                            )}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {lecture.duration || '0'} min
                          </p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Link
                          to={`/lectures/edit/${lecture._id}`}
                          className="px-3 py-1 text-sm bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded hover:bg-gray-300 dark:hover:bg-gray-600"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDeleteLecture(lecture._id)}
                          className="px-3 py-1 text-sm bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded hover:bg-red-200 dark:hover:bg-red-800"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    {lecture.description && (
                      <p className="mt-2 text-gray-600 dark:text-gray-400 text-sm">
                        {lecture.description}
                      </p>
                    )}
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CourseDetail