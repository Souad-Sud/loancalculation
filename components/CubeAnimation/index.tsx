
import Link from "next/link";

const faces = [
  {
    side: "front",
    number: "01",
    title: "LOAN AMOUNT",
    value: "€25,000",
    description: "Your borrowing power",
    symbol: "€",
  },
  {
    side: "back",
    number: "02",
    title: "INTEREST RATE",
    value: "4.5%",
    description: "Annual interest rate",
    symbol: "%",
  },
  {
    side: "right",
    number: "03",
    title: "MONTHLY PAYMENT",
    value: "$485.32",
    description: "Estimated repayment",
    symbol: "$",
  },
  {
    side: "left",
    number: "04",
    title: "TAX ESTIMATE",
    value: "£1,250",
    description: "Illustrative tax amount",
    symbol: "£",
  },
  {
    side: "top",
    number: "05",
    title: "GLOBAL CURRENCY",
    value: "$ € £ ¥",
    description: "Money around the world",
    symbol: "↗",
  },
  {
    side: "bottom",
    number: "06",
    title: "MATH FORMULA",
    value: "P × r × t",
    description: "Simple interest formula",
    symbol: "∑",
  },
] as const;

export default function CubeAnimation() {
  return (
    <section className="finance-section">
      <div className="finance-hero">

        {/* LEFT: INTRODUCTION */}
        <div className="finance-intro">

          <span className="finance-eyebrow">
            <span className="eyebrow-dot" />
            SMARTER FINANCIAL DECISIONS
          </span>

          <h1>
            Your financial future,
            <br />
            <span>made simple.</span>
          </h1>

          <p>
            Take control of your finances with a smarter way to
            calculate your loan. Explore your options, understand
            your payments, and make confident decisions.
          </p>

          <div className="finance-actions">
            <Link href="/calculator" className="finance-button">
              Calculate your loan
              <span className="button-arrow">↗</span>
            </Link>

            <span className="finance-note">
              Simple · Fast · Transparent
            </span>
          </div>

        </div>

        {/* RIGHT: 3D CUBE */}
        <div
          className="cube-scene"
          role="img"
          aria-label="Rotating three-dimensional finance cube"
        >
          <div className="cube-glow" />

          <div className="cube">
            {faces.map((face) => (
              <div
                key={face.side}
                className={`cube-face cube-${face.side}`}
              >

                <div className="flex items-center justify-between">
                  <span className="text-4xl font-bold text-[#F9A8D4]">
                    {face.symbol}
                  </span>

                  <span className="text-[10px] font-semibold tracking-widest text-neutral-500">
                    {face.number} / 06
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="text-[10px] font-bold tracking-[0.16em] text-neutral-400">
                    {face.title}
                  </span>

                  <strong className="whitespace-nowrap text-[29px] font-bold tracking-tight tabular-nums">
                    {face.value}
                  </strong>

                  <span className="text-xs text-neutral-500">
                    {face.description}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[9px] font-semibold tracking-widest text-neutral-600">
                  <span>FINANCE / 2026</span>

                  <span className="h-2 w-2 rounded-full bg-[#F9A8D4] shadow-[0_0_14px_#F9A8D4]" />
                </div>

              </div>
            ))}
          </div>

          <div className="cube-shadow" />

        </div>

      </div>
    </section>
  );
}
