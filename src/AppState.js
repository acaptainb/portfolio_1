import { reactive } from 'vue'

// placeholder image (you will replace later)
import placeholderImg from './assets/img/hqdefault.jpg'

export const AppState = reactive({
  currentYear: new Date().getFullYear(),

  about: {
    name: "Abdulaziz Abbasov",
    title: "Computer Engineering Student | Software Engineer",
    summary: "Computer engineering student with experience building full-stack web applications using modern frameworks and databases. Winner of the Congressional App Challenge in Idaho with a focus on practical, user-centered software solutions."
  },

  applications: [
    {
      title: "The Noteworks",
      img: placeholderImg,
      description: `
**Full-Stack Note-Taking Web Application**  
Winner – Congressional App Challenge (ID-01)

A web application for organizing, tagging, and managing class notes.

- Built with **Vue.js, JavaScript, HTML/CSS, Node.js, and MongoDB**
- Implemented authentication and secure data handling
- Designed UI/UX focused on productivity
- Deployed a live production version
      `
    }
    // add more projects here later
  ],

  experiences: [
    {
      title: "Codeworks Academy",
      company: "Web Development Program",
      dates: "Summer 2024",
      summary: `
- Built web applications using HTML, CSS, JavaScript, and C#
- Gained experience with version control and debugging
- Worked on hands-on projects and structured coursework
      `
    },
    {
      title: "Food Champion",
      company: "Taco Bell",
      dates: "Summer 2024",
      summary: `
- Worked in a fast-paced team environment
- Maintained accuracy, efficiency, and cleanliness under pressure
- Developed communication and time-management skills
      `
    }
  ],

  socialLinks: [
    { icon: 'mdi mdi-linkedin', href: '', name: 'LinkedIn' },
    { icon: 'mdi mdi-github', href: '', name: 'GitHub' }
  ]
})
