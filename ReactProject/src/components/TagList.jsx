export default function TagList() {
  const tags = [
    "Paris Tours", "Dubai Luxury Escapes", "Sydney Harbour Cruises", "London Sightseeing Tours",
    "Patagonia Trekking", "African Safari Tours", "Egypt Pyramids Tours", "Jerusalem Holy Land Pilgrimage",
    "Kyoto Zen Garden Walks", "Hawaiian Beach Vacations", "Zanzibar Coastal Retreats", "Galapagos Islands Tours",
    "Yellowstone National Park Adventures", "Serengeti Wildlife Safaris", "Limited-time Deal",
    "Private Yacht Charters in Greece", "Maldive All-Inclusive Resorts", "Winter Ski Adventures in Switzerland"
  ];

  return (
    <>
    <section className="tag_container">
      <h3 className="tag_header">Start Your Journey with Journo!</h3>
      <div className="tag_row">
        {tags.map((tag, i) => (
          <a key={i} href="#" className="tag_row_a">{tag}</a>
        ))}
      </div>
    </section>
    </>
  );
}