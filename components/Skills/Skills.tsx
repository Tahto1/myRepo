import { BiLogoMongodb } from "react-icons/bi";
import { FaNodeJs, FaReact } from "react-icons/fa";
import { IoLogoVue } from "react-icons/io5";
import { SiFastify, SiMysql } from "react-icons/si";

function Skills() {
  return (
    <div className="mt-20" id="skills">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl font-bold mb-10 text-center animate-on-scroll">
          Technical Stack
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-on-scroll">
          <button className="skill-icon flex flex-col items-center justify-center bg-card-bg rounded-xl border border-slate-700 hover:shadow-blue-500 hover:shadow-[0px_0px_5px_0px] transition-shadow  cursor-pointer">
            <FaNodeJs size="40" color="green" />
            <span className="text-xs">Node JS</span>
          </button>
          <button className="skill-icon flex flex-col items-center justify-center p-4 bg-card-bg rounded-xl border border-slate-700 hover:shadow-blue-500 hover:shadow-[0px_0px_5px_0px] transition-shadow  cursor-pointer">
            <FaReact size="40" color="blue" />
            <span className="text-xs">React</span>
          </button>
          <button className="skill-icon flex flex-col items-center justify-center p-4 bg-card-bg rounded-xl border border-slate-700 hover:shadow-blue-500 hover:shadow-[0px_0px_5px_0px] transition-shadow  cursor-pointer">
            <IoLogoVue size="40" color="green" />

            <span className="text-xs">Vue.js</span>
          </button>

          <button className="skill-icon flex flex-col items-center justify-center p-4 bg-card-bg rounded-xl border border-slate-700 hover:shadow-blue-500 hover:shadow-[0px_0px_5px_0px] transition-shadow  cursor-pointer">
            <span className="text-accent-blue mb-2 text-2xl font-bold">
              Express
            </span>
            <span className="text-xs">Express.JS</span>
          </button>
          <button className="skill-icon flex flex-col items-center justify-center p-4 bg-card-bg rounded-xl border border-slate-700 hover:shadow-blue-500 hover:shadow-[0px_0px_5px_0px] transition-shadow  cursor-pointer">
            <SiFastify size="40" color="gray" />
            <span className="text-xs">Fastify.JS</span>
          </button>
          <button className="skill-icon flex flex-col items-center justify-center p-4 bg-card-bg rounded-xl border border-slate-700 hover:shadow-blue-500 hover:shadow-[0px_0px_5px_0px] transition-shadow  cursor-pointer">
            <BiLogoMongodb size="40" color="green" />
            <span className="text-xs">MongoDB</span>
          </button>
          <button className="skill-icon flex flex-col items-center justify-center p-4 bg-card-bg rounded-xl border border-slate-700 hover:shadow-blue-500 hover:shadow-[0px_0px_5px_0px] transition-shadow cursor-pointer">
            <SiMysql size="40" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Skills;
