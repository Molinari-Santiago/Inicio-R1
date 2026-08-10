interface HeaderProps {
  darkMode: boolean;
  toggleTheme: () => void;
}

// Muestra el título, la fecha y el cambio de tema.
function Header({
  darkMode,
  toggleTheme,
}: HeaderProps) {
  const fecha = new Intl.DateTimeFormat("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date());

  return (
    <header className="header">
      <div>
        <span className="date">
          {fecha}
        </span>

        <h1>Ta-Te-Ti</h1>

        <p>React + TypeScript</p>
      </div>

      <button
        className="theme-button"
        onClick={toggleTheme}
      >
        {darkMode ? "☀️ Modo día" : "🌙 Modo noche"}
      </button>
    </header>
  );
}

export default Header;