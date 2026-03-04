import Container from "./Container";

export default function OffersCarousel() {
  return (
    <section className="py-12">
      <Container>
        <h2 className="text-2xl font-bold mb-6">Top Offers</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold">20% OFF</h3>
            <p>Use code FIRST20</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold">₹75 Cashback</h3>
            <p>UPI Payments Only</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold">Student Discount</h3>
            <p>Extra 10% OFF</p>
          </div>
        </div>
      </Container>
    </section>
  );
}