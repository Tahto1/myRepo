"use client";
function HeaderNav() {
  const goTo = (e: string) => {
    console.log(e);
  };
  return (
    <header className="sticky top-0 z-50 bg-midnight-bg/90 backdrop-blur-sm border-b border-slate-700">
      <div className="container mx-auto flex items-center justify-between p-4 md:px-8">
        <a
          href="#hero"
          className="text-xl font-bold text-accent-blue hover:text-blue-500 transition"
        >
          Crisanto Tubelleja
        </a>
        <nav className="hidden md:flex space-x-6 text-sm font-medium text-slate-300">
          <a href="#skills" className="hover:text-blue-500  transition">
            Skills
          </a>
          <a href="#projects" className="hover:text-blue-500 transition">
            Projects
          </a>
          <a href="#contact" className="hover:text-blue-500  transition">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}

export default HeaderNav;
