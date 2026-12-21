import "../../App.css";

const icons = `${import.meta.env.BASE_URL}icons.svg`;

function Home() {
  return (
    <>
      <header>
        <h1>Tara Timmerman</h1>
      </header>

      <div className="ticks" aria-hidden="true"></div>

      <footer>
        <a
          href="https://linkedin.com/in/tara-timmerman"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
            className="icon"
            width="16"
            height="16"
            role="presentation"
            aria-hidden="true"
          >
            <use href={`${icons}#linkedin-icon`}></use>
          </svg>
          LinkedIn
        </a>
        <a
          href="https://github.com/taratimmerman"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
            className="icon"
            width="16"
            height="16"
            role="presentation"
            aria-hidden="true"
          >
            <use href={`${icons}#github-icon`}></use>
          </svg>
          GitHub
        </a>
        <a
          href="https://dev.to/taratimmerman"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg
            className="icon"
            width="16"
            height="16"
            role="presentation"
            aria-hidden="true"
          >
            <use href={`${icons}#devto-icon`}></use>
          </svg>
          DEV
        </a>
      </footer>
    </>
  );
}

export default Home;
