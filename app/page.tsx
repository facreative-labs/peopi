import { Showcase } from "@/components/demo";
import { ArrowUpRight } from "lucide-react";

const plans = [
  ["Free", 0, "3"],
  ["Starter", 29, "50"],
  ["Growth", 99, "200"],
  ["Business", 299, "750"],
] as const;
export default function Home() {
  return (
    <>
      <Showcase />
      <section id="pricing" className="block pricing">
        <div className="explain">
          <h2>Planned pricing</h2>
          <p>
            One test is one persona attempting one task. These are our proposed monthly plans in US
            dollars. Prices may change before launch.
          </p>
        </div>
        <div className="plans">
          {plans.map(([name, price, runs]) => (
            <a key={name} href="#early-access">
              <div>
                <h3>{name}</h3>
                <span>{runs} tests a month</span>
              </div>
              <b>
                ${price}
                <small> / mo</small>
              </b>
              <ArrowUpRight size={22} />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
