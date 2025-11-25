export const TTL = {
  USER: 60 * 5, // 5 minutes
  USER_PROFILE: 60 * 10, // 10 minutes
  COURSES_LIST: 60 * 5,
  COURSE: 60 * 10,
  CATEGORIES: 60 * 60, // 1 hour
  ENROLLMENT: 60 * 5,
};

export const keys = {
  user: (id: number | string) => `user:${id}`,
  userProfile: (id: number | string) => `user:${id}:profile`,
  coursesList: () => `courses:all`,
  course: (id: number | string) => `course:${id}`,
  categoriesList: () => `categories:all`,
  enrollment: (id: number | string) => `enrollment:${id}`,
  courseStudents: (courseId: number | string) => `course:${courseId}:students`,
};
