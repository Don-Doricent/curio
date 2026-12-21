import interstellar from "../images/interStellar.jpg";

export default function MainCard() {
  return (
    <section className="mainCardImagesContainer">
      <img src={interstellar} alt="Interstellar" />

      <section className="mainCards">
        <h1>Interstellar</h1>
        <span>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit.
          Reprehenderit nihil illo quaerat suscipit laudantium qui? Repudiandae
          ipsum qui fuga, unde expedita totam nisi officia aut porro culpa
          temporibus distinctio saepe.
        </span>
      </section>
    </section>
  );
}
