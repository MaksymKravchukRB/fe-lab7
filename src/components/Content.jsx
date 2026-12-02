import React, { Component } from "react";
import Image from "./Image.jsx";

class Content extends Component {
  state = {
    educationColor: "",
    hobbiesColor: ""
  };

  toggleEducationColor = () => {
    this.setState((state) => ({
      educationColor: state.educationColor === "color-one" ? "color-two" : "color-one"
    }));
  };

  toggleHobbiesColor = () => {
    this.setState((state) => ({
      hobbiesColor: state.hobbiesColor === "color-one" ? "color-two" : "color-one"
    }));
  };

  render() {
    const { educationColor, hobbiesColor } = this.state;

    return (
      <>
        <p>
          Народження: 23 Лютого 2006 року - м. Андрушівка, міська лікарня
        </p>

        <p
          className={`color-target ${educationColor}`}
          onClick={this.toggleEducationColor}
        >
          Освіта: Андрушівський ліцей №2 (закінчив); Київський Політехнічний
          Університет (проходиться навчання)
        </p>

        <ul
          className={`color-target ${hobbiesColor}`}
          onClick={this.toggleHobbiesColor}
        >
          <li className="list-heading">Хоббі:</li>
          <li>Програмування</li>
          <li>Відео ігри</li>
          <li>Книги</li>
        </ul>

        <ol>
          <li className="list-heading">Улюблені фільми та книги:</li>
          <li>The Wandering Inn (книга)</li>
          <li>Hot Fuzz (фільм)</li>
          <li>Project Hail Mary (книга)</li>
        </ol>

        <p>
          Про місто де я бував: Київ. столиця та найбільше місто України.
          Розташований у середній течії Дніпра, у північній Наддніпрянщині.
          Політичний, соціально-економічний, транспортний, освітньо-науковий,
          історичний, культурний та духовний центр України. У системі
          адміністративно-територіального устрою України Київ має спеціальний
          статус, визначений Конституцією, і не входить до складу жодної області,
          хоча і є адміністративним центром Київської області. Місце розташування
          центральних органів влади України, іноземних місій, штаб-квартир більшості
          підприємств і громадських об'єднань, що працюють в Україні.
        </p>

        <Image
          src="https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Maidan_Nezalezhnosti_view.jpg/960px-Maidan_Nezalezhnosti_view.jpg"
          alt="Фото Майдану Незалежності"
          mapUrl="https://www.google.com/maps/place/Kyiv,+02000/@50.4020006,30.3678856,11z/data=!3m1!4b1!4m6!3m5!1s0x40d4cf4ee15a4505:0x764931d2170146fe!8m2!3d50.4503596!4d30.5245025"
        />
      </>
    );
  }
}

export default Content;
