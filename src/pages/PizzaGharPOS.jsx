import CaseStudyLayout from "../components/CaseStudyLayout.jsx";

const data = {
  name: "PizzaGhar POS",
  image: "/images/pizzaghar-pos.webp",
  type: "Restaurant Point of Sale System",
  stack: ["React.js", "Node.js", "Express.js", "MySQL"],
  live: "https://pizzaghar.pk",
  heroTagline:
    "A full-stack point of sale system running in a live restaurant — handling order entry, inventory, and billing with real-time status updates.",
  sections: [
    {
      heading: "The problem",
      body: "A working restaurant needs a POS that's fast under pressure: staff entering orders during a rush, kitchen and counter needing to stay in sync on order status, and accurate billing and inventory tracking behind it all. PizzaGhar needed a system built specifically for their menu and workflow rather than a generic off-the-shelf tool.",
    },
    {
      heading: "My role",
      body: "I built this as a full-stack solo effort — designing the MySQL schema, building the REST API in Node.js and Express, building the React frontend, and handling deployment and ongoing maintenance on cPanel hosting.",
    },
    {
      heading: "What it does",
      points: [
        "A responsive, mobile-friendly ordering interface built in React.js, usable on tablets at the counter.",
        "Real-time order status updates, so the kitchen and front counter stay synced as an order moves through prep.",
        "A MySQL schema designed and optimized for orders, inventory, and billing data.",
        "RESTful APIs exposed via Node.js and Express.js connecting the frontend to the database.",
      ],
    },
    {
      heading: "Technical decisions",
      body: "MySQL was a natural fit for a POS: orders, line items, inventory counts, and billing all have a clear relational structure, and the reporting queries a restaurant owner cares about (daily sales, item popularity, stock levels) map cleanly onto SQL. Keeping the frontend mobile-friendly was a priority from day one, since counter staff needed to use it comfortably on a tablet, not just a desktop.",
    },
    {
      heading: "Challenges",
      body: "Real-time order status was the part that needed the most care — making sure that when an order's state changed (placed, in progress, ready), that update reflected instantly across every screen looking at it, without introducing lag during a busy rush.",
    },
    {
      heading: "Result",
      body: "PizzaGhar POS has been running in production at pizzaghar.pk, handling live orders, inventory, and billing, with ongoing maintenance to keep it stable as the restaurant's needs evolve.",
    },
  ],
};

export default function PizzaGharPOS() {
  return <CaseStudyLayout data={data} />;
}
