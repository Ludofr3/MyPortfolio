import { useState } from "react";
import { myProjects } from "../constants"
import { baseUrl } from '../config';

const Projects = () => {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const currentProject = myProjects[selectedProjectIndex];
  const projectCount = myProjects.length;
  const handleNavigation = (direction) => {
    setSelectedProjectIndex((prevIndex) => {
      if (direction === "previous") {
        return prevIndex === 0 ? projectCount - 1 : prevIndex - 1;
      } else {
        return prevIndex === projectCount - 1 ? 0 : prevIndex + 1;
      }
    })
  }
  return (
    <section className="c-space my-20" id="Work">
      <div className="w-full text-white-600">
        <h1 tabIndex={-1} className="head-text">My Work</h1>
        <div className="grid lg:grid-cols-2 grid-cols-1 mt-12 gap-5 w-full">
          <div className="flex flex-col gap-5 relative sm:p-10 py-10 px-5 shadow-2xl shadow-black-200 min-h-[520px] lg:min-h-[560px]">
            <div className="absolute top-0 right-0">
              <img src={currentProject.spotlight} alt="spotlight" className="w-full h-96 object-cover rounded-xl" />
            </div>
            <div className="p-3 backdrop-filter backdrop-blur-3xl w-fit rounded-lg" style={currentProject.logoStyle}>
              <img src={currentProject.logo} alt="logo" className="w-10 h-10 shadow-sm" />
            </div>
            <div key={selectedProjectIndex} className="flex flex-col gap-5 text-white-600 my-5 flex-1">
              <p className="text-white text-2xl font-semibold animatedText">{currentProject.title}</p>
              <p className="animatedText">{currentProject.desc}</p>
              <p className="animatedText">{currentProject.subdesc}</p>
            </div>
            <div className="flex items-center justify-between flex-wrap gap-5">
              <div className="flex items-center gap-3 flex-wrap">
                {currentProject.tags.map((tag, index) => (
                  <div key={index} className="tech-logo">
                    <img src={tag.path} alt={tag.name} />
                  </div>
                ))}
              </div>
              <a className="flex items-center gap-2 cursor-pointer text-white-600" href={currentProject.href} target="_blank" rel="noreferrer">
                <p>View source on GitHub</p>
                <img src={`${baseUrl}assets/tools/arrow-up.png`} alt="" className="w-3 h-3" />
              </a>
            </div>
            <div className="flex justify-between items-center mt-auto">
              <button className="arrow-btn" aria-label={`Previous project before ${currentProject.title}`} onClick={() => handleNavigation('previous')}>
                <img src={`${baseUrl}assets/tools/left-arrow.png`} alt="" className="w-4 h-4" />
              </button>
              <button className="arrow-btn" aria-label={`Next project after ${currentProject.title}`} onClick={() => handleNavigation('next')}>
                <img src={`${baseUrl}assets/tools/right-arrow.png`} alt="" className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="border border-black-300 bg-black-200 rounded-lg h-96 lg:h-full">
            <img src={`${baseUrl}assets/work/development_illustration.svg`} alt="" className="w-full h-full object-contain" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
