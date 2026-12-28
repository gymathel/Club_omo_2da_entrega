function ItemListContainer({ greeting }) {
  return (
    <main className="item-list-container">
      <section className="hero-card">
        <span className="hero-sparkles" aria-hidden="true">✦ ✧</span>
        <span className="hero-badge">Colección K-Pop · BTS</span>
        <h1>{greeting}</h1>
        <p className="hero-subtitle">
          Álbumes, lightsticks, photocards e indumentaria con envío a todo el país.
        </p>
      </section>
    </main>
  );
}

export default ItemListContainer;