// Starter data
const students = [
  { name: "Anna", grade: 92 },
  { name: "Ben", grade: 78 },
  { name: "Clara", grade: 88 },
  { name: "David", grade: 84 },
  { name: "Ella" } // no grade, should use default
];

// Start coding here...

// 1 Uppercase names
const uppercaseNames = students.map(student => student.name.toUpperCase());
document.getElementById("uppercase").innerHTML = uppercaseNames.join("<br>");

// 2 Students with grade ≥ 85
const highGrades = students.filter(student => (student.grade ?? 0) >= 85);
document.getElementById("highGrades").innerHTML = highGrades.map(s => s.name).join("<br>");

// 3 Average grade
const totalGrades = students.reduce((sum, student) => sum + (student.grade ?? 0), 0);
const average = totalGrades / students.length;
document.getElementById("average").innerHTML = average.toFixed(2);

// 4&5 Formatted info using destructuring and default grade
const displayStudent = ({ name, grade = 0 }) => `Student: ${name}, Grade: ${grade}`;
const formatted = students.map(displayStudent);
document.getElementById("formattedStudentDetails").innerHTML = formatted.join("<br>");
