import { FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <div id="contact" className="py-16">
      <div className="container mx-auto px-4 max-w-4xl text-center animate-on-scroll">
        <h2 className="text-3xl font-bold mb-6">Let's Collaborate</h2>
        <p className="text-text-muted mb-8">
          Reach me at crisstubelleja@gmail.com or +639679669052.
        </p>
        <div className="flex justify-center space-x-6">
          <a
            href="https://github.com/Tahto1"
            className="text-slate-400 hover:text-white transition"
          >
            <FaGithub size="35" />
          </a>
          <a
            href="https://linkedin.com/in/crisanto-tubelleja-373b06193/?skipRedirect=true"
            className="text-slate-400 hover:fill-blue-400 transition"
          >
            <FaLinkedin
              size="35"
              color="#0a66c2"
              className="hover:fill-blue-500"
            />
          </a>
        </div>
      </div>
    </div>
  );
}

export default Contact;
