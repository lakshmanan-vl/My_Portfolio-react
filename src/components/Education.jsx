// import educationData from "../data/educationData";
// import "../styles/Education.css";

// function Education() {
//   return (
//     <section id="Education" className="education">

//       <div className="education-header">
//         <span className="section-tag">
//           Education
//         </span>

//         <h1>Academic Journey</h1>

//         <p>
//           My educational background and continuous learning
//           in Computer Science and Software Development.
//         </p>
//       </div>

//       <div className="education-container">

//         {educationData.map((edu) => (
//           <div className="education-card" key={edu.id}>

//             <span className="education-year">
//               {edu.duration}
//             </span>

//             <h2>{edu.degree}</h2>

//             <h3>{edu.specialization}</h3>

//             <h4>{edu.institution}</h4>

//             <p className="education-score">
//               {edu.score}
//             </p>

//             <p className="education-description">
//               {edu.description}
//             </p>

//           </div>
//         ))}

//       </div>

//     </section>
//   );
// }

// export default Education;