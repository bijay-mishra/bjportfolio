export type Block =
  | { type: "p" | "h" | "code"; text: string }
  | { type: "list"; items: string[] };

export interface Post {
  slug: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  content: Block[];
}

export const posts: Post[] = [
  {
    slug: "nextjs-static-or-server-rendering",
    title: "Next.js: Static or Server Rendering?",
    category: "Next.js",
    summary:
      "Next.js can build a page once or on every request. Here is a simple way to choose the right option for each page.",
    image: "/img/blog/nextjs-rendering.jpg",
    content: [
      { type: "p", text: "One of the best things about Next.js is that every page can be rendered in the way that suits it. The choice affects speed, server cost and how fresh your data is, so it is worth making on purpose." },
      { type: "h", text: "Static rendering" },
      { type: "p", text: "The page is built once, before anyone visits, and the same HTML is sent to everybody. This is the fastest option and the easiest to host. Use it for pages that look the same for all visitors, such as a home page, an about page or a blog post." },
      { type: "h", text: "Static with updates" },
      { type: "p", text: "Some pages are the same for everybody but change from time to time, like a product list or a notice board. You can keep the page static and ask Next.js to refresh the data after a set time:" },
      { type: "code", text: `const res = await fetch("https://api.example.com/notices", {
  next: { revalidate: 3600 }, // refresh at most once an hour
});` },
      { type: "h", text: "Server rendering" },
      { type: "p", text: "The page is built for each request. Use it when the content depends on who is asking or must always be current, for example an account page or live stock levels:" },
      { type: "code", text: `const res = await fetch("https://api.example.com/stock", {
  cache: "no-store", // always ask for the latest data
});` },
      { type: "h", text: "How to choose" },
      { type: "list", items: [
        "Same for everyone and rarely changes: static.",
        "Same for everyone but changes sometimes: static with revalidate.",
        "Different per user or always live: server rendering.",
        "Private dashboards with lots of clicking: load the data in the browser.",
      ] },
      { type: "p", text: "Start with static and move away from it only when the page needs it. You will usually get a faster site with less work." },
    ],
  },
  {
    slug: "loan-emi-calculator-react",
    title: "Build a Loan EMI Calculator in React",
    category: "React.js",
    summary:
      "The EMI formula explained in plain words, with a small TypeScript function and a React component you can reuse.",
    image: "/img/blog/emi-calculator.jpg",
    content: [
      { type: "p", text: "An EMI calculator is a helpful feature for any bank or microfinance website. Visitors can see their monthly payment before they apply for a loan. The maths fits in one small function." },
      { type: "h", text: "The formula" },
      { type: "p", text: "EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1). P is the loan amount, r is the monthly interest rate and n is the number of months. A yearly rate of 12% means r is 0.01." },
      { type: "h", text: "The function" },
      { type: "code", text: `export function calculateEmi(
  amount: number,
  yearlyRate: number,
  months: number
): number {
  const r = yearlyRate / 12 / 100;
  if (r === 0) return amount / months;

  const growth = Math.pow(1 + r, months);
  return (amount * r * growth) / (growth - 1);
}` },
      { type: "p", text: "The check for a zero rate matters. Without it, an interest-free loan would divide zero by zero and show NaN on the page." },
      { type: "h", text: "The component" },
      { type: "code", text: `function EmiCalculator() {
  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(12);
  const [months, setMonths] = useState(24);

  const isValid = amount > 0 && rate >= 0 && months > 0;
  const emi = isValid ? calculateEmi(amount, rate, months) : 0;

  return (
    <>
      <input type="number" value={amount}
        onChange={(e) => setAmount(Number(e.target.value))} />
      <input type="number" value={rate}
        onChange={(e) => setRate(Number(e.target.value))} />
      <input type="number" value={months}
        onChange={(e) => setMonths(Number(e.target.value))} />
      <p>Monthly payment: Rs. {Math.round(emi).toLocaleString()}</p>
    </>
  );
}` },
      { type: "p", text: "With Rs. 500,000 at 12% for 24 months, the result is about Rs. 23,537 per month. The EMI is not stored in state, because it can always be worked out from the three inputs. That keeps the numbers in step with each other." },
      { type: "h", text: "Before you publish it" },
      { type: "list", items: [
        "Add a label to every input so screen readers can read it.",
        "Show the total interest as well as the monthly payment.",
        "Say clearly that the result is an estimate, not a loan offer.",
      ] },
    ],
  },
  {
    slug: "typescript-for-large-projects",
    title: "Three TypeScript Habits for Large Projects",
    category: "TypeScript",
    summary:
      "Small habits that catch mistakes early when a project has many screens, forms and API calls.",
    image: "/img/blog/typescript.jpg",
    content: [
      { type: "p", text: "In a small app you can remember what every object looks like. In a large business application with many modules, nobody can. TypeScript remembers for you, if you let it." },
      { type: "h", text: "1. Describe your API responses" },
      { type: "p", text: "Write a type for the data each endpoint returns, and use it everywhere. When a field is renamed, the editor shows every place that needs a change." },
      { type: "code", text: `interface Product {
  id: number;
  name: string;
  price: number;
  stock: number | null; // null when stock is not tracked
}` },
      { type: "p", text: "Remember that types are not checked while the app is running. If you do not control the API, validate the response as well." },
      { type: "h", text: "2. Use unions instead of plain strings" },
      { type: "p", text: "A status is rarely just any string. List the values that are allowed, and a typing mistake becomes an error you see at once:" },
      { type: "code", text: `type OrderStatus = "pending" | "approved" | "rejected";

const label: Record<OrderStatus, string> = {
  pending: "Waiting for approval",
  approved: "Approved",
  rejected: "Rejected",
};` },
      { type: "p", text: "If someone adds a new status later, TypeScript points to this object until the new label is written." },
      { type: "h", text: "3. Avoid any" },
      { type: "p", text: "Using any switches off all checks for that value, and the problem spreads to everything it touches. When you really do not know the type, use unknown. It makes you check the value before you use it." },
      { type: "p", text: "None of this needs a big rewrite. Start with the data your app uses most, and add types as you work on each screen." },
    ],
  },
  {
    slug: "fast-tables-in-react",
    title: "Keep Large Tables Fast in React",
    category: "Performance",
    summary:
      "Business apps are full of tables. These four steps keep them quick, even with thousands of rows.",
    image: "/img/blog/fast-tables.jpg",
    content: [
      { type: "p", text: "ERP, POS and banking screens all have one thing in common: tables. A table that feels fine with 50 test rows can become slow with real data. These steps help, and they work best in this order." },
      { type: "h", text: "1. Load one page at a time" },
      { type: "p", text: "Ask the server for 20 or 50 rows instead of all of them. Search, sorting and filters should happen on the server too, so they cover every record and not only the rows on the screen." },
      { type: "h", text: "2. Wait before searching" },
      { type: "p", text: "Do not send a request for every key press. Wait until the user stops typing for a moment:" },
      { type: "code", text: `function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}` },
      { type: "h", text: "3. Draw only the visible rows" },
      { type: "p", text: "Sometimes users really need a long list. A library such as TanStack Virtual draws only the rows that are on the screen, so the browser does much less work." },
      { type: "h", text: "4. Measure before you optimise" },
      { type: "p", text: "Use the Profiler in React Developer Tools to see which components render and why. Then use memo or useMemo where it makes a real difference, instead of adding them everywhere." },
      { type: "p", text: "Most slow tables are fixed by the first step alone. Do less work first, and only then make the remaining work faster." },
    ],
  },
];

/** Estimated reading time at about 200 words per minute. */
export const readingMinutes = (post: Post): number => {
  const words = post.content
    .map((block) => (block.type === "list" ? block.items.join(" ") : block.text))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
};
