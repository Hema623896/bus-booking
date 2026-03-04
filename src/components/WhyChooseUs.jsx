import Container from "./Container";

export default function WhyChooseUs() {
  return (
    <section className="py-12">
      <Container>
        <h2 className="text-2xl font-bold mb-6">Why Choose Us</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            Secure Payments
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            Verified Operators
          </div>
          <div className="bg-white p-6 rounded-xl shadow">
            24/7 Support
          </div>
        </div>
      </Container>
    </section>
  );
}