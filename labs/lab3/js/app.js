function validateLogin(login, password) {
  if (login === "" || password === "") {
    return "Заполните оба поля";
  }
  if (login === "ivanov" && password === "student123") {
    return "Добро пожаловать!";
  }
  return "Неверный логин или пароль";
}

const grades = [
  { subject: "Проектирование интерфейсов", semester: 3, grade: 5 },
  { subject: "Базы данных", semester: 3, grade: 4 },
  { subject: "Математика", semester: 3, grade: 4 },
  { subject: "Операционные системы", semester: 2, grade: 4 },
  { subject: "Дискретная математика", semester: 2, grade: 5 },
];

function getGradesBySemester(grades, semester) {
  return grades.filter(item => item.semester === semester);
}

function getAverageGrade(grades) {
  if (grades.length === 0) return 0;
  return grades.reduce((sum, item) => sum + item.grade, 0) / grades.length;
}

// ДЗ: средний балл по семестру
function getAverageGradeBySemester(grades, semester) {
  return getAverageGrade(getGradesBySemester(grades, semester));
}

// ДЗ: предмет с максимальной оценкой
function getBestSubject(grades) {
  return grades.reduce((best, item) => (item.grade > best.grade ? item : best), grades[0]);
}

console.log("=== validateLogin ===");
console.log(validateLogin("", ""));
console.log(validateLogin("ivanov", "wrong"));
console.log(validateLogin("ivanov", "student123"));

console.log("=== grades ===");
console.log(grades);

console.log("=== getGradesBySemester(3) ===");
console.log(getGradesBySemester(grades, 3));

console.log("=== getAverageGrade ===");
console.log(getAverageGrade(grades));

console.log("=== getAverageGradeBySemester(3) (ДЗ) ===");
console.log(getAverageGradeBySemester(grades, 3));

console.log("=== getBestSubject (ДЗ) ===");
console.log(getBestSubject(grades));