function Projects() {
  const projects = [
    {
      name: "",
      description: "",
      url: "",
      urlD: "Visit it in github",
    },
  ];
  return (
    <div id="projects" className="py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl font-bold mb-10 text-center animate-on-scroll">
          Projects
        </h2>
        <div className="space-y-6 animate-on-scroll">
          {projects.map((v, i) => (
            <div
              className="bg-card-bg p-6 rounded-2xl border border-slate-700 hover:border-accent-blue transition"
              key={i}
            >
              <h3 className="text-xl font-bold mb-2">{v.name}</h3>
              <p className="text-text-muted mb-4">{v.description}</p>
              <a
                href={v.url}
                className="text-accent-blue text-sm font-semibold underline"
              >
                {v.urlD}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Projects;
