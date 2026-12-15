const students = [
    { name: "Hana", score: 90, track: "Frontend" },
    { name: "Dawit", score: 72, track: "Backend" },
    { name: "Sara", score: 85, track: "Frontend" },
    { name: "Samuel", score: 58, track: "Backend" }
];

const calculateGrade = (score) => {
    if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else {
        return "F";
    }
};

const filterStudents = (students, minScore) => {
    const result = students.filter((student) => {
        return student.score >= minScore;
    });

    return result;
};

const averageScore = (students) => {
    if (students.length === 0) {
        return 0;
    }

    let total = 0;

    students.forEach((student) => {
        total = total + student.score;
    });

    let average = total / students.length;

    return Number(average.toFixed(2));
};

const searchByName = (students, query) => {
    const result = students.filter((student) => {
        return student.name.toLowerCase().includes(query.toLowerCase());
    });

    return result;
};

const getSummary = (students) => {
    if (students.length === 0) {
        return {
            total: 0,
            average: 0,
            highest: 0,
            lowest: 0
        };
    }

    let highest = students[0].score;
    let lowest = students[0].score;

    students.forEach((student) => {
        if (student.score > highest) {
            highest = student.score;
        }

        if (student.score < lowest) {
            lowest = student.score;
        }
    });

    return {
        total: students.length,
        average: averageScore(students),
        highest: highest,
        lowest: lowest
    };
};

console.log("1. Calculate Grade:");
console.log(calculateGrade(85));

console.log("2. Filter Students:");
console.log(filterStudents(students, 80));

console.log("3. Average Score:");
console.log(averageScore(students));

console.log("4. Search By Name:");
console.log(searchByName(students, "sam"));

console.log("5. Get Summary:");
console.log(getSummary(students));