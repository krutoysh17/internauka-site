import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./styles.css";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const stopLink = (event) => {
    event.preventDefault();
  };

  return (
    <div className="page">
      <header className="top-header">
        <div className="container header-content">
          <div className="banner">
            <div className="logo">ИНТЕРНАУКА</div>

            <div className="discount">
              <span>-10%</span>
              <p>
                на публикацию <br />
                <b>ВАК, РИНЦ</b>
              </p>
            </div>

            <button className="more-btn" type="button">
              Подробнее
            </button>
          </div>

          <div className="contacts">
            <p>✉ mail1083903@internauka.org</p>
            <p>8 (800) 351-29-59</p>

            <div className="messengers">
              <span>Напишите нам:</span>
              <b className="purple">●</b>
              <b className="blue">●</b>
              <b className="green">●</b>
            </div>
          </div>
        </div>
      </header>

      <nav className="main-nav">
        <div className="container nav-content">
          <a href="/" onClick={stopLink}>
            Информация для авторов ▾
          </a>
          <a href="/" onClick={stopLink}>
            Научные журналы ▾
          </a>
          <a href="/" onClick={stopLink}>
            Студенческий журнал ▾
          </a>
          <a href="/" onClick={stopLink}>
            Научные конференции ▾
          </a>
          <a href="/" onClick={stopLink}>
            Публикации ВАК ▾
          </a>
          <a href="/" onClick={stopLink}>
            Публикации РИНЦ ▾
          </a>
          <a href="/" onClick={stopLink}>
            Публикации ЕГПНИ
          </a>

          <button className="search" type="button">
            ⌕
          </button>
        </div>
      </nav>

      <main className="container main">
        <div className="breadcrumbs">
          Главная <span>›</span> Наши авторы <span>›</span> Али Хазем Моустафа
          Елшими
        </div>

        <section className="article">
          <h1>Али Хазем Моустафа Елшими</h1>

          <p>
            <b>Статья:</b> ЭНЕРГИЯ БУДУЩЕГО: ГОРИЗОНТЫ РАЗВИТИЯ АЛЬТЕРНАТИВНЫХ
            ИСТОЧНИКОВ
          </p>

          <p>
            <b>Авторы:</b> Али Хазем Моустафа Елшими
          </p>

          <p>
            <b>Научный руководитель:</b> Билалова Алиса Ильдаровна
          </p>

          <button
            className="data-btn"
            type="button"
            onClick={() => setIsOpen(!isOpen)}
          >
            Выходные данные статьи {isOpen ? "▴" : "▾"}
          </button>

          {isOpen && (
            <div className="info">
              <p>
                <b>Выходные данные статьи:</b> Али Хазем Моустафа Елшими.
                Энергия будущего: горизонты развития альтернативных источников
                // Интернаука: электронный научный журнал. URL: файл статьи в
                формате DOCX.
              </p>

              <p>
                <b>Журнал:</b>{" "}
                <a
                  className="journal-link"
                  href="/docs/47EVN616.docx"
                  target="_blank"
                  rel="noreferrer"
                >
                  Открыть Word-файл статьи
                </a>
              </p>

              <p>
                <b>Секция:</b> Технические науки
              </p>

              <p>
                <b>Статус статьи:</b> Статья опубликована
              </p>
            </div>
          )}
        </section>

        <section className="wide-ad">
          <div>
            <p>Публикация</p>
            <h2>eLIBRARY</h2>
          </div>

          <div className="price">
            <span>от 119₽</span>
            <small>страница</small>
          </div>

          <button type="button">ПОДРОБНЕЕ</button>
        </section>

        <section className="cards">
          <div className="card card-blue">
            <h3>Публикации ВАК</h3>
            <p>Публикация в журналах ВАК от 3 дней</p>
            <button type="button">Узнать подробнее</button>
          </div>

          <div className="card card-yellow">
            <h3>Публикации РИНЦ</h3>
            <p>Публикация в журналах РИНЦ от 3 дней</p>
            <button type="button">Узнать подробнее</button>
          </div>

          <div className="card card-green">
            <h3>Публикации ЕГПНИ</h3>
            <p>Публикация в журналах ЕГПНИ от 3 дней</p>
            <button type="button">Узнать подробнее</button>
          </div>
        </section>
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);