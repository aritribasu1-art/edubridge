
function matchTeachers(student, teachers) {
  if (!student || !Array.isArray(teachers)) {
    return [];
  }

  const studentSubjects = (student.subjects || []).map((subject) =>
    String(subject).trim().toLowerCase()
  );

  const studentMode = String(student.learningMode || '').toLowerCase();
  const studentCity = String(student.city || '').trim().toLowerCase();
  const studentState = String(student.state || '').trim().toLowerCase();

  return teachers
    .filter((teacher) => teacher.status === 'Approved')
    .map((teacher) => {
      const teacherSubjects = (teacher.subjects || []).map((subject) =>
        String(subject).trim().toLowerCase()
      );

      const matchingSubjects = studentSubjects.filter((subject) =>
        teacherSubjects.includes(subject)
      );

      let score = matchingSubjects.length * 10;

      const teacherMode = String(teacher.teachingMode || '').toLowerCase();

      if (
        teacherMode.includes('both') ||
        studentMode.includes('both') ||
        teacherMode === studentMode
      ) {
        score += 5;
      }

      const teacherCity = String(teacher.city || '').trim().toLowerCase();
      const teacherState = String(teacher.state || '').trim().toLowerCase();

      if (studentCity && studentCity === teacherCity) {
        score += 5;
      } else if (studentState && studentState === teacherState) {
        score += 3;
      }

      return {
        ...teacher,
        matchingSubjects,
        matchScore: score,
      };
    })
    .filter((teacher) => teacher.matchingSubjects.length > 0)
    .sort((a, b) => b.matchScore - a.matchScore);
}

export default matchTeachers;
