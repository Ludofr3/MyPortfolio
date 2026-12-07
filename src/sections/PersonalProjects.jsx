import { useState } from 'react';
import { personalProjects } from '../constants';
import { baseUrl } from '../config';

const PersonalProjects = () => {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const currentProject = personalProjects[selectedProjectIndex];
  const projectCount = personalProjects.length;

  const handleNavigation = (direction) => {
    setSelectedProjectIndex((previousIndex) => {
      if (direction === 'previous') {
        return previousIndex === 0 ? projectCount - 1 : previousIndex - 1;
      }

      return previousIndex === projectCount - 1 ? 0 : previousIndex + 1;
    });
  };

  return (
    <section className="c-space my-20" id="Projects">
      <div className="w-full text-white-600">
        <h1 tabIndex={-1} className="head-text">Personal Projects</h1>
        <div className="grid lg:grid-cols-2 grid-cols-1 mt-12 gap-5 w-full">
          <div className="flex flex-col gap-5 relative sm:p-10 py-10 px-5 shadow-2xl shadow-black-200 min-h-[520px] lg:min-h-[560px]">
            <div className="absolute top-0 right-0">
              <img
                src={currentProject.spotlight}
                alt=""
                className="w-full h-96 object-cover rounded-xl"
              />
            </div>
            <div
              className="grid place-items-center p-3 backdrop-filter backdrop-blur-3xl w-fit rounded-lg text-white text-2xl font-bold"
              style={currentProject.logoStyle}>
              <span className="w-10 h-10 grid place-items-center" aria-label={`${currentProject.title} logo`}>
                {currentProject.mark}
              </span>
            </div>
            <div key={selectedProjectIndex} className="flex flex-col gap-5 text-white-600 my-5 flex-1">
              <p className="text-white text-2xl font-semibold animatedText">{currentProject.title}</p>
              <p className="animatedText">{currentProject.desc}</p>
            </div>
            <div className="flex items-center justify-between flex-wrap gap-5">
              {currentProject.href && (
                <a
                  className="flex items-center gap-2 cursor-pointer text-white-600"
                  href={currentProject.href}
                  target="_blank"
                  rel="noreferrer">
                  <span>View on GitHub</span>
                  <img src={`${baseUrl}assets/tools/arrow-up.png`} alt="" className="w-3 h-3" />
                </a>
              )}
            </div>
            <div className="flex justify-between items-center mt-auto">
              <button
                className="arrow-btn"
                aria-label={`Previous project before ${currentProject.title}`}
                onClick={() => handleNavigation('previous')}>
                <img src={`${baseUrl}assets/tools/left-arrow.png`} alt="" className="w-4 h-4" />
              </button>
              <span aria-live="polite">
                {selectedProjectIndex + 1} / {projectCount}
              </span>
              <button
                className="arrow-btn"
                aria-label={`Next project after ${currentProject.title}`}
                onClick={() => handleNavigation('next')}>
                <img src={`${baseUrl}assets/tools/right-arrow.png`} alt="" className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="border border-black-300 bg-black-200 rounded-lg h-96 lg:h-full">
            <img
              src={`${baseUrl}assets/work/development_illustration.svg`}
              alt=""
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonalProjects;
