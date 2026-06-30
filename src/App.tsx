import { Button } from "./components/Button/Button";
import { Card } from "./components/Card/Card";

function App() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col gap-8 p-8">
      <header>
        <h1 className="text-2xl font-bold text-gray-900">Component sandbox</h1>
        <p className="text-gray-600">
          The <code className="rounded bg-gray-100 px-1">Button</code> below is
          the finished example. Your job is to build the{" "}
          <code className="rounded bg-gray-100 px-1">Card</code> — see{" "}
          <code className="rounded bg-gray-100 px-1">TASK.md</code>.
        </p>
      </header>

      <section className="flex flex-wrap items-center gap-3">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="primary" size="lg">
          Large
        </Button>
      </section>

      <section className="border border-green-700 w-full">
        <Card
          title="Your Card goes here"
          footer={<Button size="sm">Footer action</Button>}
          alignment="right"
        >
          Once you implement Card.tsx, this will look like a real card.
        </Card>
        <Card
          title="Second Card"
          footer={<Card title="Nested card">Footer action</Card>}
        >
          Waiting for footer
        </Card>
      </section>
    </main>
  );
}

export default App;
