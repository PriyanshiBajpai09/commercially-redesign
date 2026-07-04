import { FaCheckCircle } from "react-icons/fa";

function Decision() {
  return (
    <section id="decision" className="bg-mist py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="relative order-2 md:order-1">
          <div className="aspect-square rounded-3xl bg-gradient-to-br from-brand-blue to-brand-blue-dark flex items-center justify-center">
            <div className="w-2/3 aspect-square rounded-full bg-white/10 border-4 border-white/20 flex items-center justify-center">
              <FaCheckCircle className="text-7xl text-lime" />
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-ink">
            Take The Right Decision Now!
          </h2>
          <p className="text-ink/70 mt-4 max-w-md">
            No longer depend on expensive agency retainers or risky freelancer
            work patterns.
          </p>
          <p className="text-ink/70 mt-3 max-w-md">
            For your desired results and ROI, we validate each service with
            our experts and auditors.
          </p>
          <a
            href="#platform"
            className="inline-block mt-8 bg-lime text-ink font-semibold px-8 py-3 rounded-md hover:bg-lime-dark transition-colors"
          >
            START
          </a>
        </div>
      </div>
    </section>
  );
}

export default Decision;
