import PageTitle from "../components/page-title";
import TrustpilotReviews from "../components/trustpilot-reviews";

export default function Reviews() {
  return (
    <>
      <PageTitle
        title="Reviews"
        description="The humble beginnings that made PatchMakers USA a globally trusted custom patches brand"
      />

      <section className="py-12">
        <div className="container text-center">
          <h2 className="text-4xl mb-2">
            What People Say About Us?
          </h2>
          <p className="max-w-2xl mx-auto">
            Our customers love the quality, durability, and care we put into every patch. From fast delivery to friendly support, here’s what they have to say about their experience with us
          </p>
          <TrustpilotReviews />
        </div>
      </section>
    </>
  );
}
