// Course data
const courses = [
  {
    title: "Certificate Course in Structured Query Language using MySQL",
    description: "Learn the fundamentals of SQL and how to manage databases effectively.",
    category: "SQL",
    categoryType: "sql"
  },
  {
    title: "Introduction to Python",
    description: "Get started with Python programming, covering basic concepts and practical applications.",
    category: "Python",
    categoryType: "python"
  },
  {
    title: "Certificate Course in Basic Python",
    description: "A comprehensive course to build your Python skills from scratch.",
    category: "Python",
    categoryType: "python"
  },
  {
    title: "Advanced Program in Cyber Security",
    description: "Deep dive into advanced concepts in Cyber Security and threat management.",
    category: "Cyber Security",
    categoryType: "cyber"
  },
  {
    title: "Certificate Course in Linux Server Administration",
    description: "Gain expertise in Linux server management and administration.",
    category: "Linux",
    categoryType: "linux"
  },
  {
    title: "Certificate Course in Cyber Security",
    description: "Understand the principles of Cyber Security and how to implement them effectively.",
    category: "Cyber Security",
    categoryType: "cyber"
  },
  {
    title: "AWS Certification Course",
    description: "Master Amazon Web Services and get certified in cloud computing and cloud architecture.",
    category: "AWS",
    categoryType: "aws"
  },
  {
    title: "HTML Certification Course",
    description: "Learn HTML, the foundational language of web development, and get certified in building websites.",
    category: "Web Development",
    categoryType: "web"
  },
  {
    title: "Javascript Certification Course",
    description: "Become proficient in JavaScript programming and enhance your web development skills.",
    category: "Web Development",
    categoryType: "web"
  },
  {
    title: "Basic AI Certification Course",
    description: "Learn the basics of Artificial Intelligence and its applications in the real world.",
    category: "AI",
    categoryType: "ai"
  },
  {
    title: "ReactJS Certification Course",
    description: "Master ReactJS to build interactive user interfaces and dynamic web applications.",
    category: "Web Development",
    categoryType: "web"
  },
  {
    title: "NodeJS Certification Course",
    description: "Learn how to build server-side applications using Node.js, a powerful backend framework.",
    category: "Web Development",
    categoryType: "web"
  },
  {
    title: "React Native Certification Course",
    description: "Get certified in building cross-platform mobile applications using React Native.",
    category: "Mobile Development",
    categoryType: "mobile"
  },
  {
    title: "AngularJS Certification Course",
    description: "Learn AngularJS to create dynamic, single-page applications with ease.",
    category: "Web Development",
    categoryType: "web"
  },
  {
    title: "TypeScript Certification Course",
    description: "Understand the power of TypeScript to write clean, maintainable, and scalable JavaScript applications.",
    category: "Web Development",
    categoryType: "web"
  },
  {
    title: "C Program Certification Course",
    description: "Master the C programming language and become proficient in developing software applications and system-level programming.",
    category: "Programming",
    categoryType: "programming"
  }
];

// Render courses
function renderCourses() {
  const coursesGrid = document.getElementById('courses-grid');
  
  courses.forEach((course, index) => {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.style.animationDelay = `${index * 0.05}s`;
    
    card.innerHTML = `
      <div class="card-header">
        <h3>${course.title}</h3>
        <span class="badge badge-${course.categoryType}">${course.category}</span>
      </div>
      <p>${course.description}</p>
      <div class="card-buttons">
        <button class="btn btn-secondary" onclick="enrollCourse('${course.title}')">Enroll Now</button>
        <button class="btn btn-secondary" onclick="viewDetails('${course.title}')">Course Details</button>
      </div>
    `;
    
    coursesGrid.appendChild(card);
  });
}

// Button click handlers
function enrollCourse(courseName) {
  alert(`Enrolling in: ${courseName}`);
}

function viewDetails(courseName) {
  alert(`Viewing details for: ${courseName}`);
}

function exploreCourses() {
  document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', renderCourses);
