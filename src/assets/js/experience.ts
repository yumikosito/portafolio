import type { Localized, Experience } from '../../types/data'

const experience: Localized<Experience> = {esp: [
  {
  img:'/experience/globant.png',
  role:'Pasante Test Automation Engineer',
  place: 'Globant',
  time:'Ago 2025 - Sep 2025',
  color:'#dffcd4ff',
  tasks: ['Participación en charlas sobre los equipos multidisciplinarios de TI, adquiriendo comprensión de los distintos roles y del ciclo completo de desarrollo.', 'Aplicación de pruebas automatizadas de UI en un sitio de ecommerce utilizando Playwright, Python y Behave con enfoque BDD.', 'Ejecución de pruebas de APIs REST empleando Bruno y JavaScript, validando endpoints, respuestas y manejo de errores.']
  }, {
  img:'/experience/ucchristus.png',
  role:'Nutricionista clínica',
  place: 'Hospital Cínico UC Christus',
  time:'Mar 2021 - Mar 2024',
  color:'#f3e3f8',
  tasks: ['Trato directo con pacientes, equipo médico multidisciplinario, personal dietético y personal de central de alimentación.', 'Planificación y pedido de orden dietética según lo requerido por paciente, relacionando patologías, síntomas, preferencias e indicación médica.', 'Supervisión de personal dietético para entrega de bandejas, almuerzos especiales, rellenado de controles de ingesta e hidratación.']
  }
  ],
  eng: [{
  img:'/experience/globant.png',
  role:'Test Automation Engineer Intern',
  place: 'Globant',
  time:'Agosto 2025 - Septiembre 2025',
  color:'#dffcd4ff',
  tasks: ['Participation in talks about multidisciplinary IT teams, gaining an understanding of different roles and the full development lifecycle.', 'Applied automated UI tests on an e-commerce site using Playwright, Python, and Behave with a BDD approach.', 'Executed REST API tests using Bruno and JavaScript, validating endpoints, responses, and error handling.']
  }, {
  img:'/experience/ucchristus.png',
  role:'Clinical Nutritionist',
  place: 'UC Christus Hospital Clinic',
  time:'March 2021 - March 2024',
  color:'#f3e3f8',
  tasks: ['Direct contact with patients, the medical team, dietary staff, and central food service staff.', "Prepare dietary instructions for each patient's needs, including pathologies, symptoms, preferences, and medical indications.", 'Supervise the correct delivery of trays and hydration, as well as the correct completion of balance sheets by dietary staff.']
}
]}

export const ExperienceJs = async (): Promise<Localized<Experience>> => {
    return experience
}