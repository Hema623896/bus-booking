import Container from "./Container";

export default function PopularRoutes() {
  return (
    <section className="py-12 bg-slate-50">
      <Container>
        <h2 className="text-2xl font-bold mb-6">Popular Routes</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            Chennai → Coimbatore
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            Bangalore → Chennai
          </div>
        </div>
      </Container>
    </section>
  );
}