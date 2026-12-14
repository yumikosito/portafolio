import type { Localized, Experience } from '../types/data'

export const experience: Localized<Experience> = {
  esp: [
    {
      img: '/experience/evoting.jpg',
      role: 'Desarrolladora Full Stack Junior',
      place: 'EVoting Global',
      date: 'Nov 2025 - Actualidad',
      color: '#e0ecfd',
      tasks: [
        'Mantención y mejora de las plataformas de la empresa, y desarrollo de nuevas funcionalidades con TypeScript, Scala, Node.js, MongoDB y PostgreSQL.',
        'Trabajo colaborativo dentro del equipo de desarrollo y en estrecha coordinación con QA, asegurando la calidad de cada entrega.',
        'Integración de herramientas de IA como Claude en el flujo de trabajo, agilizando el desarrollo, la revisión de código y la resolución de problemas.',
        'Control de versiones con Git y GitHub, trabajando con ramas y pull requests para mantener un código ordenado y trazable.',
      ],
    },
    {
      img: '/experience/globant.png',
      role: 'Pasante Test Automation Engineer',
      place: 'Globant',
      date: 'Ago 2025 - Sep 2025',
      color: '#dffcd4ff',
      tasks: [
        'Participación en charlas sobre los equipos multidisciplinarios de TI, adquiriendo comprensión de los distintos roles y del ciclo completo de desarrollo.',
        'Aplicación de pruebas automatizadas de UI en un sitio de ecommerce utilizando Playwright, Python y Behave con enfoque BDD.',
        'Ejecución de pruebas de APIs REST empleando Bruno y JavaScript, validando endpoints, respuestas y manejo de errores.',
      ],
    },
    {
      img: '/experience/ucchristus.png',
      role: 'Nutricionista clínica',
      place: 'Hospital Cínico UC Christus',
      date: 'Mar 2021 - Mar 2024',
      color: '#f3e3f8',
      tasks: [
        'Trato directo con pacientes, equipo médico multidisciplinario, personal dietético y personal de central de alimentación.',
        'Planificación y pedido de orden dietética según lo requerido por paciente, relacionando patologías, síntomas, preferencias e indicación médica.',
        'Supervisión de personal dietético para entrega de bandejas, almuerzos especiales, rellenado de controles de ingesta e hidratación.',
      ],
    },
  ],
  eng: [
    {
      img: '/experience/evoting.jpg',
      role: 'Junior Full Stack Developer',
      place: 'EVoting Global',
      date: 'November 2025 - Present',
      color: '#e0ecfd',
      tasks: [
        'Maintenance and improvement of the company\'s platforms, and development of new features using TypeScript, Scala, Node.js, MongoDB and PostgreSQL.',
        'Collaborative work within the development team and in close coordination with QA, ensuring the quality of every release.',
        'Integration of AI tools such as Claude into the workflow, speeding up development, code review and problem solving.',
        'Version control with Git and GitHub, working with branches and pull requests to keep the codebase organized and traceable.',
      ],
    },
    {
      img: '/experience/globant.png',
      role: 'Test Automation Engineer Intern',
      place: 'Globant',
      date: 'August 2025 - September 2025',
      color: '#dffcd4ff',
      tasks: [
        'Participation in talks about multidisciplinary IT teams, gaining an understanding of different roles and the full development lifecycle.',
        'Applied automated UI tests on an e-commerce site using Playwright, Python, and Behave with a BDD approach.',
        'Executed REST API tests using Bruno and JavaScript, validating endpoints, responses, and error handling.',
      ],
    },
    {
      img: '/experience/ucchristus.png',
      role: 'Clinical Nutritionist',
      place: 'UC Christus Hospital Clinic',
      date: 'March 2021 - March 2024',
      color: '#f3e3f8',
      tasks: [
        'Direct contact with patients, the medical team, dietary staff, and central food service staff.',
        'Prepare dietary instructions for each patient\'s needs, including pathologies, symptoms, preferences, and medical indications.',
        'Supervise the correct delivery of trays and hydration, as well as the correct completion of balance sheets by dietary staff.',
      ],
    },
  ],
}
