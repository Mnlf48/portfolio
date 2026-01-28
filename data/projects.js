const projectsData = [
    {
        title: 'SwapIt',
        description: 'My first web development group project with 3 other members. Developed and designed a responsive UI/UX design using HTML, CSS, and JavaScript. This project helped us gain practical experience in collaborative web development and responsive design principles.',
        tech: ['HTML', 'CSS', 'JavaScript'],
        liveUrl: null,
        githubUrl: 'https://github.com/adaronairad/wd_finals'
    },
    {
        title: 'IT Service Ticketing System',
        description: 'A full-stack web-based IT ticketing system designed to streamline support workflows and improve response efficiency. Features include user ticket submission, status tracking, history logging, admin controls for ticket assignment, prioritization, and analytics dashboards for complete issue visibility.',
        tech: ['PHP', 'MySQL', 'JavaScript', 'CSS'],
        liveUrl: null,
        githubUrl: 'https://github.com/Mnlf48/itfinal'
    },
    {
        title: 'AcronoDroid',
        description: 'A mobile application that simplifies programming and computer science acronyms for beginners. Implemented an acronym lookup feature with clear, student-friendly explanations for commonly used technical terms. Designed with an intuitive UI to improve learning efficiency and reduce time spent searching for definitions online.',
        tech: ['Android Studio', 'Java', 'Kotlin', 'XML'],
        liveUrl: null,
        githubUrl: 'https://github.com/emirjeremiah/AcronoDroid-Project'
    }
];

if (typeof module !== 'undefined' && module.exports) {
    module.exports = projectsData;
}